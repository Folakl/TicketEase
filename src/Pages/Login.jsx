import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Components/TicketContext"; 

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

  
    const result = login(email, password);

    if (result.success) {
      setError("");
      navigate("/tickets"); 
    } else {
      setError(result.message); 
    }
  };

  return (
    <div className="h-contain text-center font-bold pt-10">
      <h3 className="text-3xl">Welcome back to TicketEase</h3>

      <div className="h-screen">
        <form
          onSubmit={handleSubmit}
          className="mt-8 max-w-md mx-auto shadow-2xl p-5 flex text-start bg-white w-fit px-20 py-10 flex-col gap-4"
        >
          <label htmlFor="email" className="font-bold">
            Email:
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-[250px] h-[40px] rounded-md border-2 px-2 font-normal"
            required
          />

          <label htmlFor="password" className="font-bold">
            Password:
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="relative w-[250px] h-[40px] rounded-md border-2 px-2"
              required
            />
            <h3
              onClick={handleTogglePassword}
              className="absolute top-2 right-3 cursor-pointer text-black"
            >
              {showPassword ? (
                <ion-icon name="eye-outline"></ion-icon>
              ) : (
                <ion-icon name="eye-off-outline"></ion-icon>
              )}
            </h3>
          </div>

          {error && (
            <p className="text-red-500 text-sm font-normal">{error}</p>
          )}

          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-green-700 text-white font-bold mt-5 w-[200px] py-3 hover:bg-green-600"
            >
              Login
            </button>
          </div>

          <Link
            to="/signup"
            className="text-sm font-normal text-end mt-3 text-gray-700"
          >
            No account yet?{" "}
            <span className="underline cursor-pointer text-green-700">
              Sign up here
            </span>
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Login;
