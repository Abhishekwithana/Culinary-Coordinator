import axios from "axios";

const FAV_API = axios.create({
  baseURL: "http://localhost:8084",
});


export const getFavorites = () =>
  FAV_API.get("/favourites");


export const removeFavorite = (id) =>
  FAV_API.delete(`/favourites/${id}`);

import API from "./base";

export const addFavorite = (item) =>
  API.post("/items/favourite", item);