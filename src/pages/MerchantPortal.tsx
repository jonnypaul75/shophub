import { useMemo, useState } from "react";
import { Bell, Package, Plus, Video } from "lucide-react";
import { products, shops } from "../data/sampleData";
import type { Product, ShopVideo } from "../types";
import { useShop } from "../context/ShopContext";

export default function MerchantPortal() {
  const [shopId, setShopId] = useState(1);
  const [items, setItems] = useState<Product[]>(products);
  const [videos, setVideos] = useState<ShopVideo[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "", description: "", price: "", originalPrice: "", image: "", category: "Fashion", stock: "1",
  });
  const { orders } = useShop();

  const shop = shops.find((item) => item.id === shopId);
  const myProducts = useMemo(() => items.filter((item) => item.shopId === shopId), [items, shopId]);
  const myOrders = orders.filter((order) => order.sellerIds.includes(shopId));

  const saveProduct = (event: React.FormEvent) => {
    event.preventDefault();
    const product: Product = {
      id: Date.now(),
      shopId,
      name: form.name,
      description: form.description,
      price: Number(form.price),
      originalPrice: Number(form.originalPrice || form.price),
      image: form.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
      category: form.category,
      stock: Number(form.stock),
      featured: false,
    };
    setItems((current) => [product, ...current]);
    setForm({ name: "", description: "", price: "", originalPrice: "", image: "", category: shop?.category ?? "Fashion", stock: "1" });
    setShowForm(false);
  };

  const saveVideo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setVideos((current) => [...current, {
      id: Date.now(),
      shopId,
      title: String(data.get("title")),
      url: String(data.get("url")),
      type: data.get("type") as "reel" | "youtube",
    }]);
    event.currentTarget.reset();
  };

  return (
    <section className="page-section merchant-page">
      <div className="merchant-heading">
        <div><span className="eyebrow">Seller workspace</span><h1>Merchant portal</h1><p>Manage your shop, products, content and orders.</p></div>
        <select value={shopId} onChange={(e) => setShopId(Number(e.target.value))}>{shops.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
      </div>

      <div className="merchant-stats">
        <div><Package /><span>Products</span><strong>{myProducts.length}</strong></div>
        <div><Bell /><span>Orders for this shop</span><strong>{myOrders.length}</strong></div>
        <div><Video /><span>Uploaded videos</span><strong>{videos.filter((video) => video.shopId === shopId).length}</strong></div>
      </div>

      <div className="section-heading"><h2>Products</h2><button className="primary-button" onClick={() => setShowForm(!showForm)}><Plus size={17} /> Add product</button></div>

      {showForm && (
        <form className="form-card merchant-form" onSubmit={saveProduct}>
          <h3>Add a product</h3>
          <label>Product name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Description<textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <div className="form-two-columns">
            <label>Selling price (₹)<input required type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
            <label>MRP (₹)<input type="number" min="0" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} /></label>
          </div>
          <label>Product image URL<input type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></label>
          <label>Stock<input required type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
          <button className="primary-button">Save product</button>
        </form>
      )}

      <div className="merchant-product-list">
        {myProducts.map((product) => (
          <div key={product.id} className="merchant-product-row">
            <img src={product.image} alt={product.name} />
            <div><strong>{product.name}</strong><span>₹{product.price.toLocaleString("en-IN")} · Stock: {product.stock}</span></div>
          </div>
        ))}
      </div>

      <div className="section-heading"><h2>Orders and notifications</h2></div>
      {myOrders.length ? myOrders.map((order) => (
        <article className="merchant-order" key={order.id}>
          <div><strong>{order.id}</strong><span>{order.address.name} · {order.address.phone}</span></div>
          <strong>{order.status}</strong>
          <p>{order.items.filter((item) => item.product.shopId === shopId).map((item) => `${item.product.name} × ${item.quantity}`).join(", ")}</p>
          <p className="seller-note">You are responsible for confirming, packing and delivering these products in your own shop branding.</p>
        </article>
      )) : <div className="empty-state">No orders for this shop yet.</div>}

      <div className="section-heading"><h2>Reels and YouTube videos</h2></div>
      <form className="form-card" onSubmit={saveVideo}>
        <label>Video title<input name="title" required /></label>
        <label>Video URL<input name="url" type="url" required /></label>
        <label>Video type<select name="type"><option value="reel">Instagram Reel</option><option value="youtube">YouTube video</option></select></label>
        <button className="primary-button">Upload video link</button>
      </form>
      {videos.filter((video) => video.shopId === shopId).map((video) => (
        <a className="video-row" key={video.id} href={video.url} target="_blank" rel="noreferrer">{video.title} · {video.type}</a>
      ))}
    </section>
  );
}