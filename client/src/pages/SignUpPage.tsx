// /src/pages/SignUpPage.tsx
import React, {useState } from "react";
import { SignUpForm } from "../components/auth/SignUpForm";
import { useNavigate} from "react-router-dom";
import { signUp } from "../services/authService";
import '../style/signup.css'
import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";

const SignUpPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();  // Initialize useDispatch
  const navigate = useNavigate();

  const handleSubmit = async (userData: { username: string; email: string; password: string }) => {
    try {
      const response = await signUp(userData);
      dispatch(login(response.token)); // Dispatch login action to store token
      navigate("/dashboard"); // Redirect to Dashboard
    } catch (err: unknown) {
      setError((err as Error).message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="signup-page">
      <h2>Create Account</h2>
      {error && <p className="error-message">{error}</p>}
      <SignUpForm onSubmit={handleSubmit} />
    </div>
  );
};

export default SignUpPage;
