// /src/services/authService.ts
import axios from "axios";

const API_URL = "http://localhost:5000/api"; // Replace with your backend API URL

export const signUp = async (userData: { username: string; email: string; password: string }) => {
  const response = await axios.post(`${API_URL}/auth/signup`, userData,);
  if (response.status === 201) {
    return response.data;
  } else {
    throw new Error("Failed to sign up. Please try again.");
  }
};

export const loginUser = async (userData: { email: string; password: string }) => {
  const response = await axios.post(`${API_URL}/auth/login`, userData);
  if (response.status === 200) {
    return response.data; // Return the JWT token
  } else {
    throw new Error("Failed to login. Please try again.");
  }
};
