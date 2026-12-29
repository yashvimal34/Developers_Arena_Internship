import { useMemo, useState } from "react";
import ProductList from "../components/ProductList/ProductList";
import useProducts from "../hooks/useProducts";
export default function Home() {
  const { products, loading, error } = useProducts();
  const [category, setCategory] = useState("all"), [sort, setSort] = useState("featured"), [search, setSearch] = useState("");
  const categories = useMemo(() => ["all", ...new Set(products.map(product => product.category))], [products]);
  const displayed = useMemo(() => {
    let result = products.filter(product => (category === "all" || product.category === category) && product.title.toLowerCase().includes(search.toLowerCase()));
    if (sort === "price-low") result = [...result].sort((a,b) => a.price-b.price);
    if (sort === "price-high") result = [...result].sort((a,b) => b.price-a.price);
    if (sort === "rating") result = [...result].sort((a,b) => b.rating.rate-a.rating.rate);
    return result;
  }, [products, category, sort, search]);
  return <main><section className="hero"><div className="container hero-inner"><div className="hero-copy"><p className="eyebrow">THE EVERYDAY EDIT</p><h1>Good things.<br/><em>Well chosen.</em></h1><p>Thoughtful finds for the way you live, work and unwind.</p><a href="#shop" className="button button-dark">Explore the collection</a></div><div className="hero-visual" aria-label="Featured collection"><div className="hero-shape shape-one"/><div className="hero-shape shape-two"/><div className="hero-caption"><span>CURATED FOR YOU</span><strong>Simple. Useful. Made to last.</strong></div></div></div></section>
  <section className="shop-section container" id="shop"><div className="section-heading"><div><p className="eyebrow">FIND YOUR NEXT FAVOURITE</p><h2>Shop the collection</h2></div><p className="muted product-count">{loading ? "Loading collection..." : `${displayed.length} products`}</p></div>
  <div className="catalog-controls"><label className="search-box"><span aria-hidden="true">⌕</span><input type="search" placeholder="Search products" value={search} onChange={e => setSearch(e.target.value)}/></label><div className="catalog-selects"><label><span className="sr-only">Category</span><select value={category} onChange={e => setCategory(e.target.value)}><option value="all">All categories</option>{categories.filter(item => item !== "all").map(item => <option key={item} value={item}>{item}</option>)}</select></label><label><span className="sr-only">Sort products</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label></div></div>
  <ProductList products={displayed} loading={loading} error={error} onRetry={() => window.location.reload()}/></section></main>;
}
