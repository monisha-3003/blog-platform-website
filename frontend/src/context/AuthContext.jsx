import { createContext, useContext, useMemo, useState } from "react";
import api from "../api.js";
import Toast from "../components/Toast.jsx";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("blog_user") || "null"));
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3000);
  };

  const saveSession = ({ user: loggedUser, token }) => {
    localStorage.setItem("blog_token", token);
    localStorage.setItem("blog_user", JSON.stringify(loggedUser));
    setUser(loggedUser);
  };

  const login = async (form) => {
    const { data } = await api.post("/auth/login", form);
    saveSession(data);
    showToast("Login successful");
  };

  const register = async (form) => {
    const { data } = await api.post("/auth/register", form);
    saveSession(data);
    showToast("Account created successfully");
  };

  const logout = () => {
    localStorage.removeItem("blog_token");
    localStorage.removeItem("blog_user");
    setUser(null);
    showToast("Logged out");
  };

  const refreshUser = (updatedUser) => {
    localStorage.setItem("blog_user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const value = useMemo(
    () => ({ user, login, register, logout, refreshUser, showToast }),
    [user]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
