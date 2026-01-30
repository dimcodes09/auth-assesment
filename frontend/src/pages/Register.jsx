import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/api/auth/register", {
        name,
        email,
        password
      });

      alert("Registered. Check your Mail for verification link.");
      navigate("/");

    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <form onSubmit={handleRegister} className="bg-gray-800 p-8 rounded w-96">
        <h2 className="text-xl mb-4">Register</h2>

        <input
          placeholder="Name"
          className="w-full p-2 mb-3 bg-gray-700 rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          className="w-full p-2 mb-3 bg-gray-700 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-4 bg-gray-700 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-green-600 p-2 rounded hover:bg-green-700">
          Register
        </button>

        <p className="text-sm mt-3 text-gray-400 text-center">
          Already registered?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-green-400 cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
