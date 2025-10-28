import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../Components/TicketContext';
import Toast from '../Components/Toast';

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth(); 
  const [formdata, setFormdata] = useState({ name: "", password: "", email: "" });
  const [error, setError] = useState({});
  const [showpassword, setShowpassword] = useState(false);
  const [toast, setToast] = useState(null);

  // ✅ Toggle password visibility
  const handleTogglepassword = () => {
    setShowpassword(!showpassword);
  };

  // ✅ Input change
  const handleChange = (e) => {
    setFormdata({ ...formdata, [e.target.name]: e.target.value });
  };

  //  Form validation
  const validateForm = () => {
    let newError = {};

    if (!formdata.email.trim()) {
      newError.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formdata.email)) {
      newError.email = "Invalid email format";
    }

    if (!formdata.name.trim()) {
      newError.name = "Name is required";
    } else if (formdata.name.length > 30) {
      newError.name = "Name can only be 30 characters";
    }

    if (!formdata.password.trim()) {
      newError.password = "Password is required";
    } else if (formdata.password.length < 6) {
      newError.password = "Password must be at least 6 characters";
    } else if (formdata.password.length > 10) {
      newError.password = "Password cannot exceed 10 characters";
    }

    setError(newError);
    return Object.keys(newError).length === 0;
  };

  //  Signup handler
  const handleSignup = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setToast({ message: "Please fix the errors above.", type: "error" });
      return;
    }

    // Call signup from context
    const result = signup(formdata);

    if (!result.success) {
      setToast({ message: result.message, type: "error" });
      return;
    }

    setToast({ message: "Signup successful!", type: "success" });
    setFormdata({ name: "", email: "", password: "" });
    setError({});
    navigate("/login");
  };

  return (
    <div className="h-contain text-center font-bold">
      <h3 className="text-3xl pt-10">Get Started with us on TicketEase</h3>

      <div className="h-screen">
        <form
          onSubmit={handleSignup}
          className="mt-8 max-w-md mx-auto shadow-2xl p-5 flex text-start bg-white w-fit px-20 py-10 flex-col gap-4"
        >
          <label htmlFor="name" className="font-bold">Full Name:</label>
          <input
            type="text"
            value={formdata.name}
            onChange={handleChange}
            name="name"
            className={`w-[280px] h-[40px] rounded-md border-2 px-2 font-normal ${
              error.name ? "border-red-700" : "border-gray-300"
            }`}
            required
          />
          <p className="text-sm text-red-700">{error.name}</p>

          <label htmlFor="email" className="font-bold">Email:</label>
          <input
            type="email"
            value={formdata.email}
            onChange={handleChange}
            name="email"
            className={`w-[280px] h-[40px] rounded-md border-2 px-2 font-normal ${
              error.email ? "border-red-700" : "border-gray-300"
            }`}
            required
          />
          <p className="text-sm text-red-700">{error.email}</p>

          <label htmlFor="password" className="font-bold">Password:</label>
          <div className="relative">
            <input
              type={showpassword ? "text" : "password"}
              value={formdata.password}
              onChange={handleChange}
              name="password"
              className={`w-[280px] h-[40px] relative rounded-md border-2 px-2 font-normal ${
                error.password ? "border-red-700" : "border-gray-300"
              }`}
              required
            />
            <h3
              onClick={handleTogglepassword}
              className="absolute top-2 right-3 cursor-pointer text-black"
            >
              {showpassword ? (
                <ion-icon name="eye-outline"></ion-icon>
              ) : (
                <ion-icon name="eye-off-outline"></ion-icon>
              )}
            </h3>
          </div>
          <p className="text-sm text-red-700">{error.password}</p>

          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-green-700 text-white font-bold mt-5 w-[200px] py-3 hover:bg-green-800"
            >
              Sign up
            </button>
          </div>
        </form>

        <Link to="/login" className="pt-5 pl-[190px] text-sm">
          Already have an account?{" "}
          <span className="underline text-green-700">Sign in here</span>
        </Link>
      </div>

      {/* ✅ Toast overlay */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Signup;
