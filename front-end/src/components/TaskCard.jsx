import { motion } from "framer-motion";

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <motion.div
      className="card task-card"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div style={{ minWidth: 0 }}>
            <h5 className="card-title mb-1 text-truncate">{task.title}</h5>
            <div className="text-body-secondary" style={{ lineHeight: 1.35 }}>
              {task.description}
            </div>
          </div>
          <span
            className={`badge ${task.completed ? "text-bg-success" : "text-bg-danger"}`}
            style={{ borderRadius: 999 }}
          >
            {task.completed ? "Done" : "Pending"}
          </span>
        </div>

        <div className="d-flex gap-2 mt-3">
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            className="btn btn-warning"
            onClick={onEdit}
          >
            Edit
          </motion.button>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            className="btn btn-danger"
            onClick={() => onDelete(task._id)}
          >
            Delete
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
