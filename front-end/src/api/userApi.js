import API from "./axios";

export const registerUser = (data) => API.post("/users/signup", data);
export const loginUser    = (data) => API.post("/users/login", data);
export const updateUser     = (data) => API.patch("/users/update", data);
export const deleteUser    = () => API.delete("/users/delete"); 
export const getUserProfile   = () => API.get("/users/profile");