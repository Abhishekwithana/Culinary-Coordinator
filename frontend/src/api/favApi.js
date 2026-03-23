import axios from "./axios";

export const addFavorite = (item) =>
  axios.post("/items/favourite", item);

export const getFavorites = () =>
  axios.get("/items/favourite");

export const deleteFavorite = (id) =>
  axios.delete(`/items/favourite/${id}`);