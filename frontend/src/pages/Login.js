import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { handleError, handleSuccess } from "../utlits";

function Login() {
  const navigate = useNavigate();
  const [loginInfo, setLoginInfo] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handelChange = (e) => {
    const { name, value } = e.target;
    if (error) setError("");
    setLoginInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handelSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = loginInfo;

    if (!username || !password) {
      setError("Both username and password are required.");
      return handleError("All Field are require");
    }

    try {
      const url = "/api/login";
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginInfo),
      });
      const result = await response.json();
      console.log("result", result);
      const { message, success, jwtToken } = result;
      if (success) {
        handleSuccess(message);
        localStorage.setItem("token", jwtToken);
        setTimeout(() => {
          navigate("/home");
        }, 1000);
      } else if (!success) {
        handleError(message);
      }
    } catch (error) {
      handleError(error);
      console.error("Error:", error);
    }
  };

  return (
    <div className="App bg-gray-100">
      <div className="container mx-auto flex flex-col items-center justify-center min-h-screen p-4">
        <form
          onSubmit={handelSubmit}
          className="bg-white p-8 rounded-lg shadow-lg w-96 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl"
        >
          <h1 className="text-3xl mb-5 text-center">Login</h1>
          {error && <p className="text-red-600 mb-4">{error}</p>}
          <label htmlFor="username" className="text-lg mb-2">
            Name
          </label>
          <input
            type="text"
            name="username" // Correct name attribute
            autoFocus
            onChange={handelChange}
            value={loginInfo.username} // Bind the value
            placeholder="Enter your username..."
            className="w-full p-2 mb-4 text-lg border-b-2 border-gray-300 focus:outline-none focus:border-indigo-500"
          />
          <label htmlFor="password" className="text-lg mb-2">
            Password
          </label>
          <input
            type="password"
            name="password" // Correct name attribute
            onChange={handelChange}
            value={loginInfo.password} // Bind the value
            placeholder="Enter your password..."
            className="w-full p-2 mb-4 text-lg border-b-2 border-gray-300 focus:outline-none focus:border-indigo-500"
          />
          <button className="w-full p-3 mt-4 text-lg bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
            Login
          </button>
          {/* <span className="mt-4 text-center block">
            Already have an account?{" "}
            <Link to="/signup" className="text-indigo-600 hover:underline">
              Signup
            </Link>
          </span> */}
        </form>
        <ToastContainer />
      </div>
    </div>
  );
}

export default Login;
