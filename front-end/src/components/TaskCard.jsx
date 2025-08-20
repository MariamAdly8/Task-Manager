export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{task.title}</h5>
        <h6 className="card-subtitle mb-2 text-body-secondary">{task.description}</h6>


        <p className="mt-2">
          Status:{" "}
          {task.completed ? (
            <span className="text-success">Completed ✅</span>
          ) : (
            <span className="text-danger">Not Completed ❌</span>
          )}
        </p>
        <button className="btn btn-warning" onClick={onEdit} style={{marginRight: "10px"}}>Edit</button>
        <button className="btn btn-danger" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
}
