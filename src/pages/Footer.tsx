import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">S</span>
            <span>Shop<span className="brand-accent">Hub</span></span>
          </Link>
          <p>Discover quality products from carefully selected independent shops.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/categories">Categories</Link>
          <Link to="/shops">Our Shops</Link>
          <Link to="/products">Products</Link>
        </div>
        <div>
          <h4>Customer</h4>
          <Link to="/account">My Account</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/addresses">Addresses</Link>
        </div>
        <div>
          <h4>For Shops</h4>
          <Link to="/merchant">Merchant Portal</Link>
          <Link to="/social">Social Media</Link>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} ShopHub. All rights reserved.</div>
    </footer>
  );
}