import React, { useState } from "react";
import Login from "./pages/Login";
// import Signup from "./pages/Signup";
import Home from "./pages/Home";
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import RefresHandler from "./pages/RefresHandler";

const PrivateRoute = ({ element, isAuthenticated }) => {
  return isAuthenticated ? element : <Navigate to="/Login" />;
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div>
      <RefresHandler setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        {/* Navigate to the login page if not authenticated */}
        <Route path="/" element={<Navigate to="/Login" replace={true} />} />
        <Route path="/Login" element={<Login />} />
        {/* <Route path="/signup" element={<Signup />} /> */}
        <Route
          path="/home"
          element={
            <PrivateRoute
              isAuthenticated={isAuthenticated}
              element={<Home />}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
