import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const NavBar = () => {

  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/user/login");

  };


  return (
    <nav className="flex items-center gap-4">

      {!currentUser ? (
        <>
          <Link
            to="/user/register"
            className="px-5 py-2 rounded-lg border border-blue-600
            text-blue-600 hover:bg-blue-600 hover:text-white
            transition-all duration-300"
          >
            Sign Up
          </Link>

          <Link
            to="/user/login"
            className="px-5 py-2 rounded-lg bg-blue-600 text-white
            hover:bg-blue-700 transition-all duration-300"
          >
            Login
          </Link>
        </>
      ) : (
        <>
          <span className="text-slate-700 font-medium">
            Welcome, {currentUser.fullName}
          </span>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg bg-red-500 text-white
            hover:bg-red-600 transition-all duration-300"
          >
            Logout
          </button>
        </>
      )}

    </nav>
  );
};

export default NavBar;