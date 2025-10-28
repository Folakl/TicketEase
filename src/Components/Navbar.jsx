  import { Link, useLocation } from "react-router-dom";
  import Signup from "../Pages/Signup";
  import { useNavigate } from "react-router-dom";
  import { useAuth } from "./TicketContext";

  export default function Navbar() {
    const {user,logout} = useAuth();
    const { pathname } = useLocation();
    const navigate = useNavigate();

    const links = [
      { to: "/", label: "Home" },
      { to: "/tickets", label: "Dashboard" },
      { to: "/ticketmanagement", label: "Tickets" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
    ];
    const handleLogout =()=>{
      logout()
      navigate("/login")
    }
    if (!user){
      return null
    }
    return (
      <nav className="bg-green-700 max-width:1440px; text-white p-4 flex justify-between font-medium shadow-md">
        <h3 className="font-bold text-xl">TicketEase</h3>
        <div  className="flex justify-between gap-6  pt-2 ">
          {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`hover:text-gray-200 transition ${
              pathname === link.to ? "text-green-200" : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
        </div>
        <button className="cursor-pointer w-[150px] bg-white text-green-700 h-[40px] hover:bg-green-200 hover:text-green-700 font-bold" onClick={handleLogout}>Logout</button>
      </nav>
    );
  }
