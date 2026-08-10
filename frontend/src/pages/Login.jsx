import { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/users/login", form, { withCredentials: true });
      login(res.data.data.user);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-slate-100">
      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className="p-6 bg-white border border-slate-200 shadow-sm rounded-xl w-80"
      >
        {/* Hidden dummy fields to stop browser autofill */}
        <input type="text" autoComplete="username" className="hidden" />
        <input type="password" autoComplete="new-password" className="hidden" />

        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <input
          name="identifier"
          placeholder="Email or Username"
          value={form.identifier}
          onChange={handleChange}
          autoComplete="off"
          className="border border-slate-300 px-3 py-2 mb-3 w-full rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          autoComplete="new-password"
          className="border border-slate-300 px-3 py-2 mb-3 w-full rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />

        <button
          type="submit"
          className="bg-indigo-600 text-white p-2 w-full rounded-lg hover:bg-indigo-700 transition"
        >
          Login
        </button>

        <p className="mt-4 text-center text-sm">
          No account?{" "}
          <Link to="/register" className="text-indigo-600 underline">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}