import { useEffect, useState } from "react";
import { RefreshCw, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProfile } from "../services/StudentApi";

function Profile({ initialUser = null }) {
  const [student, setStudent] = useState(initialUser);
  const [loading, setLoading] = useState(!initialUser);
  const [error, setError] = useState("");

  async function fetchProfile() {
    setLoading(true);
    setError("");
    try {
      const data = await getProfile();
      setStudent(data.student || null);
    } catch (err) {
      setError(err.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        if (active) {
          setStudent(data.student || null);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load profile");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadProfile();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex flex-col gap-4 max-w-lg">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        My Profile
      </h1>

      <Card className="border-slate-200">
        <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-slate-100">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <User className="h-4 w-4 text-slate-600" />
            <span>Account Details</span>
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchProfile}
            disabled={loading}
            className="gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>{loading ? "Refreshing..." : "Refresh"}</span>
          </Button>
        </CardHeader>
        <CardContent className="pt-4 flex flex-col gap-3 text-sm">
          {error && (
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
            >
              {error}
            </div>
          )}
          {loading && !student && (
            <p className="text-slate-500">Loading profile...</p>
          )}
          {student && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-slate-500">Name</dt>
                <dd className="font-medium text-slate-900 mt-0.5">{student.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Email</dt>
                <dd className="font-medium text-slate-900 mt-0.5">{student.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Department</dt>
                <dd className="font-medium text-slate-900 mt-0.5">{student.department}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Age</dt>
                <dd className="font-medium text-slate-900 mt-0.5">{student.age}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Role</dt>
                <dd className="mt-0.5">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium capitalize text-slate-800">
                    {student.role || "student"}
                  </span>
                </dd>
              </div>
            </dl>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default Profile;
