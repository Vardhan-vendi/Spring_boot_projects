
import { Link, useNavigate } from "react-router-dom";
import image from "../../public/assets/dragon_register.jpg";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import {
  registerUser,
  checkEmailAlreadyExists
} from "../service/UserController";

const Register = () => {
  const [cpassword, setCpassword] = useState("");
  const [status, setStatus] = useState(false);
  const [error, setError] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showCPassword, setShowCPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [checkingEmail, setCheckingEmail] = useState(false);
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    setSubmitError("");

    if (!userInfo.fullName.trim()) {
      setSubmitError("Please enter your full name");
      return;
    }

    if (!userInfo.email.trim()) {
      setSubmitError("Please enter your email");
      return;
    }

    if (checkingEmail) {
      setSubmitError("Please wait, checking email...");
      return;
    }

    if (status) {
      setSubmitError("Email already exists");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(userInfo.phoneNumber)) {
      setSubmitError("Please enter a valid mobile number");
      return;
    }

    if (!userInfo.password) {
      setSubmitError("Please enter your password");
      return;
    }

    if (userInfo.password.length < 8 ||userInfo.password.length >100|| cpassword.length < 8 || cpassword.length >100 ) {
      setError(true);
      setSubmitError("Password must be between 8 and 100 characters");
      return;
    }

    if (userInfo.password !== cpassword) {
      setError(true);
      setSubmitError("Passwords do not match");
      return;
    }

    try {
      // Check email again before registration
      const emailExists = await checkEmailAlreadyExists(userInfo.email);

      if (emailExists) {
        setStatus(true);
        setSubmitError("Email already exists");
        return;
      }

      const savedInfo = await registerUser(userInfo);

      console.log(savedInfo);

      setUserInfo({
        fullName: "",
        email: "",
        phoneNumber: "",
        password: "",
      });

      setCpassword("");
      setError(false);
      setMessage("");
      setStatus(false);
      setSubmitError("");
      setShowPassword(false);
      setShowCPassword(false);

      navigate('/login')

    } catch (err) {
      setSubmitError(
        err.response?.data?.message ||
        err.response?.data ||
        "Registration failed"
      );
    }
  };

  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setUserInfo({ ...userInfo, [name]: value });

    setSubmitError("");

    if (name === "email") {
      setStatus(false);
    }

    if (name === "phoneNumber") {
      setMessage("");
    }

    if (name === "password") {
      setError(false);
    }
  };

  const handleEmailCheck = async () => {
    if (!userInfo.email.trim()) return;

    try {
      setCheckingEmail(true);

      const exists = await checkEmailAlreadyExists(userInfo.email);

      setStatus(exists);
    } catch (err) {
      console.error(err);
    } finally {
      setCheckingEmail(false);
    }
  };

  const checkPassword = () => {
    setError(userInfo.password !== cpassword);
  };

  const mobileCheck = (e) => {
    const mobileRegex = /^[6-9][0-9]{9}$/;

    setMessage("");

    if (!mobileRegex.test(e.target.value)) {
      setMessage("Enter the valid mobile");
    }
  };

  const handleShowPassword = () => {
    setShowPassword(p => !p);
  };

  const handleShowCPassword = () => {
    setShowCPassword(p => !p);
  };

  return (
    <div className="flex w-full border-white shadow-[0px_0px_15px_rgb(133,212,209)] border-2 rounded-2xl">
      <form
        className="flex-1 flex flex-col gap-3 justify-center items-center group p-5 rounded-l-2xl border w-full "
        onSubmit={submitHandler}
      >
        <div className="flex flex-col justify-center items-start w-full">
          <label
            className=" 
            text-white 
            opacity-50
            translate-y-2
            pointer-events-none
            transition-all duration-500 ease-in-out
            group-hover:opacity-100
            group-hover:-translate-y-1
            group-hover:pointer-events-auto"
          >
            Full Name
          </label>

          <input
            required
            type="text"
            
            name="fullName"
            value={userInfo.fullName}
            onChange={onChangeHandler}
            className="border-0 border-b-2 border-gray-500 outline-none text-green-400 w-full"
             autoComplete="off"
          />
        </div>

        <div className="flex flex-col justify-center items-start w-full ">
          <label className=" text-white opacity-50 translate-y-2 pointer-events-none transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:-translate-y-1 group-hover:pointer-events-auto ">
            Email
          </label>

          <input
            required
            type="email"
            name="email"
            value={userInfo.email}
            onChange={onChangeHandler}
            onBlur={handleEmailCheck}
            className="text-green-400 border-0 border-b-2 border-gray-500 outline-none w-full"
             autoComplete="off"
          />

          {status && <p className="text-red-500">Email already Exists...</p>}
        </div>

        <div className="flex flex-col justify-center items-start w-full">
          <label className="  text-white opacity-50 translate-y-2 group-hover:opacity-100 group-hover:-translate-1 transitio-all duration-500 ease-in-out ">
            mobile
          </label>

          <input
            required
            type="tel"
            name="phoneNumber"
            maxLength={10}
            value={userInfo.phoneNumber}
            onChange={onChangeHandler}
            onBlur={mobileCheck}
            className="text-green-400 border-0 border-b-2 border-gray-500 outline-none w-full"
             autoComplete="off"
          />

          {message && <p className="text-red-500">{message}</p>}
        </div>

        <div className="flex flex-col justify-center items-start w-full">
          <label className="  text-white opacity-50 translate-y-2 group-hover:opacity-100 group-hover:-translate-1 transitio-all duration-500 ease-in-out ">
            Password
          </label>

          <div className="w-full flex relative">
            <input
              required
              type={showPassword ? "text" : "password"}
              name="password"
              value={userInfo.password}
              onChange={onChangeHandler}
              className="text-green-400 border-0 border-b-2 border-gray-500 outline-none w-full"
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
        </div>

        <div className="flex flex-col justify-center items-start w-full">
          <label className=" text-white  opacity-50 translate-y-2 transistion-all duration-500 ease-in-out group-hover:opacity-100 group-hover:-translate-y-1">
            Confirm Password
          </label>

          <div className="w-full flex relative">
            <input
              required
              type={showCPassword ? "text" : "password"}
              name="cpassword"
              value={cpassword}
              onChange={(e) => {
                setCpassword(e.target.value);
                setError(false);
              }}
              onBlur={checkPassword}
              className=" text-green-400 border-0 border-b-2 outline-none border-gray-500 w-full"
            />

            {showCPassword ? (
              <Eye
                onClick={handleShowCPassword}
                className="-translate-y-4 absolute right-1 cursor-pointer"
              />
            ) : (
              <EyeOff
                onClick={handleShowCPassword}
                className="-translate-y-4 absolute right-1 cursor-pointer"
              />
            )}
          </div>

          {error && (
            <p className="text-red-500">
              confirm password does not match the password
            </p>
          )}
        </div>

        <button
          type="submit"
          className="border-2 text-white opacity-50 outline-none rounded-2xl p-2 mt-2 w-full font-bold hover:opacity-100 cursor-pointer hover:bg-[#2f2f2f]"
        >
          Register
        </button>

        {submitError && <p className="text-red-500">{submitError}</p>}

        <p className="">
          already have account?{" "}
          <Link to="/login" className="text-red-500">
            click here
          </Link>
        </p>
      </form>

      <div className="h-[80%] flex-1">
        <img
          src={image}
          alt="Task Management"
          className="w-full h-130 object-cover rounded-r-2xl shadow-[-5px_0_12px_rgba(235,235,235)]"
        />
      </div>
    </div>
  );
};

export default Register;
