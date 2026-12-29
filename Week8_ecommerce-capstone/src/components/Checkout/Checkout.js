import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";
export default function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart(), { user } = useAuth(), navigate = useNavigate();
  const [form, setForm] = useState({ fullName: user?.name || "", email: user?.email || "", address: "", city: "", postalCode: "", country: "" });
  const [errors, setErrors] = useState({}), [orderNumber, setOrderNumber] = useState("");
  function update(e) { setForm(current => ({ ...current, [e.target.name]: e.target.value })); }
  function validate() {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.address.trim().length < 5) next.address = "Enter your complete street address.";
    if (form.city.trim().length < 2) next.city = "Enter your city.";
    if (!/^[A-Za-z0-9 -]{3,12}$/.test(form.postalCode.trim())) next.postalCode = "Enter a valid postal code.";
    if (form.country.trim().length < 2) next.country = "Enter your country.";
    setErrors(next); return Object.keys(next).length === 0;
  }
  function placeOrder(e) {
    e.preventDefault(); if (!validate()) return;
    const order = { orderNumber: `FM-${Date.now().toString().slice(-8)}`, customer: form, items: cartItems, total: subtotal, createdAt: new Date().toISOString() };
    const orders = JSON.parse(localStorage.getItem("forma_orders") || "[]");
    localStorage.setItem("forma_orders", JSON.stringify([...orders, order])); setOrderNumber(order.orderNumber); clearCart();
  }
  if (orderNumber) return <div className="order-success"><div className="success-mark">✓</div><p className="eyebrow">ORDER CONFIRMED</p><h1>Thank you, {form.fullName.split(" ")[0]}.</h1><p>Your demo order has been placed successfully.</p><div className="order-reference">Order reference<strong>{orderNumber}</strong></div><button className="button button-dark" onClick={() => navigate("/")}>Back to shop</button></div>;
  if (!cartItems.length) return <div className="empty-cart"><h2>There is nothing to checkout.</h2><p>Add a product to your cart first.</p><button className="button button-dark" onClick={() => navigate("/")}>Explore products</button></div>;
  const fields = [{ name:"fullName", label:"Full name", auto:"name", wide:true }, { name:"email", label:"Email address", type:"email", auto:"email", wide:true }, { name:"address", label:"Street address", auto:"street-address", wide:true }, { name:"city", label:"City", auto:"address-level2" }, { name:"postalCode", label:"Postal code", auto:"postal-code" }, { name:"country", label:"Country", auto:"country-name", wide:true }];
  return <div className="checkout-layout"><form className="checkout-form" onSubmit={placeOrder} noValidate><p className="eyebrow">DELIVERY DETAILS</p><h2>Where should we send it?</h2><div className="form-grid">
    {fields.map(field => <label className={field.wide ? "wide-field" : ""} key={field.name}>{field.label}<input name={field.name} type={field.type || "text"} autoComplete={field.auto} value={form[field.name]} onChange={update} />{errors[field.name] && <small className="field-error">{errors[field.name]}</small>}</label>)}
  </div><button className="button button-dark button-full checkout-submit" type="submit">Place demo order</button><p className="demo-note">This is a frontend demonstration. No payment is collected and no real order is sent.</p></form>
  <aside className="summary-card checkout-summary"><p className="eyebrow">YOUR ORDER</p>{cartItems.map(item => <div className="checkout-item" key={item.id}><span>{item.title} <small>× {item.quantity}</small></span><strong>${(item.price * item.quantity).toFixed(2)}</strong></div>)}<div className="summary-line summary-total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></div></aside></div>;
}
