import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// This component handles user authentication status on page refresh
function RefresHandler({ setIsAuthenticated }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if the token is in localStorage
    const token = localStorage.getItem("token");

    if (token) {
      setIsAuthenticated(true);

      // If the user is trying to access login/signup, redirect to /home
      if (
        location.pathname === "/" ||
        location.pathname === "/Login" ||
        location.pathname === "/signup"
      ) {
        navigate("/home", { replace: true });
      }
    }
  }, [location, setIsAuthenticated, navigate]);

  return null; // This component doesn't render anything
}

export default RefresHandler;
