
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { PrivateRoute } from './PrivateRoute';
import { PublicRoute } from './PublicRoute';
import { Layout } from '../components/Layout';
import { Dashboard } from '../pages/Dashboard';
import { Providers } from '../pages/Providers';
import { ProviderDetails } from '../pages/ProviderDetails';
import { Payments } from '../pages/Payments';
import { Subscriptions } from '../pages/Subscriptions';
import { Settings } from '../pages/Settings';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { User } from '../types';
import { useAuth } from '@/context/AuthContext';

interface AppRouterProps {
  onLogin: (email: string, pass: string) => Promise<void>;
  onSignup: (data: any) => Promise<void>;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const AppRouter: React.FC<AppRouterProps> = ({ onLogin, onSignup, theme, toggleTheme }) => {
  const {user} = useAuth()
  return (
    <Routes>
      <Route path="/login" element={
        <PublicRoute>
          <LoginPage onLogin={onLogin} />
        </PublicRoute>
      } />

      <Route path="/signup" element={
        <PublicRoute>
          <SignupPage onSignup={onSignup} />
        </PublicRoute>
      } />
      
      <Route path="/" element={
        <PrivateRoute>
          <Layout user={user} theme={theme} toggleTheme={toggleTheme}>
            <Dashboard />
          </Layout>
        </PrivateRoute>
      } />
      <Route path="/providers" element={
        <PrivateRoute>
          <Layout user={user} theme={theme} toggleTheme={toggleTheme}>
            <Providers />
          </Layout>
        </PrivateRoute>
      } />
      <Route path="/providers/:id" element={
        <PrivateRoute>
          <Layout user={user} theme={theme} toggleTheme={toggleTheme}>
            <ProviderDetails />
          </Layout>
        </PrivateRoute>
      } />
      <Route path="/payments" element={
        <PrivateRoute>
          <Layout user={user} theme={theme} toggleTheme={toggleTheme}>
            <Payments />
          </Layout>
        </PrivateRoute>
      } />
      <Route path="/subscriptions" element={
        <PrivateRoute>
          <Layout user={user} theme={theme} toggleTheme={toggleTheme}>
            <Subscriptions />
          </Layout>
        </PrivateRoute>
      } />
      <Route path="/settings" element={
        <PrivateRoute>
          <Layout user={user} theme={theme} toggleTheme={toggleTheme}>
            <Settings />
          </Layout>
        </PrivateRoute>
      } />
    </Routes>
  );
};
