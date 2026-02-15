import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    name: "Classic White T-Shirt",
    price: 29.99,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    variants: JSON.stringify(["S", "M", "L", "XL"]),
    inStock: true,
  },
  {
    name: "Slim Fit Jeans",
    price: 59.99,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    variants: JSON.stringify(["28", "30", "32", "34", "36"]),
    inStock: true,
  },
  {
    name: "Running Sneakers",
    price: 89.99,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    variants: JSON.stringify(["US 7", "US 8", "US 9", "US 10", "US 11"]),
    inStock: true,
  },
  {
    name: "Leather Wallet",
    price: 34.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
    variants: JSON.stringify(["Brown", "Black"]),
    inStock: false,
  },
  {
    name: "Wireless Headphones",
    price: 149.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    variants: JSON.stringify(["Black", "White", "Navy"]),
    inStock: true,
  },
  {
    name: "Yoga Mat",
    price: 39.99,
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400",
    variants: JSON.stringify(["4mm", "6mm", "8mm"]),
    inStock: true,
  },
  {
    name: "Stainless Steel Water Bottle",
    price: 24.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
    variants: JSON.stringify(["500ml", "750ml", "1L"]),
    inStock: false,
  },
  {
    name: "Hooded Sweatshirt",
    price: 49.99,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
    variants: JSON.stringify(["S", "M", "L", "XL", "XXL"]),
    inStock: true,
  },
];

async function main() {
  console.log("Seeding database...");

  // Clear existing products
  await prisma.product.deleteMany();

  // Insert seed data
  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
