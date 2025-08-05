import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignupPage() {
  const [inSignUp, setInSignUp] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInSignUp({ ...inSignUp, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = {};
    const { username, email, password, confirmPassword } = inSignUp;

    if (!username.trim()) {
      validationError.username = "Please enter your username";
    }
    if (!email.trim()) {
      validationError.email = "Please enter your email";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      validationError.email = "Email is not valid";
    }
    if (!password.trim()) {
      validationError.password = "Please enter your password";
    } else if (password.length < 9) {
      validationError.password = "Password should be at least 9 characters";
    }
    if (password !== confirmPassword) {
      validationError.confirmPassword = "Passwords do not match";
    }

    setError(validationError);

    if (Object.keys(validationError).length === 0) {
      axios
        .post("http://localhost:3001/users", inSignUp)
        .then(() => {
          alert("Sign up successful!");
          navigate("/loginpage");
        })
        .catch((error) => console.log("error", error));
    }
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen px-4"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="p-8 w-full bg-[#1f1f8f1b] max-w-md text-white">
        <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <InputField
            name="username"
            placeholder="Username"
            value={inSignUp.username}
            onChange={handleChange}
            error={error.username}
          />
          <InputField
            name="email"
            type="email"
            placeholder="Email"
            value={inSignUp.email}
            onChange={handleChange}
            error={error.email}
          />
          <InputField
            name="password"
            type="password"
            placeholder="Password"
            value={inSignUp.password}
            onChange={handleChange}
            error={error.password}
          />
          <InputField
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={inSignUp.confirmPassword}
            onChange={handleChange}
            error={error.confirmPassword}
          />

          <div className="text-sm text-white text-center">
            Already have an account?{" "}
            <a href="/loginpage" className="underline hover:text-blue-200">
              Log In
            </a>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

function InputField({ name, type = "text", placeholder, onChange, value, error }) {
  return (
    <div>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-2 rounded-lg bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
      />
      {error && <p className="text-sm text-red-400 mt-1">{error}</p>}
    </div>
  );
}

export default SignupPage;
