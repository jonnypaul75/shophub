import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/sampleData";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const search = params.get("search")?.toLowerCase() ?? "";
  const category = params.get("category") ?? "";

  const filtered = useMemo(
    () =>
      products.filter((product) => {
        const matchesSearch =
          !search ||
          product.name.toLowerCase().includes(search) ||
          product.description.toLowerCase().includes(search);
        const matchesCategory = !category || product.category === category;
        return matchesSearch && matchesCategory;
      }),
    [search, category]
  );

  return (
    <section className="page-section">
      <div className="page-heading"><span className="eyebrow">Our curated collection</span><h1>Explore products</h1></div>
      <div className="filter-row">
        <select value={category} onChange={(event) => setParams({ category: event.target.value, search })}>
          <option value="">All categories</option>
          {[...new Set(products.map((p) => p.category))].map((name) => <option key={name}>{name}</option>)}
        </select>
        <span>{filtered.length} products</span>
      </div>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : <div className="empty-state">No products found. Try another search.</div>}
    </section>
  );
}