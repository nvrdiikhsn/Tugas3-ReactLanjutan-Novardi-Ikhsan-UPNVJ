import API from "../_api"

export const getAuthors = async () => {
  const { data } = await API.get("/authors")
  return data.data
};

export const createAuthor = async (body) => {
  const { data } = await API.post("/authors", body)
  return data.data
};