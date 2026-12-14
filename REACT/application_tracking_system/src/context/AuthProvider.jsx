import { createContext, useContext, useState } from "react";

//CONTEXT API
const AuthContext = createContext(null);

//Provide the context
const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const loginCredentials = (userData) => {
    setCurrentUser(userData);
  };
  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, loginCredentials, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
//3.ACCESS THE CONTEXT
export const useAuth = ()=>{
  return useContext(AuthContext)
}
export default AuthProvider;
