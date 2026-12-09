import { Link } from "react-router-dom";

const DashBoard = ({ user }) => {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
      <p className="text-sm text-muted-foreground">
        Welcome{user?.name ? `, ${user.name}` : ""}. Use the links below to manage students or check your profile.
      </p>
      <div className="flex flex-wrap gap-3 text-sm">
        <Link to="/students" className="rounded-md border px-3 py-2 hover:bg-muted">
          View Students
        </Link>
        <Link to="/profile" className="rounded-md border px-3 py-2 hover:bg-muted">
          My Profile
        </Link>
        <Link to="/ai" className="rounded-md border px-3 py-2 hover:bg-muted">
          AI Assistant
        </Link>
      </div>
    </div>
  );
};

export default DashBoard;
