import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerStudent } from "../services/StudentApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData.entries());
    const studentData = {
      name: String(raw.name || "").trim(),
      email: String(raw.email || "").trim().toLowerCase(),
      department: String(raw.department || "").trim(),
      age: Number(raw.age),
      password: String(raw.password || ""),
      adminBootstrapKey: String(raw.adminBootstrapKey || ""),
    };

    try {
      await registerStudent(studentData);
      setSuccess("Registration successful. Redirecting to login...");
      e.currentTarget.reset();
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-center">
          Student Registration
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Label htmlFor="reg-name">Name</Label>
            <Input id="reg-name" name="name" type="text" placeholder="Name" required />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="reg-email">Email</Label>
            <Input id="reg-email" name="email" type="email" placeholder="Email" required />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="reg-department">Department</Label>
            <Input
              id="reg-department"
              name="department"
              type="text"
              placeholder="Department"
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="reg-age">Age (18-50)</Label>
            <Input
              id="reg-age"
              name="age"
              type="number"
              min="18"
              max="50"
              placeholder="Age"
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="reg-password">Password (min 6 characters)</Label>
            <Input
              id="reg-password"
              name="password"
              type="password"
              minLength={6}
              placeholder="Password"
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="reg-admin-key">Admin setup key (optional)</Label>
            <Input
              id="reg-admin-key"
              name="adminBootstrapKey"
              type="password"
              autoComplete="off"
              placeholder="Only provided by the site owner"
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
          {success && (
            <p role="status" className="text-sm text-green-700">
              {success}
            </p>
          )}
          <Button type="submit" disabled={isSubmitting} className="w-full mt-1">
            {isSubmitting ? "Registering..." : "Register"}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="underline text-foreground">
              Login
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

export default Register;
