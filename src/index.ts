import dotenv from "dotenv";
import { createServer } from "./fastify.js";
import * as db from "./db.js";
dotenv.config();

const port: number = Number(process.env.PORT) || 4000;

const fastify = await createServer();

await fastify.listen({ port, host: "0.0.0.0" });

/*
let newProductA = {
  name: "Продукт А",
  description: "Описание А",
  price: 300,
  category: "Продукты",
  inStock: true,
};

let newProductB = {
  name: "Продукт Б",
  description: "Описание Б",
  price: 500,
  category: "Продукты",
  inStock: true,
};


let x = db.createProduct(newProductA);
console.log("After A created: ", db.findAllProducts());
console.log("Create B: ", db.createProduct(newProductB));
console.log("After B created: ", db.findAllProducts());

newProductB.price = 800;
console.log("After initial B changed: ", db.findAllProducts());

console.log("Changing A : ", db.changeProduct(x.id, newProductB));
console.log("After A changed: ", db.findAllProducts());

console.log("delete А: ", db.deleteProduct(x.id));
console.log("After A deleted: ", db.findAllProducts());
console.log("again delete А: ", db.deleteProduct(x.id));
*/
