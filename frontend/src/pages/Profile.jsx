import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    axios.get("http://localhost:3000/api/auth/profile", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => setUser(res.data))
      .catch(() => navigate("/"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!user) return <p className="text-white text-center mt-20">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex justify-center items-center text-white px-4">
      <div className="bg-gray-900/80 backdrop-blur-md border border-gray-700 p-8 rounded-xl w-full max-w-sm shadow-xl">

        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center text-2xl font-bold mb-3">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-xl font-semibold">{user.name}</h2>
          <p className="text-gray-400 text-sm">{user.email}</p>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-gray-300">
            <span>Status</span>
            <span className="text-green-400">Active</span>
          </div>
          <div className="flex justify-between text-gray-300">
            <span>Role</span>
            <span>User</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-red-600 hover:bg-red-700 transition p-2 rounded-lg font-medium"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
