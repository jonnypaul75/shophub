import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Package, Truck } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { shops } from "../data/sampleData";

export default function OrderTracking() {
  const { id } = useParams();
  const { orders } = useShop();
  const order = orders.find((item) => item.id === id);

  if (!order) return <div className="empty-state"><h2>Order not found</h2><Link to="/account">Go to account</Link></div>;

  const stages = ["Placed", "Accepted", "Packed", "Out for delivery", "Delivered"];
  const active = stages.indexOf(order.status);

  return (
    <section className="page-section tracking-page">
      <div className="page-heading"><span className="eyebrow">Order confirmation</span><h1>Thank you for shopping!</h1><p>Order ID: {order.id}</p></div>
      <div className="tracking-card">
        <h2>Order progress</h2>
        <div className="tracking-stages">
          {stages.map((stage, index) => (
            <div className={`tracking-stage ${index <= active ? "completed" : ""}`} key={stage}>
              <span>{index < active ? <CheckCircle2 /> : index === active ? <Package /> : <Truck />}</span>
              <strong>{stage}</strong>
            </div>
          ))}
        </div>
        <h3>Seller fulfilment</h3>
        {[...new Set(order.items.map((item) => item.product.shopId))].map((shopId) => {
          const shop = shops.find((item) => item.id === shopId);
          return <p key={shopId}>{shop?.name ?? `Shop ${shopId}`} will manage its own packaging and delivery.</p>;
        })}
        <h3>Delivery address</h3>
        <p>{order.address.name}, {order.address.address}, {order.address.city} - {order.address.pincode}</p>
        <h3>Order total</h3>
        <strong>₹{order.total.toLocaleString("en-IN")}</strong>
      </div>
    </section>
  );
}