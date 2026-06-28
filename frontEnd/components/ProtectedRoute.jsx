import React from "react";
import { Navigate, Outlet } from "react-router-dom";
const ProtectedRoute = () => {
  const token = localStorage.getItem("access");
  return token ? <Outlet /> : <Navigate to="/auth/register" replace />;
};

export default ProtectedRoute;
