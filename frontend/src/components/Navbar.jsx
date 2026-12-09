import React from 'react'
import { Link } from 'react-router-dom'

function Navbar({onLogout}) {
    const [logoutError, setLogoutError] = React.useState("")

    const handleLogout = async () => {
        setLogoutError("")
        try {
            await onLogout()
        } catch (error) {
            setLogoutError(error.message)
        }
    }

    return(
           <nav className='bg-sky-300 border-b border-gray-200 px-6 py-4 flex items-center justify-between'>
                <div> <h1 className='text-xl font-bold cursor-pointer'>Student Management System</h1>
                </div>
                <div className='flex flex-row-1 gap-4'>
                <Link to='/login' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'>Login</Link>
                <Link to ='/' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'>Dashboard</Link>
                <Link to='/profile' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'> Profile </Link>
                <Link to='/register' className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'> Register </Link>
                <button type='button' onClick={handleLogout} className='text-lg cursor-pointer hover:text-blue-500 hover:text-xl'>Logout</button>
                </div>
                {logoutError && <p role='alert' className='text-red-700'>{logoutError}</p>}
            </nav>
    )
}

export default Navbar