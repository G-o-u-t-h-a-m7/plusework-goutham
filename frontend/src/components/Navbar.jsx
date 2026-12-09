import React from "react";
import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const [logoutError, setLogoutError] = React.useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await onLogout();
    } catch (error) {
      setLogoutError(error.message || "Logout failed");
    }
  };

  return (
    <nav className="bg-sky-300 border-b border-gray-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-bold">Student Management System</h1>
        {user && (
          <p className="text-xs text-slate-800">
            Signed in as {user.name} ({user.role || "student"})
          </p>
        )}
      </div>
      <div className="flex items-center gap-4 text-base font-medium">
        <Link to="/" className="hover:text-blue-700">
          Dashboard
        </Link>
        <Link to="/profile" className="hover:text-blue-700">
          Profile
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="cursor-pointer hover:text-blue-700"
        >
          Logout
        </button>
      </div>
      {logoutError && (
        <p role="alert" className="text-red-700 text-sm w-full">
          {logoutError}
        </p>
      )}
    </nav>
  );
}

export default Navbar;
