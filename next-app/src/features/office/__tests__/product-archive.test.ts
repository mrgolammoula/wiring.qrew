import { describe, expect, it } from "vitest";
import { ecommerceController } from "../useEcommerceStore";

describe("product archive", () => {
  it("archives and restores a product while preserving its stock history", () => {
    const product = ecommerceController.getSnapshot().products.find((item) => !item.archived);
    if (!product) throw new Error("Expected an active seed product.");

    const productId = product.id;
    const stockHistory = ecommerceController
      .getSnapshot()
      .stockHistory.filter((item) => item.productId === productId);

    expect(ecommerceController.archiveProduct(productId).ok).toBe(true);
    expect(
      ecommerceController.getSnapshot().products.find((item) => item.id === productId)?.archived
    ).toBe(true);

    expect(ecommerceController.restoreProduct(productId).ok).toBe(true);
    expect(
      ecommerceController.getSnapshot().products.find((item) => item.id === productId)?.archived
    ).toBe(false);
    expect(
      ecommerceController
        .getSnapshot()
        .stockHistory.filter((item) => item.productId === productId)
    ).toEqual(stockHistory);
  });

  it("only permanently deletes archived products and preserves stock history", () => {
    const sku = `TEST-DEL-${Date.now()}`;
    const saved = ecommerceController.saveProduct(null, {
      name: "Archive delete test",
      sku,
      price: 10,
      category: "Other",
      image: null,
      description: "",
      minimum: 0,
      initialStock: 3,
    });
    expect(saved.ok).toBe(true);

    const product = ecommerceController.getSnapshot().products.find((item) => item.sku === sku);
    if (!product) throw new Error("Expected the test product to be saved.");
    const stockHistory = ecommerceController
      .getSnapshot()
      .stockHistory.filter((item) => item.productId === product.id);

    expect(ecommerceController.deleteArchivedProduct(product.id).ok).toBe(false);
    expect(ecommerceController.archiveProduct(product.id).ok).toBe(true);
    expect(ecommerceController.deleteArchivedProduct(product.id).ok).toBe(true);
    expect(
      ecommerceController.getSnapshot().products.some((item) => item.id === product.id)
    ).toBe(false);
    expect(
      ecommerceController
        .getSnapshot()
        .stockHistory.filter((item) => item.productId === product.id)
    ).toEqual(stockHistory);
  });

  it("blocks permanent deletion while an order still depends on the product", () => {
    const snapshot = ecommerceController.getSnapshot();
    const order = snapshot.orders.find(
      (item) => !item.stockDeducted && item.items.some((entry) => entry.productId)
    );
    if (!order) throw new Error("Expected a seed order with pending stock.");
    const productId = order.items.find((item) => item.productId)?.productId;
    if (!productId) throw new Error("Expected the order item to reference a product.");

    expect(ecommerceController.archiveProduct(productId).ok).toBe(true);
    const result = ecommerceController.deleteArchivedProduct(productId);
    expect(result.ok).toBe(false);
    expect(result.message).toContain(order.id);
    expect(
      ecommerceController.getSnapshot().products.some((item) => item.id === productId)
    ).toBe(true);
    expect(ecommerceController.restoreProduct(productId).ok).toBe(true);
  });
});
