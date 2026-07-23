export const getToday = () => new Date().toISOString().split("T")[0];

export const validateProduct = (values) => {
  const errors = {};
  const name = values.productName.trim();
  const description = values.description.trim();
  const price = Number(values.price);
  const offerPrice = Number(values.offerPrice);
  const qty = Number(values.qty);

  if (!name) {
    errors.productName = "Product name is required.";
  } else if (name.length < 2) {
    errors.productName = "Use at least 2 characters.";
  } else if (name.length > 80) {
    errors.productName = "Use 80 characters or fewer.";
  }

  if (values.price === "") {
    errors.price = "Price is required.";
  } else if (!Number.isFinite(price) || price <= 0) {
    errors.price = "Price must be greater than 0.";
  }

  if (values.offerPrice === "") {
    errors.offerPrice = "Offer price is required.";
  } else if (!Number.isFinite(offerPrice) || offerPrice < 0) {
    errors.offerPrice = "Offer price cannot be negative.";
  } else if (Number.isFinite(price) && offerPrice > price) {
    errors.offerPrice = "Offer price cannot exceed the regular price.";
  }

  if (values.qty === "") {
    errors.qty = "Quantity is required.";
  } else if (!Number.isInteger(qty) || qty < 0) {
    errors.qty = "Quantity must be a whole number of 0 or more.";
  }

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length < 10) {
    errors.description = "Use at least 10 characters.";
  } else if (description.length > 500) {
    errors.description = "Use 500 characters or fewer.";
  }

  if (!values.addedDate) {
    errors.addedDate = "Added date is required.";
  } else if (Number.isNaN(new Date(`${values.addedDate}T00:00:00`).getTime())) {
    errors.addedDate = "Enter a valid date.";
  } else if (values.addedDate > getToday()) {
    errors.addedDate = "Added date cannot be in the future.";
  }

  return errors;
};

export const validatePhoto = (file) => {
  if (!file) return "";
  if (!file.type.startsWith("image/")) {
    return "Choose a valid image file.";
  }
  if (file.size > 1.5 * 1024 * 1024) {
    return "Image must be smaller than 1.5 MB.";
  }
  return "";
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

export const formatDate = (value) => {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
};

export const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "PR";
