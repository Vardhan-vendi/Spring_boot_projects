import { Link, useNavigate } from "react-router-dom";
import ice_dragon from "/assets/ice_dragon.jpg";
import { useContext, useState } from "react";
import { loginUser } from "../service/UserController";
import { Eye, EyeOff } from "lucide-react";
import { AuthContext } from "../context/AuthProvider";

const Login = () => {

  const navigate = useNavigate();
  const {login} = useContext(AuthContext)
  const [userInfo, setuserInfo] = useState({
    email: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [emailStatus, setEmailStatus] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [showPassword,setShowPassword] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    if (!userInfo.email.trim()) {
      setEmailStatus(true);
      setErrorMessage("Please enter your email");
      return;
    }
    if (!userInfo.password.trim()) {
      setPasswordStatus(true);
      setErrorMessage("Please enter your password");
      return;
    }
    if (
      userInfo.password.length < 8 ||
      userInfo.password.length > 100 
    ) {
      setPasswordStatus(true);
      setErrorMessage("Password must be between 8 and 100 characters");
      return;
    }

    try {
      const loggedUser = await loginUser(userInfo);

      setuserInfo({
        email: "",
        password: "",
      });
      setEmailStatus(false);
      setPasswordStatus(false);
      setSubmitStatus("");
      setErrorMessage("");
      console.log("loggeduser :",loggedUser)
      login(loggedUser)
      navigate("/dashboard")

    } catch (err) {
      setSubmitStatus(
        err.response?.data?.message || err.response?.data || "Login failed",
      );
      return;
    }

    
  };
  const changehandler = (e) => {
    const { name, value } = e.target;

    setuserInfo({ ...userInfo, [name]: value });

    if (name === "email") {
      setErrorMessage("");
    }
    if (name === "password") {
      setErrorMessage("");
    }
  };

  const handleShowPassword = (e)=>{
    setShowPassword(p=>!p)
  }
  return (
    <div className=" flex border-2 border-blue-300 w-[70%] h-fit rounded-2xl  shadow-[5px_0_12px_rgba(235,235,235) ">
      <div className="h-[80%] flex-1  rounded-l-2xl">
        <img
          src={ice_dragon}
          alt="Task Management"
          className="w-full h-130 object-fill rounded-l-2xl shadow-[5px_0_12px_rgba(235,235,235)]"
        />
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex-1 flex flex-col gap-3 justify-center items-center group p-5 rounded-r-2xl border text-blue-300 "
      >
        <div className="flex flex-col justify-center items-start w-full pl-2 ">
          <label className="text-white opacity-50 translate-y-2 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-500 ease-in-out">
            Email
          </label>
          <input
            type="text"
            name="email"
            value={userInfo.email}
            onChange={changehandler}
            className="border-0 border-b-2 border-white w-full outline-none"
          />
          {emailStatus && <p className="text-red-400">{errorMessage}</p>}
        </div>
        <div className="flex flex-col justify-center items-start w-full pl-2 ">
          <label className="text-white opacity-50 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-hover:-translate-y-1 transition-all duration-500 ease-in-out">
            Password
          </label>
          <div className="w-full flex relative">
            <input
              required
              type={showPassword ? "text" : "password"}
              name="password"
              value={userInfo.password}
              onChange={changehandler}
              className="border-0 border-b-2 border-white w-full outline-none "
             autoComplete="off"
            />

            {showPassword ? (
              <Eye
                onClick={handleShowPassword}
                className="-translate-y-4 absolute right-1 cursor-pointer"
              />
            ) : (
              <EyeOff
                onClick={handleShowPassword}
                className="-translate-y-4 absolute right-1 cursor-pointer"
              />
            )}
          </div>
          {passwordStatus && <p className="text-red-400">{errorMessage}</p>}
        </div>

        <button
          type="submit"
          className=" mt-3 border-2 border-white text-white opacity-50 p-3 w-full hover:opacity-100 transition-all duration-700 ease-in-out rounded-2xl cursor-pointer hover:bg-[#D6ECF8] hover:font-bold hover:text-black"
        >
          Submit
        </button>

        <p className="text-white">
          New user ?{" "}
          <Link to="/register" className="text-red-500">
            Click Here
          </Link>
        </p>

        {submitStatus && <p className="text-blue-600">{submitStatus}</p>}
      </form>
    </div>
  );
};

export default Login;
