import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../contexts/CartContext";
export default function ProductDetail() {
  const { productId } = useParams(), { addToCart } = useCart();
  const [product, setProduct] = useState(null), [loading, setLoading] = useState(true), [error, setError] = useState(""), [added, setAdded] = useState(false);
  useEffect(() => {
    let active = true;
    async function load() { try { setLoading(true); setError(""); const data = await getProductById(productId); if (active) setProduct(data); } catch (err) { if (active) setError(err.message); } finally { if (active) setLoading(false); } }
    load(); return () => { active = false; };
  }, [productId]);
  if (loading) return <div className="page-loader"><span className="loader-spinner"/><p>Loading product...</p></div>;
  if (error || !product) return <main className="container content-page"><div className="notice notice-error">{error || "Product not found."}</div><Link to="/" className="button button-dark">Back to shop</Link></main>;
  return <main className="container product-detail-page"><Link to="/" className="back-link">← Back to collection</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.title}/></div><div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.title}</h1><div className="detail-rating">★ {product.rating?.rate ?? "—"} <span>({product.rating?.count ?? 0} reviews)</span></div><p className="detail-price">${product.price.toFixed(2)}</p><p className="detail-description">{product.description}</p><button className="button button-dark detail-add" onClick={() => { addToCart(product); setAdded(true); }}>Add to cart</button>{added && <p className="success-text" role="status">Added to your cart.</p>}<p className="detail-note">Secure checkout · Easy browsing · Demo storefront</p></div></div></main>;
}
