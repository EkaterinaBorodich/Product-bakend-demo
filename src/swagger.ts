import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Product API",
      version: "1.0.0",
      description: "A RESTful API for managing products",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
    ],
    components: {
      schemas: {
        Product: {
          type: "object",
          properties: {
            id: { type: "string", example: "1" },
            name: { type: "string", example: "Classic White T-Shirt" },
            price: { type: "number", format: "float", example: 29.99 },
            category: { type: "string", example: "Apparel" },
            image: {
              type: "string",
              format: "uri",
              example: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
            },
            variants: {
              type: "array",
              items: { type: "string" },
              example: ["S", "M", "L", "XL"],
            },
            inStock: { type: "boolean", example: true },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2026-02-15T12:00:00.000Z",
            },
          },
        },
        CreateProduct: {
          type: "object",
          required: ["name", "price", "category", "image", "variants"],
          properties: {
            name: { type: "string", minLength: 1, example: "Baseball Cap" },
            price: {
              type: "number",
              exclusiveMinimum: 0,
              example: 19.99,
            },
            category: { type: "string", minLength: 1, example: "Apparel" },
            image: {
              type: "string",
              format: "uri",
              example: "https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=400",
            },
            variants: {
              type: "array",
              items: { type: "string" },
              example: ["One Size"],
            },
            inStock: {
              type: "boolean",
              default: true,
              example: true,
            },
          },
        },
        ValidationError: {
          type: "object",
          properties: {
            errors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  path: {
                    type: "array",
                    items: { type: "string" },
                  },
                  message: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
