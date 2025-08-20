import { createContext, useReducer, useContext, useEffect } from "react";
import { getUserProfile } from "../api/userApi";
import { useNavigate } from "react-router-dom";
const AuthContext = createContext();

const initialState = {
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN_START":
      return { ...state, loading: true, error: null };
    case "LOGIN_SUCCESS":
      return { ...state, loading: false, user: action.payload.user, token: action.payload.token };
    case "LOGIN_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "LOGOUT":
      return { ...state, user: null, token: null };
    case "SET_USER":
      return { ...state, user: action.payload };
    default:
      return state;
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const navigate = useNavigate();
  // fetch user profile if token exists
  useEffect(() => {
    async function fetchProfile() {
      if (!state.token) return;
      try {
        const { data } = await getUserProfile();
        dispatch({ type: "SET_USER", payload: data.user || data });
      } catch {
        dispatch({ type: "LOGOUT" });
        navigate("/login", { replace: true });
      }
    }
    fetchProfile();
  }, [state.token]);

  // save token
  useEffect(() => {
    if (state.token) localStorage.setItem("token", state.token);
    else localStorage.removeItem("token");
  }, [state.token]);

  const value = { ...state, dispatch };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
