import { useState } from "react";
import { registerUser } from "../api/userApi";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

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
    <div style={{ maxWidth: 420, margin: "40px auto" }}>
      <h2>Signup</h2>
      <form onSubmit={onSubmit} style={{ maxWidth: 420, margin: "40px auto" }} >
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">Name</label>
          <input type="text" className="form-control" id="exampleInputName1" aria-describedby="nameHelp" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
          <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
          <input type="password" className="form-control" id="exampleInputPassword1" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
        </div>
        <button type="submit" className="btn btn-primary">Signup</button>
      </form>
      <p>Already have an account? <Link to="/">Login</Link></p>
    </div>
  );
}
