import React, { useEffect, useState, createContext, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
// Mock worker data
const MOCK_WORKERS = [{
  id: 'W001',
  name: 'John Smith',
  email: 'john@ecowaste.com',
  password: 'password123'
}, {
  id: 'W002',
  name: 'Sarah Johnson',
  email: 'sarah@ecowaste.com',
  password: 'password123'
}];
type Worker = {
  id: string;
  name: string;
  email: string;
};
type AuthContextType = {
  worker: Worker | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
};
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [worker, setWorker] = useState<Worker | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // Check for existing session on mount
  useEffect(() => {
    const storedWorker = localStorage.getItem('ecoWorker');
    if (storedWorker) {
      setWorker(JSON.parse(storedWorker));
      setIsAuthenticated(true);
    }
  }, []);
  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call with timeout
    return new Promise(resolve => {
      setTimeout(() => {
        const foundWorker = MOCK_WORKERS.find(w => w.email === email && w.password === password);
        if (foundWorker) {
          // Omit password before storing
          const {
            password,
            ...workerData
          } = foundWorker;
          setWorker(workerData);
          setIsAuthenticated(true);
          localStorage.setItem('ecoWorker', JSON.stringify(workerData));
          resolve(true);
        } else {
          resolve(false);
        }
      }, 800);
    });
  };
  const logout = () => {
    setWorker(null);
    setIsAuthenticated(false);
    localStorage.removeItem('ecoWorker');
  };
  return <AuthContext.Provider value={{
    worker,
    login,
    logout,
    isAuthenticated
  }}>
      {children}
    </AuthContext.Provider>;
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};