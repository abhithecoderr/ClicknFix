import axios from "axios";

export const postComplaint = async ({title, issueType, description, location, imageUrl, address}) => {
  const response = await axios.post('http://localhost:3000/', {title, issueType, description, location, imageUrl, address});
  return response.data;
}

export const getComplaint = async () => {
  const response = await axios.get('http://localhost:3000/');
  return response.data;
}

export const getComplaintById = async (id) => {
  const response = await axios.get(`http://localhost:3000/complaint/${id}`);
  return response.data;
}



