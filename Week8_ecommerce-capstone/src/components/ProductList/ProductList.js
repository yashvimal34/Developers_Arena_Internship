import ProductCard from "../ProductCard/ProductCard";
export default function ProductList({ products, loading, error, onRetry }) {
  if (loading) return <div className="product-grid" aria-label="Loading products">{Array.from({ length: 8 }, (_, i) => <div className="skeleton-card" key={i}><div /><span /><span /></div>)}</div>;
  if (error) return <div className="notice notice-error"><p>{error}</p><button className="button button-dark" onClick={onRetry}>Try again</button></div>;
  if (!products.length) return <p className="empty-state">No products match your selection.</p>;
  return <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>;
}
