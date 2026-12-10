import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import DashBoard from "./pages/DashBoard";
import About from "./components/About";
import Students from "./components/Students";
import Settings from "./components/Settings";
import Help from "./components/Help";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AiChat from "./components/AiChat";
import { getProfile, logoutStudent } from "./services/StudentApi";

const App = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      try {
        const data = await getProfile();
        if (active && data?.student) {
          setUser(data.student);
        }
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    };
    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser || null);
    navigate("/", { replace: true });
  };

  const handleLogout = async () => {
    try {
      await logoutStudent();
    } finally {
      setUser(null);
      navigate("/login", { replace: true });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="flex items-center gap-2.5 text-sm text-slate-600">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
          <span>Checking session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-5xl">
            <Routes>
              <Route path="/" element={<DashBoard user={user} />} />
              <Route path="/about" element={<About />} />
              <Route path="/students" element={<Students user={user} />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<Help />} />
              <Route path="/profile" element={<Profile initialUser={user} />} />
              <Route path="/ai" element={<AiChat />} />
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="/register" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
