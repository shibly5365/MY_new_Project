import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [error, setError] = useState({});
  const [inLoginForm, setInLoginForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInLoginForm({
      ...inLoginForm,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationError = {};
    const { username, email, password } = inLoginForm;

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

    setError(validationError);

    if (Object.keys(validationError).length === 0) {
      try {
        const res= axios.get(`http://localhost:3001/users?email=${email}`);

        if(res.data.length===0){
          setError("User not found. Please sign up first.")
        }
        const user=res.data[0]

        if(user.password ===password){
          alert("Login Successfully");
          localStorage.setItem("user",JSON.stringify(user))
          navigate("/");
        }
        else{
          setError({password : "Incorrect password"})
        }

      }
      catch(erro){
        console.log("Login Error");
         alert("Something went wrong. Try again later.");
        
      }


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
      <div className=" bg-transparent backdrop-blur-md text-white border border-white/20 shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">
          Login to Your Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <InputField
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-white"
            />
            {error.username && (
              <p className="text-sm text-red-400 mt-1">{error.username}</p>
            )}
          </div>

          <div>
            <InputField
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-white"
            />
            {error.email && (
              <p className="text-sm text-red-400 mt-1">{error.email}</p>
            )}
          </div>

          <div>
            <InputField
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-white"
            />
            {error.password && (
              <p className="text-sm text-red-400 mt-1">{error.password}</p>
            )}
          </div>

          <div className="text-sm text-white/80 text-center">
            Don't have an account?{" "}
            <a href="/signup" className="underline hover:text-white">
              Sign Up
            </a>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-white text-blue-900 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
function InputField({
  name,
  type = "text",
  placeholder,
  onChange,
  value,
  error,
}) {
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

export default LoginPage;
