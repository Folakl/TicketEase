import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../Components/TicketContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [tickets, setTickets] = useState([
    { title: "Bug in login form", status: "open" },
    { title: "UI misalignment", status: "in_progress" },
    { title: "Payment issue fixed", status: "closed" },
  ]);

  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "open").length;
  const resolved = tickets.filter((t) => t.status === "closed").length;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  return (
    <section className="max-w-[1440px] mx-auto px-6 py-10 min-h-screen bg-gray-50">
      <h2 className="text-lg font-medium text-gray-600 mb-2">
        Welcome back {user?.name || user?.email}
      </h2>

      <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-white shadow-md rounded-xl py-6 text-center">
          <h3 className="text-gray-500 text-lg">Total Tickets</h3>
          <p className="text-3xl font-bold text-gray-800">{total}</p>
        </div>

        <div className="bg-white shadow-md rounded-xl py-6 text-center">
          <h3 className="text-gray-500 text-lg">Open Tickets</h3>
          <p className="text-3xl font-bold text-green-600">{open}</p>
        </div>

        <div className="bg-white shadow-md rounded-xl py-6 text-center">
          <h3 className="text-gray-500 text-lg">Resolved Tickets</h3>
          <p className="text-3xl font-bold text-gray-600">{resolved}</p>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={() => navigate("/ticketmanagement")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Go to Ticket Management
        </button>
      </div>

      <div className="text-center mt-10">
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </section>
  );
}
