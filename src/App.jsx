import React from 'react';
import Login from "./pages/auth/Login.jsx";
import Profile from "./pages/auth/Profile.jsx";
import { Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
  );
}

export default App;
