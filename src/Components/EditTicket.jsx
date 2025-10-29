import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "./TicketContext";

const EditTicket = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, updateTicket } = useAuth();

  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    const foundTicket = tickets.find((t) => t.id === parseInt(id));
    if (foundTicket) {
      setTicket(foundTicket);
    }
  }, [id, tickets]);

  if (!ticket) {
    return <p className="p-8 text-center">Ticket not found.</p>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicket((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateTicket(ticket);
    alert("Ticket updated successfully!");
    navigate("/tickets");
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Edit Ticket</h2>

      <label className="block mb-2 font-semibold">Title:</label>
      <input
        type="text"
        name="title"
        value={ticket.title}
        onChange={handleChange}
        className="border rounded p-2 w-full mb-4"
      />

      <label className="block mb-2 font-semibold">Description:</label>
      <textarea
        name="description"
        value={ticket.description || ""}
        onChange={handleChange}
        className="border rounded p-2 w-full mb-4"
      ></textarea>

      <label className="block mb-2 font-semibold">Status:</label>
      <select
        name="status"
        value={ticket.status}
        onChange={handleChange}
        className="border rounded p-2 w-full mb-6"
      >
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>

      <button
        onClick={handleSave}
        className="bg-green-700 text-white px-6 py-2 rounded"
      >
        Save Changes
      </button>
    </div>
  );
};

export default EditTicket;
