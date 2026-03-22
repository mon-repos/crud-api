CRUD API

Installation

1. Install dependencies:
   npm install

2. Create a .env file in the root of the project and add:
   PORT=4000

(see .env.example or just rename it into .env)

Running the application

- Development mode:
  npm run start:dev

- Production mode (this command builds the project and starts the compiled application):
  npm run start:prod

- Running tests:
  npm test

Using the application

- The application will be available at: http://localhost:4000

- After starting the application, Swagger will be available at: http://localhost:4000/docs

Available endpoints:
POST /api/products - create a product
GET /api/products - get all products
GET /api/products/:productId - get a product by id
PUT /api/products/:productId - update a product by id
DELETE /api/products/:productId - delete a product by id

Example request body for creating or updating a product:

{
"name": "Product A",
"description": "Description A",
"price": 300,
"category": "Food",
"inStock": true
}
