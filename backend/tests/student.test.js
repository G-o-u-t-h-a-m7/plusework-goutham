
import mongoose from "mongoose";
import request from "supertest";
import connectDB from "../config/db.js";
import app from "../app.js";
import dotenv from "dotenv";
dotenv.config({quiet:true});


    beforeAll(async () => {
        await connectDB();
    },30000);

    afterAll(async () => {
        await mongoose.connection.close();
    }); 

    let studentId;
    const testStud={
        name:"test",
        department:"CSE",
        age:20,
        password:"test@123",
        imageUrl:"",
        imagePublicId:""}

    const makeTestStudent = () => ({
        ...testStud,
        email:`test-${Date.now()}-${Math.random().toString(16).slice(2)}@gmail.com`,
    });
    const updatedStud={
        name:"updatedTest",
        email:"updatedTest",
        department:"CSE",
        age:25,
        password:"updatedTest@123",
        imageUrl:"",
        imagePublicId:""}
    
    describe("Student API Testing", () => { 

        test("GET Students",async()=>{
            const res = await request(app).get("/api/students")
        expect(res.statusCode).toBe(200)})

        test("POST Student",async()=>{
            const res = await request(app).post("/api/students").send(makeTestStudent())
            expect(res.statusCode).toBe(201)
            studentId=res.body.student._id})
        
        test("PUT Student",async()=>{
            const res = await request(app).post("/api/students").send(makeTestStudent())
            expect(res.statusCode).toBe(201)
            studentId=res.body.student._id
            const res2 = await request(app).put(`/api/students/${studentId}`).send(updatedStud)
            expect(res2.statusCode).toBe(200)})
        
        

    })


// beforeAll(async () => {
//     await connectDB();
// });

// afterAll(async () => {
//     await mongoose.connection.close();
// });


// describe("Student API Testing", () => {

//     test("GET /api/student should return a message", async () => {
//         const res = await request(app).get("/api/student");
//         expect(res.status).toBe(200);
//         expect(res.body.message).toBe("Student API Route");
//     });
//     test("GET /api/students should return 401", async () => {
//         const res = await request(app).get("/api/students");
//         expect(res.status).toBe(401);
//     });
// })