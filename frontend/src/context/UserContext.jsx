import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser } from '../services/userService';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('access_token'));

  useEffect(() => {
    if (!token) setUser(null);
  }, [token]);

  const login = async (username, password) => {
    const data = await loginUser(username, password);
    setToken(data.access_token);
    setUser({ username });
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    setToken(null);
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, token, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
