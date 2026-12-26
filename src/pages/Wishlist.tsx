import { products } from "../data/sampleData";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

export default function Wishlist() {
  const { wishlist } = useShop();
  const items = products.filter((product) => wishlist.includes(product.id));

  return (
    <section className="page-section">
      <div className="page-heading"><h1>My wishlist</h1><p>Your saved products.</p></div>
      {items.length ? <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state">Your wishlist is empty.</div>}
    </section>
  );
}