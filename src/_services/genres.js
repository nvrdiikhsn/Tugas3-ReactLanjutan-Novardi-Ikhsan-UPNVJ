import API from "../_api"

export const getGenres = async () => {
  const { data } = await API.get("/genres")
  return data.data;
};

export const createGenre = async (body) => {
  const { data } = await API.post("/genres", body)
  return data.data
};