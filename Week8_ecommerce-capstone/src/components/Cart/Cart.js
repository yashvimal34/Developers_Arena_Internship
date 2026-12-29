import { Link } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, subtotal } = useCart();
  if (!cartItems.length) return <div className="empty-cart"><div className="empty-cart-icon">▱</div><h2>Your cart is empty</h2><p>Looks like you haven't added anything yet.</p><Link className="button button-dark" to="/">Explore products</Link></div>;
  return <div className="cart-layout"><div className="cart-items">{cartItems.map(item => <article className="cart-row" key={item.id}>
    <div className="cart-image"><img src={item.image} alt={item.title} /></div><div className="cart-item-info"><p className="product-category">{item.category}</p><h3>{item.title}</h3><strong>${item.price.toFixed(2)}</strong><button className="remove-link" onClick={() => removeFromCart(item.id)}>Remove</button></div>
    <label className="quantity-control">Qty<input type="number" min="1" max="99" value={item.quantity} onChange={e => updateQuantity(item.id, Number(e.target.value))} /></label><strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
  </article>)}</div><aside className="summary-card"><p className="eyebrow">ORDER SUMMARY</p><div className="summary-line"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div><div className="summary-line"><span>Shipping</span><strong>Free</strong></div><div className="summary-line summary-total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></div><Link to="/checkout" className="button button-dark button-full">Continue to checkout</Link><Link to="/" className="continue-link">Continue shopping</Link></aside></div>;
}
