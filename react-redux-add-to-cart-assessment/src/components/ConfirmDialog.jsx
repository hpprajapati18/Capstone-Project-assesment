import { AlertTriangle, LoaderCircle, X } from "lucide-react";
import { useState } from "react";

export default function ConfirmDialog({ product, onCancel, onConfirm }) {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!product) return null;

  const handleConfirm = async () => {
    setIsDeleting(true);
    await onConfirm();
  };

  return (
    <div className="modal-layer" role="presentation">
      <button
        className="modal-backdrop"
        type="button"
        onClick={isDeleting ? undefined : onCancel}
        aria-label="Cancel delete"
      />
      <section
        className="confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
      >
        <button
          className="icon-button icon-button--small confirm-dialog__close"
          type="button"
          onClick={onCancel}
          disabled={isDeleting}
          aria-label="Close confirmation"
        >
          <X size={16} />
        </button>
        <span className="confirm-dialog__icon">
          <AlertTriangle size={24} />
        </span>
        <h2 id="delete-title">Delete this product?</h2>
        <p id="delete-description">
          <strong>{product.productName}</strong> will be permanently removed from
          the API and the inventory table.
        </p>
        <div className="confirm-dialog__actions">
          <button
            className="button button--secondary"
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Keep product
          </button>
          <button
            className="button button--danger"
            type="button"
            onClick={handleConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? <LoaderCircle className="spin" size={17} /> : <Trash2Icon />}
            {isDeleting ? "Deleting..." : "Delete product"}
          </button>
        </div>
      </section>
    </div>
  );
}

function Trash2Icon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v5M14 11v5" />
    </svg>
  );
}
