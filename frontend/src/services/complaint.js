import axios from "axios";

export const postComplaint = async ({title, description, location, imageUrl}) => {
  const response = await axios.post('http://localhost:3000/', {title, description, location, imageUrl});
  return response.data;
}

export const getComplaint = async () => {
  const response = await axios.get('http://localhost:3000/');
  return response.data;
}

