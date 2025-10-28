import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);


    useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem("ticketapp_session"));
      if (session && session.email && session.token) {
        setUser(session);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  }, []);

  // ✅ Login
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUseremail = users.find(
      (u) => u.email === email 
    );
    const existingUserpassword = users.find(
      (u) => u.password === password && u.email === email
    );
    
  
   
    if (!existingUseremail) {
      return { success: false, message: "you do not have an account with us,sign up!" };
    } else if (!existingUserpassword){
      return{ success :false, message: "wrong password,try again"}
    }else{ 
        const session = { email, token: Date.now() };
    localStorage.setItem("ticketapp_session", JSON.stringify(session));
    setUser(session);
    return { success: true };
    }

  
  };

  //  Logout
  const logout = () => {
    localStorage.removeItem("ticketapp_session");
    setUser(null);
  };

  //  Signup
  const signup = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some((u) => u.email === data.email)) {
      return { success: false, message: "User already exists" };
    }

    users.push(data);
    localStorage.setItem("users", JSON.stringify(users));

   const session = { name: data.name, email: data.email, token: Date.now() };
    localStorage.setItem("ticketapp_session", JSON.stringify(session));
    setUser(session);

    return { success: true };
  };

  //  Provide to children
  return (
    <AuthContext.Provider value={{ user,setUser, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

//  Custom Hook to use Auth
export const  useAuth = () => useContext(AuthContext);

 
 