import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  getAllStudents,
  createStudent,
  updateStudentById,
  deleteStudentById,
} from "../services/StudentApi";

const EMPTY_FORM = {
  name: "",
  email: "",
  department: "",
  age: "",
  password: "",
  role: "student",
};

function Students({ user }) {
  const isAdmin = user?.role === "admin";
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Error fetching students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadStudents = async () => {
      try {
        const data = await getAllStudents();
        if (active) {
          setStudents(Array.isArray(data) ? data : []);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Error fetching students");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadStudents();
    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        department: formData.department.trim(),
        age: Number(formData.age),
        role: formData.role,
      };
      if (formData.password.trim()) {
        payload.password = formData.password;
      }

      if (editId) {
        await updateStudentById(editId, payload);
      } else {
        await createStudent(payload);
      }

      setFormData(EMPTY_FORM);
      setEditId(null);
      await fetchStudents();
    } catch (err) {
      setError(err.message || "Error submitting form");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData(EMPTY_FORM);
    setEditId(null);
    setError("");
  };

  const handleEdit = (s) => {
    setFormData({
      name: s.name || "",
      email: s.email || "",
      department: s.department || "",
      age: s.age ?? "",
      password: "",
      role: s.role || "student",
    });
    setEditId(s._id);
    setError("");
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteStudentById(id);
      await fetchStudents();
    } catch (err) {
      setError(err.message || "Error deleting student");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {isAdmin && (
        <div className="max-w-md">
          <h2 className="text-lg font-semibold mb-3">
            {editId ? "Update Student" : "Add Student"}
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <Label htmlFor="student-name">Name</Label>
              <Input
                id="student-name"
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="student-email">Email</Label>
              <Input
                id="student-email"
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="student-department">Department</Label>
              <Input
                id="student-department"
                type="text"
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="student-age">Age (18-50)</Label>
              <Input
                id="student-age"
                type="number"
                name="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                min="18"
                max="50"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="student-password">
                {editId ? "New Password (optional)" : "Password (min 6 chars)"}
              </Label>
              <Input
                id="student-password"
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                minLength={editId ? undefined : 6}
                required={!editId}
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor="student-role">Role</Label>
              <select
                id="student-role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none"
              >
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={submitting}>
                {submitting
                  ? "Saving..."
                  : editId
                    ? "Update Student"
                    : "Add Student"}
              </Button>
              {editId && (
                <Button type="button" variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </div>
      )}

      {error && (
        <p role="alert" className="text-red-600 text-sm">
          {error}
        </p>
      )}

      <div>
        <h2 className="text-lg font-semibold mb-3">Students List</h2>
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading students...</p>
        ) : students.length === 0 ? (
          <p className="text-sm text-muted-foreground">No students found.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="p-3 font-medium">Name</th>
                  <th className="p-3 font-medium">Email</th>
                  <th className="p-3 font-medium">Department</th>
                  <th className="p-3 font-medium">Age</th>
                  <th className="p-3 font-medium">Role</th>
                  {isAdmin && <th className="p-3 font-medium">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id} className="border-b last:border-b-0">
                    <td className="p-3">{s.name}</td>
                    <td className="p-3">{s.email}</td>
                    <td className="p-3">{s.department}</td>
                    <td className="p-3">{s.age}</td>
                    <td className="p-3">{s.role || "student"}</td>
                    {isAdmin && (
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleEdit(s)}>
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(s._id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Students;
