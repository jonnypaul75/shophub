import { Link } from "react-router-dom";
import { Package, MapPin, Heart, Store } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function Account() {
  const { orders } = useShop();

  return (
    <section className="page-section">
      <div className="page-heading"><span className="eyebrow">Your ShopHub</span><h1>My account</h1></div>
      <div className="account-grid">
        <Link to="/orders" className="account-tile"><Package /><strong>My orders</strong><span>{orders.length} orders</span></Link>
        <Link to="/addresses" className="account-tile"><MapPin /><strong>Saved addresses</strong></Link>
        <Link to="/wishlist" className="account-tile"><Heart /><strong>Wishlist</strong></Link>
        <Link to="/merchant" className="account-tile"><Store /><strong>Shop owner portal</strong></Link>
      </div>
      <div className="section-heading"><h2>Recent orders</h2></div>
      {orders.length === 0 ? <div className="empty-state">You have not placed any orders yet.</div> : orders.slice(0, 5).map((order) => (
        <Link className="order-list-item" to={`/orders/${order.id}`} key={order.id}>
          <div><strong>{order.id}</strong><span>{new Date(order.date).toLocaleDateString("en-IN")}</span></div>
          <div><strong>₹{order.total.toLocaleString("en-IN")}</strong><span>{order.status}</span></div>
        </Link>
      ))}
    </section>
  );
}