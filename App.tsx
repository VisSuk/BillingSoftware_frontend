import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRouter } from './routes/AppRouter';
import { authAPI } from './services/authAPI';
import { useAuth } from './context/AuthContext';

const App: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();   // ✅ inside component

  const [isInitializing, setIsInitializing] = useState(true);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });

  // Just mark initialization complete
  useEffect(() => {
    setIsInitializing(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleLogin = async (email: string, pass: string) => {
    const loggedInUser = await authAPI.login(email, pass);
    setUser(loggedInUser);   // ✅ update context
    navigate('/');
  };

  const handleSignup = async (data: any) => {
    await authAPI.signup(data);
    navigate('/login');
  };

  if (isInitializing) {
    return (
      <div className="h-screen w-screen flex items-center justify-center">
        Initializing...
      </div>
    );
  }

  return (
    <AppRouter
      onLogin={handleLogin}
      onSignup={handleSignup}
      theme={theme}
      toggleTheme={toggleTheme}
    />
  );
};

export default App;
