import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginAdminVolunteer() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const admin = {
    email: "admin@donation.com",
    password: "admin123"
  };

  const volunteers = [
    { email: "vol1@donation.com", password: "1111" },
    { email: "vol2@donation.com", password: "2222" },
    { email: "vol3@donation.com", password: "3333" },
    { email: "vol4@donation.com", password: "4444" },
    { email: "vol5@donation.com", password: "5555" },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    // Admin login
    if (email === admin.email && password === admin.password) {
      navigate("/admin-dashboard");
      return;
    }

    // Volunteer login
    const match = volunteers.find(v => v.email === email && v.password === password);

    if (match) {
      navigate("/volunteer-dashboard");
      return;
    }

    setError("Invalid admin/volunteer credentials.");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">
          Admin / Volunteer Login
        </h2>

        {error && (
          <p className="bg-red-100 text-red-600 text-sm p-2 rounded mb-3 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
