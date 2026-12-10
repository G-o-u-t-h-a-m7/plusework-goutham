import { useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";

function Navbar({ user, onLogout }) {
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await onLogout();
    } catch (error) {
      setLogoutError(error.message || "Logout failed");
    }
  };

  return (
    <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 text-slate-900">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
            <GraduationCap className="h-4 w-4" />
          </div>
          <span className="text-base font-semibold tracking-tight">
            Student Management
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {user && (
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700">
              <span className="font-medium text-slate-900">{user.name}</span>
              <span className="text-slate-400">·</span>
              <span className="capitalize text-slate-600">
                {user.role || "student"}
              </span>
            </div>
          )}

          <Link
            to="/profile"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <User className="h-4 w-4" />
            <span>Profile</span>
          </Link>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="gap-1.5"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Logout</span>
          </Button>
        </div>
      </div>

      {logoutError && (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {logoutError}
        </p>
      )}
    </header>
  );
}

export default Navbar;
