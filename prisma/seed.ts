import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const stationery = await prisma.category.upsert({
    where: { name: "Stationery" },
    update: {},
    create: { name: "Stationery" },
  });

  const electronics = await prisma.category.upsert({
    where: { name: "Electronics" },
    update: {},
    create: { name: "Electronics" },
  });

  const products = [
    { name: "Ball Pen", sku: "STA-001", price: 10, quantity: 200, unit: "pcs", categoryId: stationery.id },
    { name: "Notebook A5", sku: "STA-002", price: 60, quantity: 80, unit: "pcs", categoryId: stationery.id },
    { name: "USB Mouse", sku: "ELE-001", price: 450, quantity: 25, unit: "pcs", categoryId: electronics.id },
    { name: "Glue Stick", sku: "MIS-001", price: 35, quantity: 50, unit: "pcs", categoryId: null },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: product,
    });
  }

  console.log("Seeding finished ✅");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });