import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
export default function useProducts() {
  const [products, setProducts] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    async function load() {
      try { setLoading(true); setError(""); const data = await getProducts(); if (active) setProducts(data); }
      catch (err) { if (active) setError(err.message || "Unable to load products."); }
      finally { if (active) setLoading(false); }
    }
    load(); return () => { active = false; };
  }, []);
  return { products, loading, error };
}
