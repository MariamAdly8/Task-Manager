import { useState, useEffect } from "react";
import { createTask, updateTask, getTask } from "../api/taskApi";
import { useNavigate, useParams } from "react-router-dom";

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
    <div style={{ maxWidth: 500, margin: "20px auto" }}>
      <h2>{id ? "Edit Task" : "Create Task"}</h2>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <input
            type="text"
            className="form-control"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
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

        <button type="submit" className="btn btn-primary">
          {id ? "Update" : "Create"}
        </button>
        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate("/tasks")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}
