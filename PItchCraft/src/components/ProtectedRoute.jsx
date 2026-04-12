// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/authcontext";

const ProtectedRoute = ({ children }) => {
  const { userLoggedIn, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  return userLoggedIn ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
