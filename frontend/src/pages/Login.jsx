import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const inputClass =
  "w-full px-4 py-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-500";

const Login = ({ onClose }) => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (onClose) onClose();
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setServerError(err.message || "Could not connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full bg-gray-950 border border-gray-800 rounded-2xl p-8 shadow-2xl space-y-4"
    >
      <div>
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <p className="text-gray-400 text-sm">Login to continue learning</p>
      </div>

      {serverError && (
        <div className="px-4 py-2 rounded-lg bg-red-900/40 text-red-300 text-sm">
          {serverError}
        </div>
      )}

      <div>
        <label className="block text-sm text-gray-300 mb-1">Email</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} className={inputClass} />
        {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm text-gray-300 mb-1">Password</label>
        <input name="password" type="password" value={form.password} onChange={handleChange} className={inputClass} />
        {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold transition-all disabled:opacity-60"
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="text-center text-sm text-gray-400">
        New student?{" "}
        <Link to="/register" onClick={onClose} className="text-green-400 hover:underline">
          Create an account
        </Link>
      </p>
    </form>
  );
};

export default Login;