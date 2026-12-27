import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";

const Header = ({className}) => {
  const { userCredientials } = useContext(AuthContext);
   console.log("userCredientials :",userCredientials)
  return (
    <header className={className} >
      <h2
        className="text-3xl font-bold font-poppins tracking-wider
                        bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400
                        bg-clip-text text-transparent
                        drop-shadow-[0_0_12px_rgba(34,211,238,0.35)]"
      >
        TASK MANAGEMENT SYSTEM
      </h2>
      {userCredientials === null?(
      <div className="flex justify-around items-center gap-4 ">
        <Link
          to="/register"
          className="border-2 border-gray-300 p-2 rounded-2xl text-white hover:bg-gray-200 hover:text-blue-600 transition"
        >
          Sign In
        </Link>
        <Link
          to="/login"
          className="border-2 border-gray-300 p-2 rounded-2xl text-white hover:bg-gray-200 hover:text-blue-600 transition"
        >
          Login
        </Link>
      </div>
      ) : (
        <h1>welcome {userCredientials.fullName}</h1>
      )
      }
    </header>
  );
};

export default Header;
