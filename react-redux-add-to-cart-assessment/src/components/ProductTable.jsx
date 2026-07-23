import {
  ArrowUpDown,
  Edit3,
  PackageSearch,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { useUI } from "../context/UIContext";
import { addToCart } from "../features/cart/cartSlice";
import { formatCurrency, formatDate } from "../utils/validation";
import ProductThumbnail from "./ProductThumbnail";

const filterProducts = (products, search, stockFilter, sortBy) => {
  const query = search.trim().toLowerCase();
  const result = products.filter((product) => {
    const matchesName = String(product.productName || "")
      .toLowerCase()
      .includes(query);
    const qty = Number(product.qty);
    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "in-stock" && qty > 0) ||
      (stockFilter === "low-stock" && qty > 0 && qty <= 5) ||
      (stockFilter === "out-of-stock" && qty === 0);
    return matchesName && matchesStock;
  });

  return result.sort((a, b) => {
    if (sortBy === "name") return a.productName.localeCompare(b.productName);
    if (sortBy === "price-low") return Number(a.offerPrice) - Number(b.offerPrice);
    if (sortBy === "price-high") return Number(b.offerPrice) - Number(a.offerPrice);
    if (sortBy === "stock") return Number(b.qty) - Number(a.qty);
    return new Date(b.addedDate) - new Date(a.addedDate);
  });
};

export default function ProductTable({
  products,
  status,
  onEdit,
  onRequestDelete,
}) {
  const dispatch = useDispatch();
  const { showToast, openCart } = useUI();
  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const visibleProducts = useMemo(
    () => filterProducts(products, search, stockFilter, sortBy),
    [products, search, stockFilter, sortBy],
  );

  const hasFilters = search || stockFilter !== "all";

  const clearFilters = () => {
    setSearch("");
    setStockFilter("all");
    setSortBy("newest");
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    showToast(`${product.productName} added to cart.`);
  };

  return (
    <section className="panel inventory-panel">
      <div className="panel-heading inventory-heading">
        <div>
          <span className="eyebrow">Inventory</span>
          <h2>Product records</h2>
          <p>
            {products.length} {products.length === 1 ? "record" : "records"} in the REST API
          </p>
        </div>
      </div>

      <div className="table-toolbar">
        <label className="search-box">
          <Search size={17} />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by product name..."
            aria-label="Search products by name"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </label>

        <label className="select-control">
          <SlidersHorizontal size={16} />
          <select
            value={stockFilter}
            onChange={(event) => setStockFilter(event.target.value)}
            aria-label="Filter by stock"
          >
            <option value="all">All stock</option>
            <option value="in-stock">In stock</option>
            <option value="low-stock">Low stock</option>
            <option value="out-of-stock">Out of stock</option>
          </select>
        </label>

        <label className="select-control">
          <ArrowUpDown size={16} />
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            aria-label="Sort products"
          >
            <option value="newest">Newest first</option>
            <option value="name">Name A–Z</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="stock">Highest stock</option>
          </select>
        </label>
      </div>

      <div className="table-shell">
        <table className="product-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Added</th>
              <th>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {status === "loading" &&
              Array.from({ length: 4 }).map((_, index) => (
                <tr className="skeleton-row" key={index}>
                  <td colSpan="5">
                    <span />
                  </td>
                </tr>
              ))}

            {status !== "loading" &&
              visibleProducts.map((product) => {
                const qty = Number(product.qty);
                const stockTone =
                  qty === 0 ? "out" : qty <= 5 ? "low" : "good";

                return (
                  <tr key={product.id}>
                    <td data-label="Product">
                      <div className="product-cell">
                        <ProductThumbnail product={product} />
                        <div>
                          <strong>{product.productName}</strong>
                          <small title={product.description}>
                            {product.description}
                          </small>
                        </div>
                      </div>
                    </td>
                    <td data-label="Price">
                      <div className="price-cell">
                        <strong>{formatCurrency(product.offerPrice)}</strong>
                        {Number(product.offerPrice) < Number(product.price) && (
                          <del>{formatCurrency(product.price)}</del>
                        )}
                      </div>
                    </td>
                    <td data-label="Stock">
                      <span className={`stock-badge stock-badge--${stockTone}`}>
                        {qty === 0 ? "Out of stock" : `${qty} units`}
                      </span>
                    </td>
                    <td data-label="Added">
                      <span className="date-cell">{formatDate(product.addedDate)}</span>
                    </td>
                    <td data-label="Actions">
                      <div className="row-actions">
                        <button
                          className="table-action table-action--cart"
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          disabled={qty === 0}
                          title={qty === 0 ? "Out of stock" : "Add to cart"}
                          aria-label={`Add ${product.productName} to cart`}
                        >
                          <ShoppingCart size={16} />
                        </button>
                        <button
                          className="table-action"
                          type="button"
                          onClick={() => onEdit(product)}
                          title="Edit product"
                          aria-label={`Edit ${product.productName}`}
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          className="table-action table-action--danger"
                          type="button"
                          onClick={() => onRequestDelete(product)}
                          title="Delete product"
                          aria-label={`Delete ${product.productName}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>

        {status !== "loading" && visibleProducts.length === 0 && (
          <div className="empty-state">
            <span className="empty-state__icon">
              <PackageSearch size={28} />
            </span>
            <h3>No records found</h3>
            <p>
              {products.length === 0
                ? "Add your first product with the form."
                : "Try changing your search or stock filter."}
            </p>
            {hasFilters && (
              <button className="button button--secondary button--small" type="button" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>

      {visibleProducts.length > 0 && (
        <div className="table-footer">
          <span>
            Showing {visibleProducts.length} of {products.length}
          </span>
          <button className="link-button" type="button" onClick={openCart}>
            View shopping cart
            <ShoppingCart size={15} />
          </button>
        </div>
      )}
    </section>
  );
}
