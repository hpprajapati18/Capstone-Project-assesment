import { describe, expect, it } from "vitest";
import { validateProduct } from "./validation";

const validProduct = {
  productName: "Test Product",
  price: "1000",
  offerPrice: "850",
  qty: "5",
  description: "A useful product description.",
  addedDate: "2026-07-20",
};

describe("validateProduct", () => {
  it("accepts a valid product", () => {
    expect(validateProduct(validProduct)).toEqual({});
  });

  it("rejects an offer price above the regular price", () => {
    const errors = validateProduct({
      ...validProduct,
      offerPrice: "1200",
    });
    expect(errors.offerPrice).toMatch(/cannot exceed/i);
  });

  it("requires a whole, non-negative quantity", () => {
    const errors = validateProduct({ ...validProduct, qty: "2.5" });
    expect(errors.qty).toMatch(/whole number/i);
  });
});
