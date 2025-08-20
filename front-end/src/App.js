import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";  
import Tasks from "./pages/Tasks";
import ProtectedRoute from "./routes/ProtectedRoute";
import CreateTask from "./pages/CreateTask";

export default function App() {   
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <Tasks />
            </ProtectedRoute>
          }
        />
          <Route path="/create" element={<CreateTask />} />
          <Route path="/edit/:id" element={<CreateTask />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}
