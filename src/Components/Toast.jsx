import React, { useEffect } from "react";

const Toast = ({ message, type = "info", onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColors = {
    success: "bg-green-600",
    error: "bg-red-600",
    warning: "bg-yellow-500",
    info: "bg-blue-600",
  };

  return (
    <div
      className={`fixed top-6 left-[500px]  z-50 px-4 py-3 rounded-md shadow-lg text-white text-sm font-medium ${bgColors[type]}`}
    >
      {message}
    </div>
  );
};

export default Toast;
