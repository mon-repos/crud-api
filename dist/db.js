import { randomUUID } from "node:crypto";
const storage = [];
export function createProduct(productSpec) {
    let newProduct = {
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
export function findProductById(id) {
    return structuredClone(storage.find((product) => product.id === id));
}
export function findAllProducts() {
    return structuredClone(storage);
}
export function changeProduct(id, productSpec) {
    let targetIndex = storage.findIndex((product) => product.id === id);
    if (targetIndex < 0) {
        return undefined;
    }
    else {
        let changedProduct = {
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
export function deleteProduct(id) {
    let targetIndex = storage.findIndex((product) => product.id === id);
    if (targetIndex < 0) {
        return false;
    }
    else {
        storage.splice(targetIndex, 1);
        return true;
    }
}
