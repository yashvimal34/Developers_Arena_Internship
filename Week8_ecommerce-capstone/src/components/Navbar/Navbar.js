import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";
export default function Navbar() {
  const { itemCount } = useCart(), { user, logout } = useAuth(), navigate = useNavigate();
  function signOut() { logout(); navigate("/"); }
  return <header className="site-header"><nav className="navbar container" aria-label="Main navigation">
    <Link to="/" className="wordmark">forma<span>.</span></Link>
    <div className="nav-links"><NavLink to="/" end>Shop</NavLink><NavLink to="/cart">Cart <span className="cart-count">{itemCount}</span></NavLink></div>
    <div className="nav-account">{user ? <><span className="nav-greeting">Hi, {user.name.split(" ")[0]}</span><button className="nav-text-button" onClick={signOut}>Sign out</button></> : <Link to="/login" className="nav-signin">Sign in</Link>}</div>
  </nav></header>;
}
