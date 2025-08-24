import axios from "axios";

export const sendToCloudinary = async (file) => {
  try {
    const { data: signData } = await axios.get("http://localhost:3000/sign");
    const { signature, timestamp, apiKey, cloudName } = signData;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", apiKey);
    formData.append("timestamp", timestamp);
    formData.append("signature", signature);

    const uploadResponse = await axios.post(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      formData
    );

    return uploadResponse.data.secure_url;
  } catch (error) {
    console.error("Upload error:", error.response?.data || error.message);
    throw error;
  }
};
