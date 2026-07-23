import { describe, expect, it } from "vitest";
import reducer, {
  addToCart,
  decrementCartItem,
  incrementCartItem,
} from "./cartSlice";

const product = {
  id: 1,
  productName: "Test Product",
  price: 1200,
  offerPrice: 999,
  photo: "",
  qty: 2,
};

describe("cartSlice", () => {
  it("adds a product and increases its quantity", () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, addToCart(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it("does not exceed available stock", () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, incrementCartItem(product.id));
    state = reducer(state, incrementCartItem(product.id));

    expect(state.items[0].quantity).toBe(2);
  });

  it("removes an item when quantity one is decreased", () => {
    let state = reducer(undefined, addToCart(product));
    state = reducer(state, decrementCartItem(product.id));

    expect(state.items).toHaveLength(0);
  });
});
