import { describe, test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { FastifyInstance } from "fastify";
import { createServer } from "../src/fastify.js";

describe("Product APIs", () => {
  let fastify: FastifyInstance;
  let productId: string;

  before(async () => {
    fastify = await createServer();
    await fastify.ready();
  });

  after(async () => {
    await fastify.close();
  });

  test("New Product: POST /api/products -> 201", async () => {
    const response = await fastify.inject({
      method: "POST",
      url: "/api/products",
      payload: {
        name: "Product A",
        description: "Description A",
        price: 300,
        category: "Food",
        inStock: true,
      },
    });

    assert.equal(response.statusCode, 201);

    const body = response.json();

    assert.equal(body.name, "Product A");
    assert.equal(body.description, "Description A");
    assert.equal(body.price, 300);
    assert.equal(body.category, "Food");
    assert.equal(body.inStock, true);
    assert.ok(body.id);

    productId = body.id;
  });

  test("All products: GET /api/products -> 200", async () => {
    const response = await fastify.inject({
      method: "GET",
      url: "/api/products",
    });

    assert.equal(response.statusCode, 200);

    const body = response.json();

    assert.ok(Array.isArray(body));
    assert.ok(body.length > 0);
  });

  test("GET /api/products/:id -> 200", async () => {
    const response = await fastify.inject({
      method: "GET",
      url: `/api/products/${productId}`,
    });

    assert.equal(response.statusCode, 200);

    const body = response.json();

    assert.equal(body.id, productId);
    assert.equal(body.name, "Product A");
    assert.equal(body.description, "Description A");
    assert.equal(body.price, 300);
    assert.equal(body.category, "Food");
    assert.equal(body.inStock, true);
  });

  test("PUT /api/products/:id -> 200", async () => {
    const response = await fastify.inject({
      method: "PUT",
      url: `/api/products/${productId}`,
      payload: {
        name: "Product A updated",
        description: "Description A updated",
        price: 500,
        category: "Food",
        inStock: true,
      },
    });

    assert.equal(response.statusCode, 200);

    const body = response.json();
    assert.equal(body.id, productId);
    assert.equal(body.name, "Product A updated");
    assert.equal(body.description, "Description A updated");
    assert.equal(body.price, 500);
    assert.equal(body.category, "Food");
    assert.equal(body.inStock, true);
  });

  test("Delete product: DELETE /api/products/:id -> 204", async () => {
    const response = await fastify.inject({
      method: "DELETE",
      url: `/api/products/${productId}`,
    });

    assert.equal(response.statusCode, 204);
  });

  test("GET deleted product -> 404", async () => {
    const response = await fastify.inject({
      method: "GET",
      url: `/api/products/${productId}`,
    });

    assert.equal(response.statusCode, 404);
  });
});
