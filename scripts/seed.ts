import { pool } from "../lib/db";
import { ensureDatabaseTables, seedCatalogData } from "../lib/db/init";

async function seed() {
  await ensureDatabaseTables();
  const result = await seedCatalogData();
  console.log(
    `Seeded ${result.collectionsCount} collections, ${result.productsCount} products, and ${result.variantsCount} variants.`
  );
  await pool.end();
}

seed().catch(async (err) => {
  console.error("Database seed failed:", err);
  await pool.end();
  process.exit(1);
});
