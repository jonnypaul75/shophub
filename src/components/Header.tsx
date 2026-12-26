import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, User, Store } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { useState } from "react";

export default function Header() {
  const { cart } = useShop();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(`/products?search=${encodeURIComponent(search)}`);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">S</span>
          <span>Shop<span className="brand-accent">Hub</span></span>
        </Link>

        <form className="search-box" onSubmit={submitSearch}>
          <Search size={19} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products, brands and shops..."
          />
          <button type="submit">Search</button>
        </form>

        <nav className="header-actions">
          <Link to="/merchant" className="merchant-link">
            <Store size={18} /> Sell with us
          </Link>
          <Link to="/account" aria-label="Account">
            <User size={21} />
          </Link>
          <Link to="/cart" className="cart-link" aria-label="Cart">
            <ShoppingCart size={21} />
            <span className="cart-count">{cart.reduce((n, i) => n + i.quantity, 0)}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}