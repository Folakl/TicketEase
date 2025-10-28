export default function TicketCard({ title, description, status }) {
  const color =
    status === "open"
      ? "bg-green-100 text-green-700"
      : status === "pending"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <div className="border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="text-gray-600 mt-2">{description}</p>
      <span className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${color}`}>
        {status.toUpperCase()}
      </span>
    </div>
  );
}
