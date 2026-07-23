const PRODUCTS_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3001/products";

const readError = async (response) => {
  try {
    const body = await response.json();
    return body.message || `Request failed with status ${response.status}`;
  } catch {
    return `Request failed with status ${response.status}`;
  }
};

const request = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

export const getProducts = () => request(PRODUCTS_URL);

export const createProduct = (product) =>
  request(PRODUCTS_URL, {
    method: "POST",
    body: JSON.stringify(product),
  });

export const editProduct = (product) =>
  request(`${PRODUCTS_URL}/${encodeURIComponent(product.id)}`, {
    method: "PUT",
    body: JSON.stringify(product),
  });

export const removeProduct = (id) =>
  request(`${PRODUCTS_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
