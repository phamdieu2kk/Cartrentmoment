import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const ProtectedRoute = ({ adminOnly = false }) => {
  const { user, isOwner } = useAppContext();

  if (!user) return <Navigate to="/" replace />; // chưa login -> home
  if (adminOnly && !isOwner) return <Navigate to="/" replace />; // user thường -> home

  return <Outlet />; // cho phép truy cập
};

export default ProtectedRoute;
