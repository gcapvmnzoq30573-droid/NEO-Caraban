import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Config from 'react-native-config';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for token on app startup
    const loadUser = async () => {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        // You might want to verify the token with the backend here
        // For simplicity, we'll just decode it or fetch user profile
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        // Fetch user profile from a '/me' endpoint
        try {
          const response = await axios.get(`${Config.API_BASE_URL}/auth/me`); // Assuming you have a /me endpoint
          setUser(response.data);
        } catch (error) {
          console.log("Could not refresh user session", error);
          await logout();
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${Config.API_BASE_URL}/auth/login`, { email, password });
      const { accessToken, user } = response.data;
      await AsyncStorage.setItem('userToken', accessToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      setUser(user); // Assuming the user object is returned on login
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const register = async (username, email, password) => {
    try {
      await axios.post(`${Config.API_BASE_URL}/auth/register`, { username, email, password });
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };


  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
