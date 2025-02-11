// hooks/useAuth.ts
import { useEffect, useState } from 'react';
import { getCookie, setCookie, eraseCookie } from '@/lib/cookieManger';
import { useRouter } from 'next/navigation';
import { useLogin } from './useLogin';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { login: signIn } = useLogin();

  useEffect(() => {
    const checkAuth = () => {
      const accessToken = getCookie("accessToken");

      if (accessToken) {
        setIsAuthenticated(true);
      }
      
      if (isAuthenticated && window.location.pathname === '/login') {
        window.location.href = '/'; // Force full page redirect
      } 
      
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (credentials: { userName: string; password: string }) => {
    try {
      setIsLoading(true);
      const isValid = await signIn(credentials);

      if (isValid) {

        setIsAuthenticated(true);
        
        // Use window.location for a full page redirect
        window.location.href = '/';
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    eraseCookie('accessToken');
    eraseCookie('user');
    setIsAuthenticated(false);
    window.location.href = '/login'; // Force full page redirect
  };

  return {
    isAuthenticated,
    isLoading,
    login,
    logout
  };
};