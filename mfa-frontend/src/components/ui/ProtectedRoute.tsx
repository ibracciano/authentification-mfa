// import React from 'react'

import { Navigate, Outlet } from "react-router-dom";
import { useSession } from "../../context/SessionContext";

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useSession(); // Assuming useSession is imported from context
  if (loading) {
    return <div>Loading...</div>; // Optionally handle loading state
  }
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
