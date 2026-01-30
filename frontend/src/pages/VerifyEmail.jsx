import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function VerifyEmail() {
  const { token } = useParams();
  const [message, setMessage] = useState("Verifying...");

  useEffect(() => {
    axios.get(`http://localhost:3000/api/auth/verify/${token}`)
      .then(() => setMessage("Email verified. You can login now."))
      .catch(() => setMessage("Invalid or expired token"));
  }, []);

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 text-white">
      <h2>{message}</h2>
    </div>
  );
}
