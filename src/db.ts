import { randomUUID } from "node:crypto";
import type { Product, ProductSpec } from "./types.js";

const storage: Product[] = [];

export function createProduct(productSpec: ProductSpec): Product {
  let newProduct: Product = {
    id: randomUUID(),
    name: productSpec.name,
    description: productSpec.description,
    price: productSpec.price,
    category: productSpec.category,
    inStock: productSpec.inStock,
  };
  storage.push(newProduct);
  return structuredClone(newProduct);
}

export function findProductById(id: string): Product | undefined {
  return structuredClone(storage.find((product) => product.id === id));
}

export function findAllProducts(): Product[] {
  return structuredClone(storage);
}

export function changeProduct(
  id: string,
  productSpec: ProductSpec,
): Product | undefined {
  let targetIndex = storage.findIndex((product) => product.id === id);
  if (targetIndex < 0) {
    return undefined;
  } else {
    let changedProduct: Product = {
      id: storage[targetIndex].id,
      name: productSpec.name,
      description: productSpec.description,
      price: productSpec.price,
      category: productSpec.category,
      inStock: productSpec.inStock,
    };
    storage[targetIndex] = changedProduct;
    return structuredClone(changedProduct);
  }
}

export function deleteProduct(id: string): boolean {
  let targetIndex = storage.findIndex((product) => product.id === id);
  if (targetIndex < 0) {
    return false;
  } else {
    storage.splice(targetIndex, 1);
    return true;
  }
}
