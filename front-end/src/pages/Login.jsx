import { useState } from "react";
import { loginUser } from "../api/userApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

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

    <form onSubmit={onSubmit} style={{ maxWidth: 420, margin: "40px auto" }} >
      <h2>Login</h2>
      <br/>
      <div className="mb-3">
        <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
      </div>
      <div className="mb-3">
        <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
        <input type="password" className="form-control" id="exampleInputPassword1" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
      </div>
      <button type="submit" className="btn btn-primary">  Login</button>
      <p>Don't have an account? <Link to="/signup">Signup</Link></p>
    </form>
  );
}
