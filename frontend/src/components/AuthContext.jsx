import React, { createContext, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';

export const AuthContext = createContext();

const AuthContextProvider = ({ children }) => {
  const { isFetching, user, getProfile } = useAuth();

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");

    if (accessToken && refreshToken) {
      getProfile();
    }
  }, [localStorage.getItem("refreshToken")]);
  return (
    <AuthContext.Provider value={{ user, isFetching, getProfile }}>
      {isFetching ? (
        <div className="w-full h-screen flex justify-center items-center text-4xl font-semibold">
          Loading...
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
