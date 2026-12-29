import { Suspense, lazy, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import { useAuth } from "./contexts/AuthContext";

const Home = lazy(() => import("./pages/Home"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const CartPage = lazy(() => import("./pages/CartPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
function PageLoader() { return <div className="page-loader" role="status"><span className="loader-spinner"/><p>Loading page...</p></div>; }
function ProtectedCheckout() { const { user } = useAuth(); return user ? <CheckoutPage/> : <Navigate to="/login" replace state={{ from: "/checkout" }}/>; }
function LoginPage() {
  const { login, register, user } = useAuth(), location = useLocation(), navigate = useNavigate();
  const [mode, setMode] = useState("login"), [name, setName] = useState(""), [email, setEmail] = useState(""), [password, setPassword] = useState(""), [error, setError] = useState("");
  if (user) return <Navigate to={location.state?.from || "/"} replace/>;
  function submit(event) {
    event.preventDefault(); setError("");
    if (mode === "register" && name.trim().length < 2) return setError("Please enter your name (at least 2 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email address.");
    if (password.length < 6) return setError("Password must contain at least 6 characters.");
    const result = mode === "login" ? login(email, password) : register(name, email, password);
    if (!result.ok) setError(result.message); else navigate(location.state?.from || "/", { replace: true });
  }
  return <main className="auth-page"><section className="auth-card"><p className="eyebrow">YOUR FORMA ACCOUNT</p><h1>{mode === "login" ? "Welcome back." : "Create an account."}</h1><p className="muted">{mode === "login" ? "Sign in to continue to checkout." : "Register to save your shopping session."}</p>
    <form className="stack-form" onSubmit={submit}>{mode === "register" && <label>Full name<input value={name} onChange={e => setName(e.target.value)} autoComplete="name" required/></label>}<label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required/></label><label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} minLength="6" required/></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark button-full" type="submit">{mode === "login" ? "Sign in" : "Create account"}</button></form>
    <p className="auth-switch">{mode === "login" ? "New to Forma?" : "Already have an account?"} <button className="inline-link" type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Create an account" : "Sign in"}</button></p><p className="demo-note">Demo authentication: account details are stored in this browser only. Use the same email and password to sign in again.</p>
  </section></main>;
}
function NotFound() { return <main className="empty-page"><p className="eyebrow">404</p><h1>Page not found</h1><a className="button button-dark" href="/">Back to home</a></main>; }
export default function App() { return <><Navbar/><Suspense fallback={<PageLoader/>}><Routes><Route path="/" element={<Home/>}/><Route path="/products/:productId" element={<ProductDetail/>}/><Route path="/cart" element={<CartPage/>}/><Route path="/checkout" element={<ProtectedCheckout/>}/><Route path="/login" element={<LoginPage/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense></>; }
