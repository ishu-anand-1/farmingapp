import React, { createContext, useContext, useState } from 'react';

interface Farmer {
  name: string;
  mobile: string;
  state: string;
  crop: string;
  landSize: string;
}

interface AuthContextType {
  farmer: Farmer | null;
  login: (data: Farmer) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: any) => {
  const [farmer, setFarmer] = useState<Farmer | null>(null);

  const login = (data: Farmer) => {
    setFarmer(data);
  };

  const logout = () => {
    setFarmer(null);
  };

  return (
    <AuthContext.Provider value={{ farmer, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};