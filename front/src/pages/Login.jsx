import { useState } from "react";
import { loginAdmin } from "../api/axios"; // Hamara axios service

const Login = () => {
  // 1. Form inputs ke liye state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 2. State se email aur password bhej rahe hain
      const res = await loginAdmin({ email, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/admin"; 
    } catch (err) {
      alert("Galti ho gayi bhai! Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md w-full bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black tracking-tighter text-gray-900">
            ADMIN <span className="text-blue-600">ACCESS</span>
          </h1>
          <p className="text-gray-400 font-medium mt-2">Enter your credentials to manage projects</p>
        </div>

        {/* 3. Asli Form Yahan Hai */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-4">
              Email Address
            </label>
            <input
              type="email"
              placeholder="admin@interior.com"
              className="w-full p-5 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-600 transition-all outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // State update
              required
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-4">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-5 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-600 transition-all outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // State update
              required
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 text-white p-5 rounded-2xl font-bold text-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95 disabled:bg-gray-400"
          >
            {loading ? "Authenticating..." : "Login to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;