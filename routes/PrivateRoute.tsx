
import React from 'react';
import { Navigate } from 'react-router-dom';
import { authAPI } from '../services/authAPI';

interface PrivateRouteProps {
  children: React.ReactNode;
}

export const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const isAuth = authAPI.isAuthenticated();
  return isAuth ? <>{children}</> : <Navigate to="/login" replace />;
};
