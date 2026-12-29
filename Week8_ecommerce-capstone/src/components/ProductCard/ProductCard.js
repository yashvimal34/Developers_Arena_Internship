import { Link } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return <article className="product-card">
    <Link to={`/products/${product.id}`} className="product-image-wrap" aria-label={`View ${product.title}`}><img src={product.image} alt={product.title} loading="lazy" /></Link>
    <div className="product-card-info"><p className="product-category">{product.category}</p><Link to={`/products/${product.id}`} className="product-title">{product.title}</Link>
      <div className="product-card-bottom"><strong>${product.price.toFixed(2)}</strong><button className="quick-add" onClick={() => addToCart(product)}>Add to cart +</button></div>
    </div>
  </article>;
}
