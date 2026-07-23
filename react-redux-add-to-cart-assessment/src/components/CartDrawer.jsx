import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useUI } from "../context/UIContext";
import {
  clearCart,
  decrementCartItem,
  incrementCartItem,
  removeFromCart,
  selectCartItems,
  selectCartTotal,
} from "../features/cart/cartSlice";
import { formatCurrency } from "../utils/validation";
import ProductThumbnail from "./ProductThumbnail";

export default function CartDrawer() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const { isCartOpen, closeCart, showToast } = useUI();

  useEffect(() => {
    if (!isCartOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeCart();
    };

    document.body.classList.add("drawer-open");
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("drawer-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    showToast("Demo checkout ready — cart state is working.", "success");
  };

  return (
    <div className="drawer-layer" role="presentation">
      <button
        className="drawer-backdrop"
        type="button"
        onClick={closeCart}
        aria-label="Close cart"
      />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-drawer__header">
          <div>
            <span className="eyebrow">Redux cart</span>
            <h2 id="cart-title">Your cart</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
          >
            <X size={19} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span>
              <ShoppingBag size={30} />
            </span>
            <h3>Your cart is empty</h3>
            <p>Add an in-stock product from the inventory table.</p>
            <button className="button button--primary" type="button" onClick={closeCart}>
              Browse products
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <ProductThumbnail product={item} size="large" />
                  <div className="cart-item__content">
                    <div className="cart-item__top">
                      <div>
                        <h3>{item.productName}</h3>
                        <strong>{formatCurrency(item.offerPrice ?? item.price)}</strong>
                      </div>
                      <button
                        className="plain-icon-button plain-icon-button--danger"
                        type="button"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        aria-label={`Remove ${item.productName} from cart`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() => dispatch(decrementCartItem(item.id))}
                        aria-label={`Decrease ${item.productName} quantity`}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => dispatch(incrementCartItem(item.id))}
                        disabled={item.quantity >= item.maxQty}
                        aria-label={`Increase ${item.productName} quantity`}
                      >
                        <Plus size={14} />
                      </button>
                      <small>Max {item.maxQty}</small>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-summary">
              <div>
                <span>Subtotal</span>
                <strong>{formatCurrency(total)}</strong>
              </div>
              <p>Taxes and delivery are calculated at checkout.</p>
              <button className="button button--primary button--full" type="button" onClick={handleCheckout}>
                Continue to checkout
              </button>
              <button className="link-button link-button--center" type="button" onClick={() => dispatch(clearCart())}>
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
