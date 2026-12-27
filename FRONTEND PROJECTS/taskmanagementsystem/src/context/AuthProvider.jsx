import { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({children}) => {
const [userCredientials,setUserCredientials] = useState(null);

    const login = (data)=>{
        setUserCredientials(data);
    }
    const logout =()=>{
        setUserCredientials(null)
    }

  return (
    <AuthContext.Provider value={{userCredientials,setUserCredientials,login,logout}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
