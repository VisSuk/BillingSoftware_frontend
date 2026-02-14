import React, { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "@/services/authAPI";

interface User {
  id: string;
  fullname: string;
  username: string;
  email: string;
  role: string;
  profilePic?: string;
  address?: string;
  bio?: string;
}

interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    return authAPI.getCurrentUser();
  });

  // // Load user on first mount
  // useEffect(() => {
  //   const storedUser = authAPI.getCurrentUser();
  //     console.log("Stored user:", storedUser);
  //   if (storedUser) {
  //     setUser(storedUser);
  //   }
  // }, []);

  // Sync user changes to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const logout = () => {
    authAPI.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
