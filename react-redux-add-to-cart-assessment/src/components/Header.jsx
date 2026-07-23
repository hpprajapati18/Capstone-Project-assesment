import { Moon, PackageOpen, ShoppingBag, Sun } from "lucide-react";
import { useSelector } from "react-redux";
import { useUI } from "../context/UIContext";
import { selectCartCount } from "../features/cart/cartSlice";
import ApiStatusBadge from "./ApiStatusBadge";

export default function Header() {
  const cartCount = useSelector(selectCartCount);
  const { theme, toggleTheme, openCart } = useUI();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Stockly home">
          <span className="brand__mark">
            <PackageOpen size={22} strokeWidth={2.2} />
          </span>
          <span>
            <strong>Stockly</strong>
            <small>Product desk</small>
          </span>
        </a>

        <div className="header-actions">
          <ApiStatusBadge />
          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button className="cart-button" type="button" onClick={openCart}>
            <ShoppingBag size={18} />
            <span>Cart</span>
            <span className="cart-button__count" aria-label={`${cartCount} cart items`}>
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
