import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const ProtectedRoute = () => {
  const { isAuthenticated } = useAppContext();

  // If the user is authenticated, render the child route via Outlet.
  // Otherwise, navigate the user to the sign-in page.
  return isAuthenticated ? <Outlet /> : <Navigate to="/signin" replace />;
};

export default ProtectedRoute;
