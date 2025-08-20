import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const { dispatch } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login", { replace: true });
  };

  return (
    <button className="btn btn-outline-danger" onClick={onLogout}>
      Logout
    </button>
  );
}


