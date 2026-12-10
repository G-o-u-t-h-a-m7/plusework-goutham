import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { registerStudent } from "../services/StudentApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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

    const form = e.currentTarget;
    const formData = new FormData(form);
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
      form.reset();
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-5">
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
          <GraduationCap className="h-5 w-5" />
        </div>
        <h1 className="text-lg font-semibold tracking-tight text-slate-900">
          Student Management System
        </h1>
      </div>

      <Card className="shadow-sm border-slate-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold">
            Create an account
          </CardTitle>
          <CardDescription className="text-xs">
            Register as a student to access the portal.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-name">Name</Label>
              <Input id="reg-name" name="name" type="text" placeholder="Full name" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-email">Email</Label>
              <Input
                id="reg-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="reg-department">Department</Label>
                <Input
                  id="reg-department"
                  name="department"
                  type="text"
                  placeholder="e.g. CSE"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="reg-age">Age (18-50)</Label>
                <Input
                  id="reg-age"
                  name="age"
                  type="number"
                  min="18"
                  max="50"
                  placeholder="21"
                  required
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="reg-password">Password (min 6 characters)</Label>
              <Input
                id="reg-password"
                name="password"
                type="password"
                minLength={6}
                placeholder="••••••••"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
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
              <div
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                {error}
              </div>
            )}
            {success && (
              <div
                role="status"
                className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700"
              >
                {success}
              </div>
            )}
            <Button type="submit" disabled={isSubmitting} className="w-full mt-1">
              {isSubmitting ? "Creating account..." : "Register"}
            </Button>
            <p className="text-xs text-center text-muted-foreground pt-1">
              Already have an account?{" "}
              <Link to="/login" className="font-medium underline text-foreground">
                Sign in
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Register;
