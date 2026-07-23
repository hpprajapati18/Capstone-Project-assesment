import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      if (Number(product.qty) <= 0) return;

      const existing = state.items.find(
        (item) => String(item.id) === String(product.id),
      );

      if (existing) {
        existing.quantity = Math.min(
          existing.quantity + 1,
          Number(product.qty),
        );
        existing.maxQty = Number(product.qty);
        return;
      }

      state.items.push({
        id: product.id,
        productName: product.productName,
        photo: product.photo,
        price: Number(product.price),
        offerPrice: Number(product.offerPrice),
        maxQty: Number(product.qty),
        quantity: 1,
      });
    },
    incrementCartItem(state, action) {
      const item = state.items.find(
        (cartItem) => String(cartItem.id) === String(action.payload),
      );
      if (item && item.quantity < item.maxQty) {
        item.quantity += 1;
      }
    },
    decrementCartItem(state, action) {
      const index = state.items.findIndex(
        (cartItem) => String(cartItem.id) === String(action.payload),
      );
      if (index === -1) return;

      if (state.items[index].quantity === 1) {
        state.items.splice(index, 1);
      } else {
        state.items[index].quantity -= 1;
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(
        (item) => String(item.id) !== String(action.payload),
      );
    },
    syncCartProduct(state, action) {
      const product = action.payload;
      const item = state.items.find(
        (cartItem) => String(cartItem.id) === String(product.id),
      );

      if (!item) return;
      if (Number(product.qty) <= 0) {
        state.items = state.items.filter(
          (cartItem) => String(cartItem.id) !== String(product.id),
        );
        return;
      }

      item.productName = product.productName;
      item.photo = product.photo;
      item.price = Number(product.price);
      item.offerPrice = Number(product.offerPrice);
      item.maxQty = Number(product.qty);
      item.quantity = Math.min(item.quantity, item.maxQty);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  incrementCartItem,
  decrementCartItem,
  removeFromCart,
  syncCartProduct,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) =>
      total + (item.offerPrice ?? item.price) * item.quantity,
    0,
  );

export default cartSlice.reducer;
