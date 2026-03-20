import Fastify, { FastifyError } from "fastify";
import * as db from "./db.js";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import type { ProductSpec } from "./types.js";

export async function createServer() {
  const fastify = Fastify({
    logger: true,
  });

  await fastify.register(swagger, {
    openapi: {
      info: {
        title: "Products API",
        description: "CRUD API for products",
        version: "1.0.0",
      },
    },
  });

  await fastify.register(swaggerUi, {
    routePrefix: "/docs",
  });

  fastify.route({
    method: "PUT",
    url: "/api/products/:productId",
    schema: {
      params: {
        type: "object",
        required: ["productId"],
        properties: {
          productId: { type: "string", format: "uuid" },
        },
      },
      body: {
        type: "object",
        required: ["name", "description", "price", "category", "inStock"],
        properties: {
          name: { type: "string" },
          description: { type: "string" },
          price: { type: "number", exclusiveMinimum: 0 },
          category: { type: "string" },
          inStock: { type: "boolean" },
        },
        additionalProperties: false,
      },
      response: {
        200: {
          type: "object",
          required: [
            "id",
            "name",
            "description",
            "price",
            "category",
            "inStock",
          ],
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            description: { type: "string" },
            price: { type: "number" },
            category: { type: "string" },
            inStock: { type: "boolean" },
          },
        },
        404: {
          type: "object",
          properties: {
            message: { type: "string" },
          },
        },
      },
    },
    handler: function (request, reply) {
      //const productId = request.params.productId;
      const productId = (request.params as { productId: string }).productId;
      const productSpec = request.body as ProductSpec;

      const updatedProduct = db.changeProduct(productId, productSpec);

      if (updatedProduct === undefined) {
        return reply.code(404).send({ message: "Product not found" });
      }

      return reply.code(200).send(updatedProduct);
    },
  });

  fastify.route({
    method: "POST",
    url: "/api/products",
    schema: {
      body: {
        type: "object",
        required: ["name", "description", "price", "category", "inStock"],
        properties: {
          name: { type: "string" },
          description: { type: "string" },
          price: { type: "number", exclusiveMinimum: 0 },
          category: { type: "string" },
          inStock: { type: "boolean" },
        },
        additionalProperties: false,
      },
      response: {
        201: {
          type: "object",
          required: [
            "id",
            "name",
            "description",
            "price",
            "category",
            "inStock",
          ],
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            description: { type: "string" },
            price: { type: "number" },
            category: { type: "string" },
            inStock: { type: "boolean" },
          },
        },
      },
    },
    handler: function (request, reply) {
      const productSpec = request.body as ProductSpec;

      const newProduct = db.createProduct(productSpec);

      return reply.code(201).send(newProduct);
    },
  });

  fastify.route({
    method: "GET",
    url: "/api/products/:productId",
    schema: {
      params: {
        type: "object",
        required: ["productId"],
        properties: {
          productId: { type: "string", format: "uuid" },
        },
      },

      response: {
        200: {
          type: "object",
          required: [
            "id",
            "name",
            "description",
            "price",
            "category",
            "inStock",
          ],
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            description: { type: "string" },
            price: { type: "number" },
            category: { type: "string" },
            inStock: { type: "boolean" },
          },
        },
        404: {
          type: "object",
          properties: {
            message: { type: "string" },
          },
        },
      },
    },
    handler: function (request, reply) {
      const productId = (request.params as { productId: string }).productId;

      const requestedProduct = db.findProductById(productId);

      if (requestedProduct === undefined) {
        return reply.code(404).send({ message: "Product not found" });
      }

      return reply.code(200).send(requestedProduct);
    },
  });

  fastify.route({
    method: "DELETE",
    url: "/api/products/:productId",
    schema: {
      params: {
        type: "object",
        required: ["productId"],
        properties: {
          productId: { type: "string", format: "uuid" },
        },
      },

      response: {
        204: {},
        404: {
          type: "object",
          properties: {
            message: { type: "string" },
          },
        },
      },
    },
    handler: function (request, reply) {
      const productId = (request.params as { productId: string }).productId;

      const isProductDeleted = db.deleteProduct(productId);

      if (isProductDeleted === false) {
        return reply.code(404).send({ message: "Product not found" });
      }

      return reply.code(204).send();
    },
  });

  fastify.route({
    method: "GET",
    url: "/api/products",
    schema: {
      response: {
        200: {
          type: "array",
          items: {
            type: "object",
            required: [
              "id",
              "name",
              "description",
              "price",
              "category",
              "inStock",
            ],
            properties: {
              id: { type: "string", format: "uuid" },
              name: { type: "string" },
              description: { type: "string" },
              price: { type: "number" },
              category: { type: "string" },
              inStock: { type: "boolean" },
            },
          },
        },
      },
    },
    handler: function (_, reply) {
      const productList = db.findAllProducts();

      return reply.code(200).send(productList);
    },
  });

  fastify.setErrorHandler((error: FastifyError, _, reply) => {
    if (error.validation) {
      return reply.code(400).send({
        message: error.message,
      });
    }

    if (error.statusCode) {
      return reply.code(error.statusCode).send({
        message: error.message,
      });
    }

    return reply.code(500).send({
      message: "Something went wrong",
    });
  });

  fastify.setNotFoundHandler(function (_, reply) {
    reply.code(404).send({
      statusCode: 404,
      error: "Not Found",
      message: "Wrong Request",
    });
  });

  return fastify;
}
