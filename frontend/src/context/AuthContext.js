import { createContext, useEffect, useState } from "react";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() =>
    localStorage.getItem("token") ? JSON.parse(atob(localStorage.getItem("token").split(".")[1])) : null
  );

  const login = (token) => {
    localStorage.setItem("token", token);
    setUser(JSON.parse(atob(token.split(".")[1])));
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};
