import API from "./axios";

export const createTask = (data) => API.post("/tasks", data);
export const getTasks   = () => API.get("/tasks");
export const getTask    = (id) => API.get(`/tasks/${id}`);
export const updateTask = (id, data) => API.patch(`/tasks/${id}`, data);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
