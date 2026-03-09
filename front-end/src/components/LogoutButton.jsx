import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function LogoutButton() {
  const { dispatch } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login", { replace: true });
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      className="btn btn-outline-danger"
      onClick={onLogout}
    >
      Logout
    </motion.button>
  );
}


