
import React from 'react';
import { Navigate } from 'react-router-dom';
import { authAPI } from '../services/authAPI';

interface PublicRouteProps {
  children: React.ReactNode;
}

export const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const isAuth = authAPI.isAuthenticated();
  return isAuth ? <Navigate to="/" replace /> : <>{children}</>;
};
