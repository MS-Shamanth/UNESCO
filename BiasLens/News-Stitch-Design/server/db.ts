import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

// Database disabled for preview mode
// Uncomment and set DATABASE_URL environment variable to enable database features

// import { drizzle } from "drizzle-orm/neon-http";
// import { neon } from "@neondatabase/serverless";

// if (!process.env.DATABASE_URL) {
//   throw new Error(
//     "DATABASE_URL must be set. Did you remember to provision a database and set the URL in your environment variables?"
//   );
// }

// const sql = neon(process.env.DATABASE_URL!);
// export const db = drizzle(sql);

export const db = null; // Placeholder for preview mode