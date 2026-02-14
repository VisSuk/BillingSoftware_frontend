
import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { User } from '../types';
import { useAuth } from '@/context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, theme, toggleTheme }) => {

  const {user} = useAuth()

  return (
    <div className="flex min-h-screen bg-[#f1f5f9] dark:bg-slate-950 transition-colors duration-300">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header user={user} theme={theme} toggleTheme={toggleTheme} />
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
