// import { createContext, useContext, useEffect, useState } from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//    const [tickets, setTickets] = useState([
//     // { title: "Bug in login form", status: "open" },
//     // { title: "UI misalignment", status: "in_progress" },
//     // { title: "Payment issue fixed", status: "closed" },
//   ]);

//   const total = tickets.length;
//   const open = tickets.filter((t) => t.status === "open").length;
//   const resolved = tickets.filter((t) => t.status === "closed").length;


//     useEffect(() => {
//     try {
//       const session = JSON.parse(localStorage.getItem("ticketapp_session"));
//       if (session && session.email && session.token) {
//         setUser(session);
//       } else {
//         setUser(null);
//       }
//     } catch {
//       setUser(null);
//     }
//   }, []);

//   // ✅ Login
//   const login = (email, password) => {
//     const users = JSON.parse(localStorage.getItem("users")) || [];
//     const existingUseremail = users.find(
//       (u) => u.email === email 
//     );
//     const existingUserpassword = users.find(
//       (u) => u.password === password && u.email === email
//     );

  
   
//     if (!existingUseremail) {
//       return { success: false, message: "you do not have an account with us,sign up!" };
//     } else if (!existingUserpassword){
//       return{ success :false, message: "wrong password,try again"}
//     }else{ 
//         const session = { email, token: Date.now() };
//     localStorage.setItem("ticketapp_session", JSON.stringify(session));
//     setUser(session);
//     setTickets(tickets) 
//     return { success: true };
    
//     }

  
//   };

//   //  Logout
//   const logout = () => {
//     localStorage.removeItem("ticketapp_session");
//     setUser(null);
//   };

//   //  Signup
//   const signup = (data) => {
//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     if (users.some((u) => u.email === data.email)) {
//       return { success: false, message: "User already exists" };
//     }

//     users.push(data);
//     localStorage.setItem("users", JSON.stringify(users));

//    const session = { name: data.name, email: data.email, token: Date.now() };
//     localStorage.setItem("ticketapp_session", JSON.stringify(session));
//     setUser(session);

//     return { success: true };
//   };

//   //  Provide to children
//   return (
//     <AuthContext.Provider value={{ user,setUser, login, signup, logout,total,open,resolved }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// //  Custom Hook to use Auth
// export const  useAuth = () => useContext(AuthContext);

 
 
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]); 

  // 🔹 Load session on startup
  useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem("ticketapp_session"));
      if (session && session.email && session.token) {
        setUser(session);

        // Load only that user’s tickets
        const userTickets =
          JSON.parse(localStorage.getItem(`tickets_${session.email}`)) || [];
        setTickets(userTickets);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
      setTickets([]);
    }
  }, []);

  // 🔹 Keep current user’s tickets synced to storage
  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(`tickets_${user.email}`, JSON.stringify(tickets));
    }
  }, [tickets, user]);

  // 🔹 Ticket actions
  const addTicket = (ticket) => {
    setTickets((prev) => [{ id: Date.now(), ...ticket }, ...prev]);
  };

  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTicketStatus = (id, newStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
  };
  const updateTicket = (updatedTicket) => {
  setTickets((prev) =>
    prev.map((t) => (t.id === updatedTicket.id ? updatedTicket : t))
  );
};

  // 🔹 Ticket stats
  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "open").length;
  const resolved = tickets.filter((t) => t.status === "closed").length;

  // 🔹 Login
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!existingUser) {
      const userExists = users.some((u) => u.email === email);
      return {
        success: false,
        message: userExists
          ? "Wrong password, try again."
          : "You don't have an account, sign up!",
      };
    }

    const session = { name: existingUser.name, email, token: Date.now() };
    localStorage.setItem("ticketapp_session", JSON.stringify(session));
    setUser(session);

    // Load their personal tickets
    const userTickets =
      JSON.parse(localStorage.getItem(`tickets_${email}`)) || [];
    setTickets(userTickets);

    return { success: true };
  };

  // 🔹 Signup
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

    // Initialize empty ticket list for that user
    localStorage.setItem(`tickets_${data.email}`, JSON.stringify([]));

    return { success: true };
  };

  // 🔹 Logout
  const logout = () => {
    localStorage.removeItem("ticketapp_session");
    setUser(null);
      setTickets([]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        tickets,
        addTicket,
        deleteTicket,
        updateTicketStatus,
        login,
        signup,
        logout,
        total,
        open,
        resolved,
        updateTicket
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
