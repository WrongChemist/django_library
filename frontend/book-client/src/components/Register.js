import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("users/register/", { username, password });
      alert("User " + username + " registered successfully!");
      navigate("/login");
    } catch (err) {
        if (err.response && err.response.data) {
            const messages = Object.entries(err.response.data)
            .map(([field, errors]) => `${field}: ${errors.join(", ")}`)
            .join("\n");

            alert(messages);
            console.error(err);
            console.error(messages);
        } else {
        alert("Registration failed, please try again");
        }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
      <button type="submit">Register</button>
    </form>
  );
}
