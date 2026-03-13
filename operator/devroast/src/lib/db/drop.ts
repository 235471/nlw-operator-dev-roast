import { sql } from "drizzle-orm";
import { db } from "./index";

async function main() {
  console.log("Dropping tables...");
  await db.execute(sql`DROP SCHEMA public CASCADE; CREATE SCHEMA public;`);
  console.log("Done.");
  process.exit(0);
}
main();
