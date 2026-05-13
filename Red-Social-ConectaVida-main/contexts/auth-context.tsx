"use client";

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (username: string, email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_USER: User = {
  id: 'admin-001',
  username: 'Ignacia Bibiana',
  email: 'admin@conectavida.com',
  password: 'admin123',
  avatar: '',
  bio: 'Administradora de ConectaVida - Creando contenido educativo y de valor para nuestra comunidad.',
  isAdmin: true,
  createdAt: new Date().toISOString(),
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('conectavida_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    // Initialize admin user if not exists
    const users = JSON.parse(localStorage.getItem('conectavida_users') || '[]');
    const adminExists = users.some((u: User) => u.email === ADMIN_USER.email);
    if (!adminExists) {
      users.push(ADMIN_USER);
      localStorage.setItem('conectavida_users', JSON.stringify(users));
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    const users: User[] = JSON.parse(localStorage.getItem('conectavida_users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('conectavida_user', JSON.stringify(foundUser));
      return { success: true, message: 'Inicio de sesión exitoso' };
    }
    
    return { success: false, message: 'Email o contraseña incorrectos' };
  };

  const register = async (username: string, email: string, password: string): Promise<{ success: boolean; message: string }> => {
    const users: User[] = JSON.parse(localStorage.getItem('conectavida_users') || '[]');
    
    if (users.some(u => u.email === email)) {
      return { success: false, message: 'Este email ya está registrado' };
    }
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      username,
      email,
      password,
      avatar: '',
      bio: '',
      isAdmin: false,
      createdAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    localStorage.setItem('conectavida_users', JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem('conectavida_user', JSON.stringify(newUser));
    
    return { success: true, message: 'Registro exitoso' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('conectavida_user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      login, 
      register, 
      logout, 
      isAdmin: user?.isAdmin ?? false 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
