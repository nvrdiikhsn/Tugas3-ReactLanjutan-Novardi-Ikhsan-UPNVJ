import { API } from "../_api";

export const getGenres = async () => {
  const { data } = await API.get("/genres")
  return data.data;
};

export const showGenre = async (id) => {
  const { data } = await API.get(`/genres/${id}`)
  return data.data
};

export const createGenre = async (body) => {
  const { data } = await API.post("/genres", body)
  return data.data
};

export const updateGenre = async (id, body) => {
  const payload = new FormData()
  for (const key in body) {
    payload.append(key, body[key])
  }
  const { data } = await API.post(`/genres/${id}`, payload)
  return data.data
};

export const deleteGenre = async (id) => {
  await API.delete(`/genres/${id}`)
};