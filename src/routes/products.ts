import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod/v4";

const router = Router();
const prisma = new PrismaClient();

// Validation schema for creating a product
const createProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.number().positive("Price must be a positive number"),
  category: z.string().min(1, "Category is required"),
  image: z.string().url("Image must be a valid URL"),
  variants: z.array(z.string()).min(1, "At least one variant is required"),
  inStock: z.boolean().optional().default(true),
});

// Format product for API response
function formatProduct(product: any) {
  return {
    id: String(product.id),
    name: product.name,
    price: product.price,
    category: product.category,
    image: product.image,
    variants: JSON.parse(product.variants),
    inStock: product.inStock,
    createdAt: product.createdAt,
  };
}

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     description: Returns a list of all products. Optionally filter by category.
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter products by category (e.g. Apparel, Electronics, Footwear)
 *     responses:
 *       200:
 *         description: A list of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get("/", async (req: Request, res: Response) => {
  const { category } = req.query;

  const products = await prisma.product.findMany({
    where: category
      ? { category: { equals: String(category) } }
      : undefined,
    orderBy: { createdAt: "desc" },
  });

  res.json(products.map(formatProduct));
});

/**
 * @swagger
 * /products/categories:
 *   get:
 *     summary: Get all categories
 *     description: Returns a list of distinct product categories.
 *     responses:
 *       200:
 *         description: A list of category strings
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *               example: ["Apparel", "Footwear", "Electronics"]
 */
router.get("/categories", async (_req: Request, res: Response) => {
  const products = await prisma.product.findMany({
    select: { category: true },
    distinct: ["category"],
    orderBy: { category: "asc" },
  });

  res.json(products.map((p) => p.category));
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     description: Returns a single product by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The product ID
 *     responses:
 *       200:
 *         description: A single product
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Invalid product ID
 *       404:
 *         description: Product not found
 */
router.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid product ID" });
    return;
  }

  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(formatProduct(product));
});

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a new product
 *     description: Add a new product with validation.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProduct'
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 */
router.post("/", async (req: Request, res: Response) => {
  const result = createProductSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ errors: result.error.issues });
    return;
  }

  const { variants, ...rest } = result.data;
  const product = await prisma.product.create({
    data: { ...rest, variants: JSON.stringify(variants) },
  });

  res.status(201).json(formatProduct(product));
});

export default router;
