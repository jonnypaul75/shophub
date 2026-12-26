import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useShop();

  if (!cart.length) {
    return <div className="empty-state"><h2>Your cart is empty</h2><p>Discover products from our selected shops.</p><Link to="/products" className="primary-button">Explore products</Link></div>;
  }

  return (
    <section className="page-section">
      <div className="page-heading"><h1>Your shopping cart</h1></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(({ product, quantity }) => (
            <div className="cart-item" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="cart-item-info">
                <h3>{product.name}</h3>
                <p>₹{product.price.toLocaleString("en-IN")}</p>
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(product.id, quantity - 1)}><Minus size={15} /></button>
                  <span>{quantity}</span>
                  <button onClick={() => updateQuantity(product.id, quantity + 1)}><Plus size={15} /></button>
                </div>
              </div>
              <button className="remove-button" onClick={() => removeFromCart(product.id)} aria-label="Remove item"><Trash2 /></button>
            </div>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div><span>Subtotal</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div>
          <div><span>Delivery</span><strong>Calculated by seller</strong></div>
          <div className="summary-total"><span>Total</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div>
          <Link to="/checkout" className="primary-button full-button">Proceed to checkout</Link>
          <p>Each shop will confirm and fulfil its own part of your order.</p>
        </aside>
      </div>
    </section>
  );
}