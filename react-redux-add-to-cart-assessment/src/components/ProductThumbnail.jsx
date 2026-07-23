import { ImageIcon } from "lucide-react";
import { getInitials } from "../utils/validation";

export default function ProductThumbnail({ product, size = "medium" }) {
  if (product.photo) {
    return (
      <img
        className={`product-thumbnail product-thumbnail--${size}`}
        src={product.photo}
        alt={product.productName}
      />
    );
  }

  return (
    <div
      className={`product-thumbnail product-thumbnail--${size} product-thumbnail--fallback`}
      aria-label={`${product.productName} placeholder`}
    >
      <span>{getInitials(product.productName)}</span>
      <ImageIcon size={13} aria-hidden="true" />
    </div>
  );
}
