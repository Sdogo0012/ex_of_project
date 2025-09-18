import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

const demoUsers = [
  { username: "admin", password: "1234", role: "admin" },
  { username: "manager", password: "1234", role: "staff" },
  { username: "viewer", password: "1234", role: "viewer" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    const found = demoUsers.find(
      (u) => u.username === username && u.password === password
    );
    if (found) {
      setUser(found);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
