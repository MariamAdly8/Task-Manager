import { useState } from "react";
import { registerUser } from "../api/userApi";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const nav = useNavigate();
  const { dispatch } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await registerUser(form);
      dispatch({ type: "LOGIN_SUCCESS", payload: { user: data.user, token: data.token } });
      nav("/tasks");
    } catch (err) {
      window.alert(err?.response?.data?.message || "Register failed");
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
          <h2 className="auth-title">Create account</h2>
          <p className="auth-subtitle">It only takes a minute.</p>
        </div>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label htmlFor="signupName" className="form-label">
              Name
            </label>
            <input
              type="text"
              className="form-control"
              id="signupName"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="signupEmail" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="signupEmail"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="signupPassword" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="signupPassword"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              required
            />
          </div>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            className="btn btn-primary"
          >
            Signup
          </motion.button>
        </form>

        <p className="mt-3 mb-0">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
