import { useNavigate } from "react-router-dom";

export default function Logout({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear JWT tokens
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    // Redirect to login page
    setIsLoggedIn(false);
    navigate("/login");
  };

  return <button onClick={handleLogout}>Logout</button>;
}
