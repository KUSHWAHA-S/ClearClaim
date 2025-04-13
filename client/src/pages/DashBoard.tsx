import React, { useEffect } from "react";
import { logout } from "../redux/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import ContentList from "../components/content/contentList";

const DashboardPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const token = getdecodeJWT();
  // const userId = token?.userId;
  

  const handleLogout = () => {
    dispatch(logout()); // Dispatch logout action to clear token
    navigate("/login"); // Redirect to login page
  };
  const handleNotification = () => {
   navigate('/notifications');
  };


  return (
    <div>
      <button
        onClick={() => {
          navigate("/upload");
        }}
      >
        Upload
      </button>
      <h1>Welcome to Your Dashboard</h1>
      <button onClick={handleLogout}>logout</button>
      <div>
        <h2>Your Uploaded Content</h2>

        <ContentList />
      </div>
      <div>
        <button onClick={handleNotification}>Notification</button>
      </div>
    </div>
  );
};

export default DashboardPage;
