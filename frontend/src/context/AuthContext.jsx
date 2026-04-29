import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cleanup old localStorage if present (transition phase)
    localStorage.removeItem('btbs_user');
    localStorage.removeItem('btbs_token');

    const stored = sessionStorage.getItem('btbs_user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = (userData) => {
    sessionStorage.setItem('btbs_token', userData.access_token);
    sessionStorage.setItem('btbs_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    sessionStorage.removeItem('btbs_token');
    sessionStorage.removeItem('btbs_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
