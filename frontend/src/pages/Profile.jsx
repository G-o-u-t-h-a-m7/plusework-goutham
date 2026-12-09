import { useEffect, useState } from "react";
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
    <Card className="w-full max-w-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Profile</CardTitle>
        <Button variant="outline" size="sm" onClick={fetchProfile} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh"}
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 text-sm">
        {error && (
          <p role="alert" className="text-red-600">
            {error}
          </p>
        )}
        {loading && !student && <p className="text-muted-foreground">Loading profile...</p>}
        {student && (
          <div className="flex flex-col gap-1.5">
            <p><span className="font-medium">Name:</span> {student.name}</p>
            <p><span className="font-medium">Email:</span> {student.email}</p>
            <p><span className="font-medium">Department:</span> {student.department}</p>
            <p><span className="font-medium">Age:</span> {student.age}</p>
            <p><span className="font-medium">Role:</span> {student.role || "student"}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default Profile;
