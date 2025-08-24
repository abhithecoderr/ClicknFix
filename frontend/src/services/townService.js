import axios from "axios";

export const getTownById = async (id) => {
  const response = await axios.get(`http://localhost:3000/town/${id}`);
  return response.data;
}