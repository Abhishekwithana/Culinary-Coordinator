import API from "./base";

export const getItems = (page = 0, size = 10, search = "") => {
  let url = `/items?page=${page}&size=${size}`;

  if (search) {
    url += `&itemname=${encodeURIComponent(search)}`;
  }

  return API.get(url);
};