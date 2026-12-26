import { Link } from "react-router-dom";
import { categories } from "../data/sampleData";

export default function Categories() {
  return (
    <section className="page-section">
      <div className="page-heading"><span className="eyebrow">Find what you love</span><h1>Shop by category</h1></div>
      <div className="category-grid category-grid-large">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${encodeURIComponent(category.name)}`}
            className="category-card"
          >
            <img src={category.image} alt={category.name} />
            <span>{category.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}