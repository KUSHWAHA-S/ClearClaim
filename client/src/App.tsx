// /src/App.tsx
import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardPage from "./pages/DashBoard";
import HomePage from "./pages/HomePage";
import { Provider } from "react-redux";
import store from "./redux/store";
import ContentUploadPage from "./pages/ContentUploadPage";
import NotificationPage from "./pages/NotificationPage";

const App: React.FC = () => {

  return (<Provider store={store}>
    <BrowserRouter>
    <Routes>
          <Route path="/" element={<HomePage />}/>
          <Route index path="/signup" element={<SignUpPage/>} />
          <Route path="/login" element={<LoginPage />}/>
          <Route path="/dashboard" element={
            <ProtectedRoute>
            <DashboardPage />
            </ProtectedRoute>
            }/>
          <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <ContentUploadPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <NotificationPage />
            </ProtectedRoute>
          }
        />
          {/* <Route path="blogs" element={<Blogs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NoPage />} /> */}
        {/* </Route> */}
    </Routes>
    </BrowserRouter>
    </Provider>

  );
};

export default App;
