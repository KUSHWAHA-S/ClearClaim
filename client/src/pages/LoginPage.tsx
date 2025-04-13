import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginForm } from "../components/auth/LoginForm"; // Importing LoginForm
import { loginUser } from "./../services/authService"; // API call for login
import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";


const LoginPage: React.FC = () => {
    const [error, setError] = useState<string | null>(null);
    const dispatch = useDispatch();  // Initialize useDispatch
    const navigate = useNavigate();
  
    const handleSubmit = async (userData: { email: string; password: string }) => {
      try {
        const response = await loginUser(userData);
        dispatch(login(response.token));  // Dispatch login action to store token
      navigate("/dashboard"); // Redirect to Dashboard
    } catch (err: unknown) {
      setError((err as Error).message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <h2>Login</h2>
      {error && <p className="error-message">{error}</p>}
      <LoginForm onSubmit={handleSubmit} />
    </div>
  );
};

export default LoginPage;