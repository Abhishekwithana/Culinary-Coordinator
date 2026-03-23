import axios from "./axios";


export const getItems = (page = 0, size = 10) =>
  axios.get(`/items?page=${page}&size=${size}`);

export const searchItems = (key, value, page = 0, size = 10) =>
  axios.get(`/items?${key}=${value}&page=${page}&size=${size}`);