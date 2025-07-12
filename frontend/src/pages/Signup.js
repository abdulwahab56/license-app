import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../utlits";
import { ToastContainer } from "react-toastify";

function Signup() {
  const [signupInfo, setSignupInfo] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handelChange = (e) => {
    const { name, value } = e.target;
    console.log(name);
    const copySignupInfo = { ...signupInfo };
    copySignupInfo[name] = value;
    setSignupInfo(copySignupInfo);
  };
  console.log("loginInfo", signupInfo);

  const handelSubmit = async (e) => {
    e.preventDefault();
    const { username, password, email } = signupInfo;
    if (!username || !password || !email) {
      return handleError("All Field are require");
    }
    console.log("signup url:", signupInfo);
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupInfo),
      });
      const result = await response.json();
      const { message, error } = result;
      if (result) {
        handleSuccess(message);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else if (error) {
        handleError("All Field are require");
      }
      console.log("signup url result:", result);
    } catch (error) {
      console.log("error", error);
      handleError(error);
    }
  };

  return (
    <div className="container mx-auto flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl mb-5">SignUp</h1>
      <form
        onSubmit={handelSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-96 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl"
      >
        <label htmlFor="username" className="text-lg mb-2">
          Name
        </label>
        <input
          type="text"
          name="username"
          onChange={handelChange}
          autoFocus
          value={signupInfo.username}
          // required
          placeholder="Enter your username..."
          className="w-full p-2 mb-4 text-lg border-b-2 border-gray-300 focus:outline-none focus:border-indigo-500"
        />
        <label htmlFor="email" className="text-lg mb-2">
          Email
        </label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email..."
          onChange={handelChange}
          value={signupInfo.email}
          // required
          className="w-full p-2 mb-4 text-lg border-b-2 border-gray-300 focus:outline-none focus:border-indigo-500"
        />
        <label htmlFor="password" className="text-lg mb-2">
          Password
        </label>
        <input
          type="password"
          name="password"
          // required
          onChange={handelChange}
          value={signupInfo.password}
          placeholder="Enter your password..."
          className="w-full p-2 mb-4 text-lg border-b-2 border-gray-300 focus:outline-none focus:border-indigo-500"
        />
        <button className="w-full p-3 mt-4 text-lg bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
          Sign Up
        </button>
        <span className="mt-4 text-center block">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </span>
      </form>
      <ToastContainer />
    </div>
  );
}

export default Signup;
