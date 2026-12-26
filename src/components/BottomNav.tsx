import { Home, Grid2X2, Store, Heart, ShoppingCart } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function BottomNav() {
  const { cart } = useShop();
  const count = cart.reduce((n, item) => n + item.quantity, 0);

  const links = [
    { to: "/", label: "Home", icon: Home, end: true },
    { to: "/categories", label: "Categories", icon: Grid2X2 },
    { to: "/shops", label: "Shops", icon: Store },
    { to: "/wishlist", label: "Wishlist", icon: Heart },
    { to: "/cart", label: "Cart", icon: ShoppingCart },
  ];

  return (
    <nav className="bottom-nav">
      {links.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end}>
          <span className="bottom-icon">
            <Icon size={21} />
            {label === "Cart" && count > 0 && <small>{count}</small>}
          </span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}