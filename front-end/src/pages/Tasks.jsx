import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../api/taskApi";
import TaskCard from "../components/TaskCard";
import LogoutButton from "../components/LogoutButton";
import { useNavigate } from "react-router-dom";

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
    <div style={{ maxWidth: 700, margin: "20px auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Tasks</h2>
        <LogoutButton />
      </div>
      <button
        className="btn btn-success mb-3"
        onClick={() => navigate("/create")}
      >
        + Add Task
      </button>

      {tasks.map((t) => (
        <TaskCard
          key={t._id}
          task={t}
          onEdit={() => navigate(`/edit/${t._id}`)}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
