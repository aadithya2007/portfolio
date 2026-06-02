import { createContext, useContext, useMemo, useState } from 'react';
import { http } from '../api/http.js';
const AuthContext = createContext(null);
export function AuthProvider({ children }) { const [token, setToken] = useState(localStorage.getItem('aadithya_admin_token')); const login = async (email, password) => { const { data } = await http.post('/auth/login', { email, password }); localStorage.setItem('aadithya_admin_token', data.token); setToken(data.token); return data; }; const logout = () => { localStorage.removeItem('aadithya_admin_token'); setToken(null); }; return <AuthContext.Provider value={useMemo(() => ({ token, login, logout, isAuthenticated: Boolean(token) }), [token])}>{children}</AuthContext.Provider>; }
export const useAuth = () => useContext(AuthContext);
