import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import { Route, Routes, useNavigate } from 'react-router-dom'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import  Help from './components/Help'
import Login from './pages/Login'
import Crash from './pages/Crash'
import Register from './pages/Register'
import Profile from './pages/Profile'
import AiChat from './components/AiChat'
import { logoutStudent } from './services/StudentApi'

const App = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleLogin = () => {
    setIsLoggedIn(true);
    navigate('/');
  };
  const handleLogout = async () => {
    await logoutStudent();
    setIsLoggedIn(false);
    navigate('/login', { replace: true });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  
  return (
    <div>
      <Navbar onLogout={handleLogout}/>
      <div className='flex '>
        <Sidebar/>
        <Routes>
          <Route path='/' element={<DashBoard/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/students' element={<Students/>}/>
          <Route path='/settings' element={<Settings/>}/>
          <Route path='/help' element={<Help/>}/>
          <Route path='/login' element={<Login onLogin={handleLogin} />}/>
          <Route path='/crash' element={<Crash/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/profile' element={<Profile/>}/>
          <Route path='/ai' element={<AiChat/>}/>
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App