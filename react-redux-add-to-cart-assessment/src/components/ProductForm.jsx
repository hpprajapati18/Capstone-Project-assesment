import { ImagePlus, LoaderCircle, PackagePlus, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useUI } from "../context/UIContext";
import { syncCartProduct } from "../features/cart/cartSlice";
import {
  addProduct,
  selectProductMutationStatus,
  updateProduct,
} from "../features/products/productSlice";
import {
  getToday,
  validatePhoto,
  validateProduct,
} from "../utils/validation";

const emptyForm = () => ({
  productName: "",
  price: "",
  offerPrice: "",
  photo: "",
  qty: "",
  description: "",
  addedDate: getToday(),
});

export default function ProductForm({ editingProduct, onCancelEdit }) {
  const dispatch = useDispatch();
  const mutationStatus = useSelector(selectProductMutationStatus);
  const { showToast } = useUI();
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [photoName, setPhotoName] = useState("");
  const fileInputRef = useRef(null);
  const isEditing = Boolean(editingProduct);
  const isSaving = mutationStatus === "saving";

  useEffect(() => {
    if (editingProduct) {
      setValues({
        productName: editingProduct.productName ?? "",
        price: String(editingProduct.price ?? ""),
        offerPrice: String(editingProduct.offerPrice ?? ""),
        photo: editingProduct.photo ?? "",
        qty: String(editingProduct.qty ?? ""),
        description: editingProduct.description ?? "",
        addedDate: editingProduct.addedDate || getToday(),
      });
      setPhotoName(editingProduct.photo ? "Current image" : "");
      setErrors({});
    } else {
      setValues(emptyForm());
      setPhotoName("");
      setErrors({});
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [editingProduct]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const photoError = validatePhoto(file);
    if (photoError) {
      setErrors((current) => ({ ...current, photo: photoError }));
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setValues((current) => ({ ...current, photo: reader.result }));
      setPhotoName(file.name);
      setErrors((current) => ({ ...current, photo: "" }));
    };
    reader.onerror = () => {
      setErrors((current) => ({
        ...current,
        photo: "The image could not be read.",
      }));
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setValues(emptyForm());
    setErrors({});
    setPhotoName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateProduct(values);

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      showToast("Please correct the highlighted fields.", "error");
      return;
    }

    const payload = {
      ...(editingProduct ? { id: editingProduct.id } : {}),
      productName: values.productName.trim(),
      price: Number(values.price),
      offerPrice: Number(values.offerPrice),
      photo: values.photo,
      qty: Number(values.qty),
      description: values.description.trim(),
      addedDate: values.addedDate,
    };

    try {
      const savedProduct = await dispatch(
        editingProduct ? updateProduct(payload) : addProduct(payload),
      ).unwrap();

      if (editingProduct) {
        dispatch(syncCartProduct(savedProduct));
        showToast(`${savedProduct.productName} updated.`);
        handleCancel();
      } else {
        showToast(`${savedProduct.productName} added to inventory.`);
        resetForm();
      }
    } catch (error) {
      showToast(String(error), "error");
    }
  };

  return (
    <section className="panel form-panel" id="product-form">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">{isEditing ? "Edit mode" : "Catalogue"}</span>
          <h2>{isEditing ? "Update product" : "Add a new product"}</h2>
          <p>
            {isEditing
              ? "Make changes and save them to the REST API."
              : "Add product details to your inventory."}
          </p>
        </div>
        {isEditing && (
          <button
            className="icon-button icon-button--small"
            type="button"
            onClick={handleCancel}
            aria-label="Cancel editing"
          >
            <X size={17} />
          </button>
        )}
      </div>

      <form className="product-form" onSubmit={handleSubmit} noValidate>
        <div className="field field--full">
          <label htmlFor="productName">Product name</label>
          <input
            id="productName"
            name="productName"
            type="text"
            value={values.productName}
            onChange={updateField}
            placeholder="e.g. Aero Wireless Headphones"
            aria-invalid={Boolean(errors.productName)}
          />
          {errors.productName && <small className="field-error">{errors.productName}</small>}
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="price">Regular price (₹)</label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={values.price}
              onChange={updateField}
              placeholder="7499"
              aria-invalid={Boolean(errors.price)}
            />
            {errors.price && <small className="field-error">{errors.price}</small>}
          </div>
          <div className="field">
            <label htmlFor="offerPrice">Offer price (₹)</label>
            <input
              id="offerPrice"
              name="offerPrice"
              type="number"
              min="0"
              step="0.01"
              value={values.offerPrice}
              onChange={updateField}
              placeholder="5999"
              aria-invalid={Boolean(errors.offerPrice)}
            />
            {errors.offerPrice && (
              <small className="field-error">{errors.offerPrice}</small>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="qty">Quantity</label>
            <input
              id="qty"
              name="qty"
              type="number"
              min="0"
              step="1"
              value={values.qty}
              onChange={updateField}
              placeholder="10"
              aria-invalid={Boolean(errors.qty)}
            />
            {errors.qty && <small className="field-error">{errors.qty}</small>}
          </div>
          <div className="field">
            <label htmlFor="addedDate">Added date</label>
            <input
              id="addedDate"
              name="addedDate"
              type="date"
              max={getToday()}
              value={values.addedDate}
              onChange={updateField}
              aria-invalid={Boolean(errors.addedDate)}
            />
            {errors.addedDate && (
              <small className="field-error">{errors.addedDate}</small>
            )}
          </div>
        </div>

        <div className="field field--full">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={values.description}
            onChange={updateField}
            placeholder="Describe the product, its main features, and its use."
            aria-invalid={Boolean(errors.description)}
          />
          <div className="field-meta">
            {errors.description ? (
              <small className="field-error">{errors.description}</small>
            ) : (
              <small>Minimum 10 characters</small>
            )}
            <small>{values.description.length}/500</small>
          </div>
        </div>

        <div className="field field--full">
          <label>Product photo</label>
          <label className={`photo-upload ${values.photo ? "photo-upload--filled" : ""}`}>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhoto}
            />
            {values.photo ? (
              <img src={values.photo} alt="Selected product preview" />
            ) : (
              <span className="photo-upload__icon">
                <ImagePlus size={22} />
              </span>
            )}
            <span>
              <strong>{photoName || "Choose product image"}</strong>
              <small>PNG, JPG or WEBP — maximum 1.5 MB</small>
            </span>
          </label>
          {errors.photo && <small className="field-error">{errors.photo}</small>}
        </div>

        <div className="form-actions">
          <button className="button button--primary" type="submit" disabled={isSaving}>
            {isSaving ? (
              <LoaderCircle className="spin" size={18} />
            ) : (
              <PackagePlus size={18} />
            )}
            {isSaving
              ? "Saving..."
              : isEditing
                ? "Save changes"
                : "Add product"}
          </button>
          <button
            className="button button--secondary"
            type="button"
            onClick={isEditing ? handleCancel : resetForm}
          >
            <RotateCcw size={17} />
            {isEditing ? "Cancel" : "Reset"}
          </button>
        </div>
      </form>
    </section>
  );
}
