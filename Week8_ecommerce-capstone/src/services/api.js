const BASE_URL = "https://fakestoreapi.com";
async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);
  if (!response.ok) throw new Error(`Could not load products (HTTP ${response.status}). Please try again.`);
  return response.json();
}
export const getProducts = () => request("/products");
export const getProductById = id => request(`/products/${id}`);
export const getCategories = () => request("/products/categories");
