import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import api from '../api/client';
import { User } from '../types';

import { authApi } from '../api/endpoints/auth';
import { usersApi } from '../api/endpoints/users';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');

    if (token) {
      api.defaults.headers.Authorization = `Bearer ${token}`;
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const response = await usersApi.getMe();
      setUser(response.data);
    } catch (error) {
      console.error("Erro ao recuperar usuário", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, senha: string) => {
    const response = await authApi.login({ email, senha });

    const { access_token } = response.data;

    localStorage.setItem('access_token', access_token);
    
    api.defaults.headers.Authorization = `Bearer ${access_token}`;
    
    await fetchUser();
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    delete api.defaults.headers.Authorization;
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      loading, 
      isAuthenticated: !!user,
      refreshUser: fetchUser 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  
  return context;
};
