import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../api/taskApi";
import TaskCard from "../components/TaskCard";
import LogoutButton from "../components/LogoutButton";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const { data } = await getTasks();
      setTasks(data.tasks || data);
    } catch {
      window.alert("Failed to load tasks");
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((old) => old.filter((t) => t._id !== id));
    } catch {
      window.alert("Delete failed");
    }
  };

  return (
    <div className="app-shell">
      <motion.div
        className="glass-card"
        style={{ maxWidth: 980, margin: "0 auto", padding: 18 }}
        initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="page-header">
          <div>
            <h2 className="m-0" style={{ fontWeight: 900, letterSpacing: 0.2 }}>
              Tasks
            </h2>
            <div style={{ color: "rgba(15, 23, 42, 0.65)", marginTop: 2 }}>
              {tasks.length} total
            </div>
          </div>
          <div className="d-flex gap-2 align-items-center">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="btn btn-success"
              onClick={() => navigate("/create")}
            >
              + Add Task
            </motion.button>
            <LogoutButton />
          </div>
        </div>

        <div className="task-grid">
          {tasks.map((t) => (
            <TaskCard
              key={t._id}
              task={t}
              onEdit={() => navigate(`/edit/${t._id}`)}
              onDelete={onDelete}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
