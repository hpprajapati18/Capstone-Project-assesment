import { AlertCircle, ArrowDown, RefreshCw, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CartDrawer from "./components/CartDrawer";
import ConfirmDialog from "./components/ConfirmDialog";
import DashboardStats from "./components/DashboardStats";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import Toast from "./components/Toast";
import { useUI } from "./context/UIContext";
import { removeFromCart } from "./features/cart/cartSlice";
import {
  deleteProduct,
  fetchProducts,
  selectProductError,
  selectProducts,
  selectProductsStatus,
} from "./features/products/productSlice";

export default function App() {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductError);
  const { showToast } = useUI();
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleEdit = (product) => {
    setEditingProduct(product);
    window.setTimeout(() => {
      document.getElementById("product-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 0);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const product = deleteTarget;

    try {
      await dispatch(deleteProduct(product)).unwrap();
      dispatch(removeFromCart(product.id));
      if (String(editingProduct?.id) === String(product.id)) {
        setEditingProduct(null);
      }
      showToast(`${product.productName} deleted.`);
    } catch (deleteError) {
      showToast(String(deleteError), "error");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div id="top" className="app-shell">
      <Header />

      <main className="container main-content">
        <section className="hero">
          <div className="hero__copy">
            <span className="hero__badge">
              <Sparkles size={14} />
              Module 13 · Redux Toolkit
            </span>
            <h1>
              Inventory control,
              <span> without the clutter.</span>
            </h1>
            <p>
              Create, search, update, delete, and add products to a Redux-powered
              shopping cart—connected to a live REST API.
            </p>
            <a className="hero__link" href="#product-form">
              Manage products
              <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero__art" aria-hidden="true">
            <div className="orbit orbit--one" />
            <div className="orbit orbit--two" />
            <div className="hero__tile hero__tile--back">
              <span />
              <span />
              <span />
            </div>
            <div className="hero__tile hero__tile--front">
              <small>Inventory health</small>
              <strong>{products.length ? "Ready to sell" : "Add products"}</strong>
              <div className="health-bar">
                <span />
              </div>
              <p>{products.length} products synced</p>
            </div>
          </div>
        </section>

        <DashboardStats products={products} />

        {error && status === "failed" && (
          <div className="error-banner" role="alert">
            <AlertCircle size={19} />
            <div>
              <strong>Could not connect to the product API</strong>
              <span>
                Start the JSON server with <code>npm run server</code>, then try
                again.
              </span>
            </div>
            <button
              className="button button--secondary button--small"
              type="button"
              onClick={() => dispatch(fetchProducts())}
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        )}

        <div className="workspace-grid">
          <ProductForm
            editingProduct={editingProduct}
            onCancelEdit={() => setEditingProduct(null)}
          />
          <ProductTable
            products={products}
            status={status}
            onEdit={handleEdit}
            onRequestDelete={setDeleteTarget}
          />
        </div>
      </main>

      <footer className="site-footer">
        <div className="container">
          <span>Stockly Assessment</span>
          <span>React · Redux Toolkit · REST API</span>
        </div>
      </footer>

      <CartDrawer />
      <ConfirmDialog
        key={deleteTarget?.id || "closed"}
        product={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
      <Toast />
    </div>
  );
}
