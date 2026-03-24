import API from "./base";

export const login = (data) => API.post("/auth/login", data);
export const register = (data) => API.post("/users/register", data);