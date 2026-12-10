import { useEffect, useState } from "react";
import { Pencil, Search, Trash2, UserPlus } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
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
  const [searchQuery, setSearchQuery] = useState("");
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

  const query = searchQuery.trim().toLowerCase();
  const filteredStudents = query
    ? students.filter(
        (s) =>
          s.name?.toLowerCase().includes(query) ||
          s.email?.toLowerCase().includes(query) ||
          s.department?.toLowerCase().includes(query)
      )
    : students;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Students
          </h1>
          <p className="text-sm text-slate-600">
            {students.length} {students.length === 1 ? "record" : "records"} total
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            placeholder="Search name, email, dept..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 bg-white"
            aria-label="Search students"
          />
        </div>
      </div>

      {isAdmin && (
        <Card className="border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <UserPlus className="h-4 w-4 text-slate-600" />
              <span>{editId ? "Update Student" : "Add Student"}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
            >
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="student-name">Name</Label>
                <Input
                  id="student-name"
                  type="text"
                  name="name"
                  placeholder="Full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="student-email">Email</Label>
                <Input
                  id="student-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="student-department">Department</Label>
                <Input
                  id="student-department"
                  type="text"
                  name="department"
                  placeholder="e.g. CSE"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="student-age">Age (18-50)</Label>
                <Input
                  id="student-age"
                  type="number"
                  name="age"
                  placeholder="21"
                  value={formData.age}
                  onChange={handleChange}
                  min="18"
                  max="50"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="student-password">
                  {editId ? "New Password (optional)" : "Password (min 6 chars)"}
                </Label>
                <Input
                  id="student-password"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={editId ? undefined : 6}
                  required={!editId}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="student-role">Role</Label>
                <select
                  id="student-role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="student">Student</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="sm:col-span-2 lg:col-span-3 flex gap-2 pt-1">
                <Button type="submit" disabled={submitting}>
                  {submitting
                    ? "Saving..."
                    : editId
                      ? "Update Student"
                      : "Add Student"}
                </Button>
                {editId && (
                  <Button type="button" variant="outline" onClick={handleCancel}>
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <Card className="border-slate-200 overflow-hidden">
        {loading ? (
          <CardContent className="p-6 text-sm text-slate-500">
            Loading students...
          </CardContent>
        ) : filteredStudents.length === 0 ? (
          <CardContent className="p-6 text-sm text-slate-500">
            {query ? "No students match your search." : "No students found."}
          </CardContent>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Department</th>
                  <th className="px-4 py-3 font-medium">Age</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  {isAdmin && <th className="px-4 py-3 font-medium text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredStudents.map((s) => (
                  <tr key={s._id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-medium text-slate-900">{s.name}</td>
                    <td className="px-4 py-3 text-slate-600">{s.email}</td>
                    <td className="px-4 py-3 text-slate-600">{s.department}</td>
                    <td className="px-4 py-3 text-slate-600">{s.age}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
                          s.role === "admin"
                            ? "bg-slate-900 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {s.role || "student"}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1.5">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(s)}
                            aria-label={`Edit ${s.name}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(s._id)}
                            aria-label={`Delete ${s.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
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
      </Card>
    </div>
  );
}

export default Students;
