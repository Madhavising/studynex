// import { createContext, useContext, useState } from 'react';
// import { baseUrl } from '../api';


// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   // Load the saved user when the page first opens
//   const [user, setUser] = useState(() => {
//     const saved = localStorage.getItem('user');
//     return saved ? JSON.parse(saved) : null;
//   });

//   const saveSession = (token, userData) => {
//     localStorage.setItem('token', token);
//     localStorage.setItem('user', JSON.stringify(userData));
//     setUser(userData);
//   };

// const login = async (email, password) => {
//   const res = await fetch(`${baseUrl}/api/auth/login`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ email, password }),
//   });
//   const data = await res.json();
//   if (!res.ok) throw new Error(data.message || "Login failed");

//   saveSession(data.token, data.user);
//   return data.user;
// };

// const register = async (name, email, password) => {
//   const res = await fetch(`${baseUrl}/api/auth/register`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ name, email, password }),
//   });
//   const data = await res.json();
//   if (!res.ok) throw new Error(data.message || "Registration failed");

//   saveSession(data.token, data.user);
//   return data.user;
// };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{ user, login, register, logout, isAdmin: user?.role === 'admin' }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { baseUrl, setAccessToken } from "../api";

const AuthContext = createContext(null);

const REFRESH_EVERY_MS = 12 * 60 * 1000; // access token lasts 15 minutes

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Gets a new access token using the refresh cookie
  // const refreshSession = useCallback(async () => {
  //   try {
  //     const res = await fetch(`${baseUrl}/api/auth/refresh`, {
  //       method: "POST",
  //       credentials: "include",
  //     });
  //     if (!res.ok) throw new Error("No session");
  //     const json = await res.json();
  //     setAccessToken(json.accessToken);
  //     setUser(json.user);
  //     return true;
  //   } catch {
  //     setAccessToken(null);
  //     setUser(null);
  //     return false;
  //   }
  // }, []);


  const refreshSession = useCallback(async () => {
  try {
    const res = await fetch(`${baseUrl}/api/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) throw new Error("No session");
    const json = await res.json();
    if (!json.accessToken) {           // server said: nobody is logged in
      setAccessToken(null);
      setUser(null);
      return false;
    }
    setAccessToken(json.accessToken);
    setUser(json.user);
    return true;
  } catch {
    setAccessToken(null);
    setUser(null);
    return false;
  }
}, []);

  // Restore the session when the page loads
  useEffect(() => {
    refreshSession().finally(() => setLoading(false));
  }, [refreshSession]);

  // Keep the access token fresh while the user is logged in
  useEffect(() => {
    if (!user) return;
    const timer = setInterval(refreshSession, REFRESH_EVERY_MS);
    return () => clearInterval(timer);
  }, [user, refreshSession]);

  const login = async (email, password) => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Login failed");

    setAccessToken(json.accessToken);
    setUser(json.user);
    return json.user;
  };

  const register = async (name, email, password) => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name, email, password }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Registration failed");

    setAccessToken(json.accessToken);
    setUser(json.user);
    return json.user;
  };

  const logout = async () => {
    try {
      await fetch(`${baseUrl}/api/auth/logout`, { method: "POST", credentials: "include" });
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, isAdmin: user?.role === "admin" }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);