import { API } from "../_api";

export const getAuthors = async () => {
  const { data } = await API.get("/authors")
  return data.data
};

export const showAuthor = async (id) => {
  const { data } = await API.get(`/authors/${id}`)
  return data.data
};

export const createAuthor = async (body) => {
  const { data } = await API.post("/authors", body)
  return data.data
};

export const updateAuthor = async (id, body) => {
  const payload = new FormData()
  for (const key in body) {
    payload.append(key, body[key])
  }
  const { data } = await API.post(`/authors/${id}`, payload)
  return data.data
};

export const deleteAuthor = async (id) => {
  await API.delete(`/authors/${id}`)
};