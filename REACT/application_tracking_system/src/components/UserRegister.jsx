
import { useState } from "react";
import { checkEmailExist, register } from "../services/UserApi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";


const UserRegister = () => {
    const [isExist,setIsExist] = useState(false); 
    const [isRegister,setIsRegister] = useState(false);
    const navigate = useNavigate();
    const {currentUser} = useAuth();

    const [user, setUser] = useState({
        fullName: "",
        email: "",
        phoneNumber: "",
        password: ""
    });




  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };
  const handleCheckExist =async (e)=>{
       let res=  await checkEmailExist(e.target.value);
      setIsExist(res.data)

  }

  const handleSubmit = async(e) => {
    e.preventDefault();

    if(!isExist){
        await register(user);
        setIsRegister(true);
        if(currentUser == null){
          
          navigate('/user/login')
        }
        setUser({
        fullName: "",
        email: "",
        phoneNumber: "",
        password: ""
    })
    }
    

  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Create Account
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Register for the Recruitment & Applicant Tracking System
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <input
              id="fullName"
              type="text"
              name="fullName"
              value={user.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Enter your email"
              onBlur={handleCheckExist}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {isExist && (<p className="text-red-500">Email already exist...!</p>)}
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-semibold text-gray-700 mb-2">
              Mobile Number
            </label>

            <input
              id="phoneNumber"
              type="tel"
              name="phoneNumber"
              value={user.phoneNumber}
              onChange={handleChange}
              placeholder="Enter your mobile number"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              id="password"
              type="password"
              name="password"
              value={user.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              minLength={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Create Account
          </button>
            {isRegister && (<p className="text-green-500">User Registered successfully...</p>)}
        </form>
      </div>
    </div>
  );
};

export default UserRegister;
