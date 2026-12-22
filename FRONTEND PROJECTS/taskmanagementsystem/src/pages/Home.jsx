import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="h-full flex flex-col items-center justify-evenly">
      <p className="text-pink-400 text-2xl font-bold">
        Welcome to our application ,{" "}
        <span className="font-extrabold text-3xl leading-tight text-green-300">
          Boss...
        </span>
      </p>

      <div
        className="border border-cyan-500/30 rounded-2xl
                bg-slate-900/70 backdrop-blur-md
                text-3xl p-6 font-bold capitalize tracking-wider
                text-cyan-300
                hover:bg-slate-800 hover:border-cyan-400/60
                hover:shadow-[0_0_20px_rgba(34,211,238,0.12)]
                transition-all duration-300 cursor-pointer"
      >
        <p>Manage your Tasks.</p>
        <p className="text-gray-300 mt-2">Achieve more every day.</p>
      </div>
      <div className="flex gap-1 ">
        <Link
          to="/register"
          className="flex gap-1 cursor-pointer border-0 p-3 rounded-2xl items-center bg-blue-300 hover:bg-blue-500 hover:text-white transistion "
        >
          Get Started <ArrowRight />
        </Link>
        <Link
          to="/Login"
          className="flex gap-1 cursor-pointer border-0 p-3 rounded-2xl items-center bg-blue-300 hover:bg-blue-500 hover:text-white transistion "
        >
          {" "}
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Home;
