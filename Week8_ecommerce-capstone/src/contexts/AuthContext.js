import { createContext, useContext, useMemo, useState } from "react";
const AuthContext = createContext(null);
const USERS_KEY = "forma_users";
const SESSION_KEY = "forma_user";
function read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION_KEY, null));
  function register(name, email, password) {
    const users = read(USERS_KEY, []), normalized = email.trim().toLowerCase();
    if (users.some(account => account.email === normalized)) return { ok: false, message: "An account with this email already exists. Please sign in." };
    const account = { name: name.trim(), email: normalized, password };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, account]));
    const session = { name: account.name, email: account.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session)); setUser(session); return { ok: true };
  }
  function login(email, password) {
    const normalized = email.trim().toLowerCase();
    const account = read(USERS_KEY, []).find(item => item.email === normalized && item.password === password);
    if (!account) return { ok: false, message: "Email or password is incorrect. Register first if you do not have an account." };
    const session = { name: account.name, email: account.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session)); setUser(session); return { ok: true };
  }
  function logout() { localStorage.removeItem(SESSION_KEY); setUser(null); }
  const value = useMemo(() => ({ user, register, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error("useAuth must be used inside AuthProvider"); return value; }
