import { useState } from "react";
import type { Address } from "../types";

export default function Addresses() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "Kolkata", pincode: "" });

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    setAddresses((current) => [
      ...current,
      { ...form, id: Date.now(), isDefault: current.length === 0 },
    ]);
    setShowForm(false);
    setForm({ name: "", phone: "", address: "", city: "Kolkata", pincode: "" });
  };

  return (
    <section className="page-section">
      <div className="section-heading"><div><span className="eyebrow">Delivery details</span><h1>My addresses</h1></div><button className="primary-button" onClick={() => setShowForm(!showForm)}>Add address</button></div>
      {showForm && (
        <form className="form-card address-form" onSubmit={save}>
          <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Phone<input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label>Address<textarea required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
          <label>City<input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label>
          <label>PIN code<input required value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} /></label>
          <button className="primary-button" type="submit">Save address</button>
        </form>
      )}
      <div className="address-grid">
        {addresses.map((item) => (
          <article className="address-card" key={item.id}>
            <strong>{item.name}</strong><p>{item.address}, {item.city} - {item.pincode}</p><p>{item.phone}</p>
            {item.isDefault && <span className="product-tag">Default</span>}
            <button className="text-button" onClick={() => setAddresses((current) => current.filter((address) => address.id !== item.id))}>Remove</button>
          </article>
        ))}
      </div>
    </section>
  );
}