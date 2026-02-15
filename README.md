# Product API

## Tech Stack
Built with **Node.js**, **TypeScript**, and **Prisma ORM** connected to a SQLite database. Express.js handles routing, Zod provides request validation, and CORS is enabled for frontend integration. API documentation is served via Swagger UI.

## How to Run

```bash
npm install
npx prisma migrate dev
npm run seed
npm run dev
```

The server starts at `http://localhost:3000` and Swagger docs are available at `http://localhost:3000/api-docs`.

## Sample Requests

```bash
# Get all products
curl http://localhost:3000/products

# Filter by category
curl "http://localhost:3000/products?category=Apparel"

# Get product by ID
curl http://localhost:3000/products/1

# Create a product
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Baseball Cap", "price": 19.99, "category": "Apparel", "image": "https://example.com/cap.jpg", "variants": ["S", "M", "L"], "inStock": true}'
```
