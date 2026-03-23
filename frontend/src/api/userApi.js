import axios from "./axios";

export const getProfile = () => axios.get("/user/profile");
export const updateProfile = (data) =>
  axios.put("/user/profile", data);