import React, { useState } from "react";
import { useAuth } from "../Components/TicketContext";
import { Link } from "react-router-dom";

const Tickets = () => {
  const { tickets, addTicket } = useAuth();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert("Please enter a ticket title.");
      return;
    }

    const newTicket = {
      id: Date.now(), 
      title: formData.title,
      description: formData.description,
      status: "open",
      createdAt: new Date().toISOString(),
    };

    addTicket(newTicket);
    setFormData({ title: "", description: "" });
    alert("Ticket created successfully!");
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">My Tickets</h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 bg-gray-50 p-4 rounded-lg shadow-sm"
      >
        <h3 className="text-lg font-semibold mb-3">Create New Ticket</h3>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Ticket title"
          className="border p-2 rounded w-full mb-3"
          required
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the issue..."
          className="border p-2 rounded w-full mb-3"
          rows="3"
        />

        <button
          type="submit"
          className="bg-green-700 text-white px-6 py-2 rounded hover:bg-green-800"
        >
          Create Ticket
        </button>
      </form>

    
      {tickets.length === 0 ? (
        <p>No tickets yet.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2">Title</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="border-t">
                <td className="p-2">{ticket.title}</td>
                <td className="p-2 capitalize">{ticket.status}</td>
                <td className="p-2">
                  <Link
                    to={`/tickets/${ticket.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Tickets;
