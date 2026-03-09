import { useState, useEffect } from "react";
import { createTask, updateTask, getTask } from "../api/taskApi";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";

export default function CreateOrEditTask() {
  const [form, setForm] = useState({ title: "", description: "", completed: false });
  const { id } = useParams(); 
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getTask(id).then(({ data }) => {
        setForm({ title: data.title, description: data.description, completed: data.completed });
      });
    }
  }, [id]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await updateTask(id, form);
      } else {
        await createTask(form);
      }
      navigate("/tasks"); 
    } catch {
      window.alert("Save failed");
    }
  };

  return (
    <div className="app-shell">
      <motion.div
        className="glass-card"
        style={{ maxWidth: 620, margin: "0 auto", padding: 18 }}
        initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="page-header">
          <div>
            <h2 className="m-0" style={{ fontWeight: 900, letterSpacing: 0.2 }}>
              {id ? "Edit Task" : "Create Task"}
            </h2>
            <div style={{ color: "rgba(15, 23, 42, 0.65)", marginTop: 2 }}>
              {id ? "Update your task details." : "Add a new task to your list."}
            </div>
          </div>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate("/tasks")}
          >
            Back
          </motion.button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <input
              type="text"
              className="form-control"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              required
            />
          </div>

          {id && (
            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="completed"
                checked={form.completed}
                onChange={(e) => setForm((f) => ({ ...f, completed: e.target.checked }))}
              />
              <label className="form-check-label" htmlFor="completed">
                Completed
              </label>
            </div>
          )}

          <div className="d-flex gap-2">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="btn btn-primary"
            >
              {id ? "Update" : "Create"}
            </motion.button>
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/tasks")}
            >
              Cancel
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
