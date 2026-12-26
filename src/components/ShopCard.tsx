import { Link } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import type { Shop } from "../types";

export default function ShopCard({ shop }: { shop: Shop }) {
  return (
    <Link to={`/shop/${shop.id}`} className="shop-card">
      <img src={shop.banner} alt={shop.name} className="shop-card-banner" />
      <div className="shop-card-content">
        <img src={shop.logo} alt="" className="shop-logo" />
        <div>
          <h3>{shop.name}</h3>
          <p>{shop.category}</p>
          <div className="shop-meta">
            <span><Star size={14} fill="currentColor" /> {shop.rating}</span>
            <span><MapPin size={14} /> {shop.location}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}