import { useState } from "react";
import { loginUser } from "../api/userApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { dispatch, loading } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch({ type: "LOGIN_START" });
      const { data } = await loginUser(form);
      dispatch({ type: "LOGIN_SUCCESS", payload: { user: data.user, token: data.token } });
      nav("/tasks");
    } catch (err) {
      dispatch({ type: "LOGIN_ERROR", payload: err?.response?.data?.message || "Login failed" });
      window.alert(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="app-shell">
      <motion.div
        className="glass-card auth-wrap"
        initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="mb-3">
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-subtitle">Login to manage your tasks.</p>
        </div>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label htmlFor="loginEmail" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="loginEmail"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="loginPassword" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="loginPassword"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              required
            />
          </div>
          <div className="d-flex align-items-center gap-2">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </motion.button>
          </div>
          <p className="mt-3 mb-0">
            Don't have an account? <Link to="/signup">Signup</Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
