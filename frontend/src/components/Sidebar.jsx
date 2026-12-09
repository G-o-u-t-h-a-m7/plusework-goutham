import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-full md:w-48 bg-sky-100 py-4 px-4 flex md:flex-col gap-3 md:gap-2 flex-wrap">
      <p className="text-lg font-semibold w-full md:w-auto">Menu</p>
      <Link to="/" className="hover:text-blue-700">
        Dashboard
      </Link>
      <Link to="/students" className="hover:text-blue-700">
        Students
      </Link>
      <Link to="/ai" className="hover:text-blue-700">
        AI Chat
      </Link>
      <Link to="/about" className="hover:text-blue-700">
        About
      </Link>
      <Link to="/help" className="hover:text-blue-700">
        Help
      </Link>
      <Link to="/settings" className="hover:text-blue-700">
        Settings
      </Link>
    </aside>
  );
};

export default Sidebar;
