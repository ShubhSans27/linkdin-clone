import { createContext,useEffect, useState } from "react";


const AuthContext = createContext();

export const AuthProvider = ({children}) =>{
    const [isAuthenticated , setIsAuthenticated ] = useState(false);

    useEffect(()=>{
    const loggedIn = localStorage.getItem('authToken')
    setIsAuthenticated(!!loggedIn);
    } , [])
    
    const logins =  (token) => {
        localStorage.setItem('authToken' , token);
        setIsAuthenticated(true)
    };

    const logouts = () => {
        localStorage.removeItem('authToken');
        setIsAuthenticated(false)
    };

    return (
        <>
         <AuthContext.Provider value={{isAuthenticated , logins , logouts}} >
            {children}
         </AuthContext.Provider>
        </>
    );
};

export default AuthContext;
