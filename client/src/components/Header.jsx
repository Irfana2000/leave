import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { logout } from "../redux/reducer/authSlice"

const Header = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login")
  }

  return (
   <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg px-6 py-4 flex justify-between items-center rounded-b-md">
     {/* Left Side - Logo / Home */}
      <div>
         <Link 
         to="/" 
         className="text-2xl font-semibold tracking-wide hover:text-blue-400 transition-colors duration-200"
         >
           Home
        </Link> 
      </div>

      {/* Navigation */}
      <nav className="flex items-center space-x-6">
        {isAuthenticated ? (
          <>
            <span className="text-sm font-medium text-gray-300">
              Welcome, <span className="text-white font-semibold">{user?.name || "User"}</span>
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2 rounded-md transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-md transition-colors"
          >
            Login
          </Link>
        )}
      </nav>
    </header>
  )
}

export default Header
