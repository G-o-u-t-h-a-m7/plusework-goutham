import dotenv from "dotenv";
dotenv.config({ quiet: true });

import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import request from "supertest";
import app from "../app.js";
import connectDB from "../config/db.js";

process.env.JWT_SECRET = process.env.JWT_SECRET || "test-jwt-secret-key-at-least-32-chars";

const VALID_OBJECT_ID = "507f1f77bcf86cd799439011";
const OTHER_OBJECT_ID = "507f1f77bcf86cd799439012";

function makeAuthCookie(payload) {
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
  return `token=${token}`;
}

describe("Health and Auth Guardrails", () => {
  test("GET /health and GET / return 200", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ success: true, message: "ok" });

    const rootRes = await request(app).get("/");
    expect(rootRes.statusCode).toBe(200);
    expect(rootRes.body.success).toBe(true);
  });

  test("Protected routes reject unauthenticated requests with 401", async () => {
    const endpoints = [
      ["get", "/api/students"],
      ["get", "/api/students/profile"],
      ["get", `/api/students/${VALID_OBJECT_ID}`],
      ["put", `/api/students/${VALID_OBJECT_ID}`],
      ["delete", `/api/students/${VALID_OBJECT_ID}`],
      ["post", "/api/students"],
      ["post", "/api/students/ai"],
    ];

    for (const [method, url] of endpoints) {
      const res = await request(app)[method](url);
      expect(res.statusCode).toBe(401);
    }
  });

  test("Student role is forbidden from admin mutations and other student records", async () => {
    const studentCookie = makeAuthCookie({ id: VALID_OBJECT_ID, role: "student" });

    const createRes = await request(app)
      .post("/api/students")
      .set("Cookie", studentCookie)
      .send({ name: "A", email: "a@b.com", department: "CS", age: 20, password: "password123" });
    expect(createRes.statusCode).toBe(403);

    const updateRes = await request(app)
      .put(`/api/students/${VALID_OBJECT_ID}`)
      .set("Cookie", studentCookie)
      .send({ name: "Updated" });
    expect(updateRes.statusCode).toBe(403);

    const deleteRes = await request(app)
      .delete(`/api/students/${VALID_OBJECT_ID}`)
      .set("Cookie", studentCookie);
    expect(deleteRes.statusCode).toBe(403);

    const otherGetRes = await request(app)
      .get(`/api/students/${OTHER_OBJECT_ID}`)
      .set("Cookie", studentCookie);
    expect(otherGetRes.statusCode).toBe(403);
  });

  test("Admin receives 400 for invalid ObjectId on detail/update/delete", async () => {
    const adminCookie = makeAuthCookie({ id: VALID_OBJECT_ID, role: "admin" });

    const getRes = await request(app)
      .get("/api/students/not-an-id")
      .set("Cookie", adminCookie);
    expect(getRes.statusCode).toBe(400);

    const putRes = await request(app)
      .put("/api/students/not-an-id")
      .set("Cookie", adminCookie)
      .send({ name: "Valid Name" });
    expect(putRes.statusCode).toBe(400);

    const delRes = await request(app)
      .delete("/api/students/not-an-id")
      .set("Cookie", adminCookie);
    expect(delRes.statusCode).toBe(400);
  });

  test("POST /api/students/register validates input", async () => {
    const res = await request(app).post("/api/students/register").send({
      name: "Test",
      email: "invalid-email",
      department: "CSE",
      age: 16,
      password: "123",
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test("POST /api/students/ai validates question and handles missing API key", async () => {
    const studentCookie = makeAuthCookie({ id: VALID_OBJECT_ID, role: "student" });
    const originalKey = process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_API_KEY;

    try {
      const emptyRes = await request(app)
        .post("/api/students/ai")
        .set("Cookie", studentCookie)
        .send({ question: "   " });
      expect(emptyRes.statusCode).toBe(400);

      const longRes = await request(app)
        .post("/api/students/ai")
        .set("Cookie", studentCookie)
        .send({ question: "a".repeat(1001) });
      expect(longRes.statusCode).toBe(400);

      const unconfiguredRes = await request(app)
        .post("/api/students/ai")
        .set("Cookie", studentCookie)
        .send({ question: "Hello" });
      expect(unconfiguredRes.statusCode).toBe(503);
    } finally {
      if (originalKey !== undefined) {
        process.env.GEMINI_API_KEY = originalKey;
      }
    }
  });
});

const describeIfDb =
  process.env.RUN_DB_TESTS === "true" && process.env.MONGO_URI
    ? describe
    : describe.skip;

describeIfDb("Student API DB Integration", () => {
  beforeAll(async () => {
    await connectDB();
  }, 30000);

  afterAll(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  });

  test("Register, login, and exclude password from responses", async () => {
    const uniqueEmail = `test-${Date.now()}@example.com`;
    const regRes = await request(app).post("/api/students/register").send({
      name: "Integration Student",
      email: uniqueEmail,
      department: "CSE",
      age: 21,
      password: "Password123!",
      role: "admin",
    });
    expect(regRes.statusCode).toBe(201);
    expect(regRes.body.student.password).toBeUndefined();
    expect(regRes.body.student.role).toBe("student");

    const loginRes = await request(app).post("/api/students/login").send({
      email: uniqueEmail,
      password: "Password123!",
    });
    expect(loginRes.statusCode).toBe(200);
    expect(loginRes.body.student.password).toBeUndefined();
    expect(loginRes.headers["set-cookie"]).toBeDefined();
  });
});
