import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createProduct,
  editProduct,
  getProducts,
  removeProduct,
} from "../../services/productApi";

const getMessage = (error, fallback) => error?.message || fallback;

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      return await getProducts();
    } catch (error) {
      return rejectWithValue(
        getMessage(error, "Unable to load products from the API."),
      );
    }
  },
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (product, { rejectWithValue }) => {
    try {
      return await createProduct(product);
    } catch (error) {
      return rejectWithValue(
        getMessage(error, "Unable to create the product."),
      );
    }
  },
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async (product, { rejectWithValue }) => {
    try {
      return await editProduct(product);
    } catch (error) {
      return rejectWithValue(
        getMessage(error, "Unable to update the product."),
      );
    }
  },
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (product, { rejectWithValue }) => {
    try {
      await removeProduct(product.id);
      return product.id;
    } catch (error) {
      return rejectWithValue(
        getMessage(error, "Unable to delete the product."),
      );
    }
  },
);

const initialState = {
  items: [],
  status: "idle",
  mutationStatus: "idle",
  error: null,
  pendingDeletes: {},
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearProductError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Products could not be loaded.";
      })
      .addCase(addProduct.pending, (state) => {
        state.mutationStatus = "saving";
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.items.unshift(action.payload);
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload || "Product could not be created.";
      })
      .addCase(updateProduct.pending, (state) => {
        state.mutationStatus = "saving";
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        const index = state.items.findIndex(
          (product) => String(product.id) === String(action.payload.id),
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload || "Product could not be updated.";
      })
      .addCase(deleteProduct.pending, (state, action) => {
        const product = action.meta.arg;
        const index = state.items.findIndex(
          (item) => String(item.id) === String(product.id),
        );

        state.mutationStatus = "deleting";
        state.error = null;

        if (index !== -1) {
          state.pendingDeletes[String(product.id)] = { product, index };
          state.items.splice(index, 1);
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        delete state.pendingDeletes[String(action.payload)];
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        const product = action.meta.arg;
        const deleted = state.pendingDeletes[String(product.id)];

        state.mutationStatus = "failed";
        state.error = action.payload || "Product could not be deleted.";

        if (deleted) {
          state.items.splice(deleted.index, 0, deleted.product);
          delete state.pendingDeletes[String(product.id)];
        }
      });
  },
});

export const { clearProductError } = productSlice.actions;

export const selectProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductMutationStatus = (state) =>
  state.products.mutationStatus;
export const selectProductError = (state) => state.products.error;

export default productSlice.reducer;
