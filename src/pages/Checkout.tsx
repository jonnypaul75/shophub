import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import type { Address } from "../types";

const defaultAddress: Address = {
  id: 1,
  name: "Customer",
  phone: "",
  address: "",
  city: "Kolkata",
  pincode: "",
  isDefault: true,
};

export default function Checkout() {
  const { cart, cartTotal, placeOrder } = useShop();
  const navigate = useNavigate();
  const [address, setAddress] = useState<Address>(defaultAddress);

  if (!cart.length) return <div className="empty-state">Your cart is empty.</div>;

  const update = (field: keyof Address, value: string) => {
    setAddress((current) => ({ ...current, [field]: value }));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!address.name || !address.phone || !address.address || !address.pincode) {
      alert("Please complete the delivery address.");
      return;
    }
    const order = placeOrder(address);
    navigate(`/orders/${order.id}`);
  };

  return (
    <section className="page-section checkout-layout">
      <div>
        <div className="page-heading"><h1>Checkout</h1><p>Where should the shops deliver your order?</p></div>
        <form className="form-card" onSubmit={submit}>
          <h2>Delivery address</h2>
          <label>Full name<input required value={address.name} onChange={(e) => update("name", e.target.value)} /></label>
          <label>Phone number<input required type="tel" value={address.phone} onChange={(e) => update("phone", e.target.value)} /></label>
          <label>Full address<textarea required value={address.address} onChange={(e) => update("address", e.target.value)} /></label>
          <div className="form-two-columns">
            <label>City<input required value={address.city} onChange={(e) => update("city", e.target.value)} /></label>
            <label>PIN code<input required value={address.pincode} onChange={(e) => update("pincode", e.target.value)} /></label>
          </div>
          <button type="submit" className="primary-button full-button">Place order</button>
        </form>
      </div>
      <aside className="order-summary">
        <h2>Your order</h2>
        {cart.map(({ product, quantity }) => <div key={product.id}><span>{product.name} × {quantity}</span><strong>₹{(product.price * quantity).toLocaleString("en-IN")}</strong></div>)}
        <div className="summary-total"><span>Total</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div>
        <p>Orders are sent to the respective shops. Delivery charges and final fulfilment are confirmed by each seller.</p>
      </aside>
    </section>
  );
}