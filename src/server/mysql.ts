import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";
import { imageSet, products as defaultProducts } from "@/data/products";

export interface ColumnSchema {
  name: string;
  definition: string;
  nullable?: boolean;
  typePrefix?: string;
}

export interface TableSchema {
  name: string;
  primaryKey: string;
  columns: ColumnSchema[];
}

/**
 * Declarative MySQL schema registry.
 * Add any new table or column here (or call `ensureTableSchema` at runtime) and
 * Laragon MySQL will automatically create missing tables and add/update columns.
 */
export const SCHEMA_TABLES: TableSchema[] = [
  {
    name: "products",
    primaryKey: "slug",
    columns: [
      { name: "slug", definition: "VARCHAR(120) NOT NULL", typePrefix: "varchar(120)" },
      { name: "title", definition: "VARCHAR(160) NOT NULL", typePrefix: "varchar(160)" },
      { name: "heading", definition: "VARCHAR(200) NOT NULL", typePrefix: "varchar(200)" },
      { name: "category", definition: "VARCHAR(160) NOT NULL", typePrefix: "varchar(160)" },
      { name: "description", definition: "TEXT NOT NULL", typePrefix: "text" },
      { name: "sizes_json", definition: "JSON NOT NULL", typePrefix: "json" },
      { name: "image", definition: "MEDIUMTEXT NOT NULL", typePrefix: "mediumtext" },
      { name: "alt", definition: "TEXT NOT NULL", typePrefix: "text" },
      {
        name: "created_at",
        definition: "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP",
        typePrefix: "timestamp",
      },
      {
        name: "updated_at",
        definition: "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP",
        typePrefix: "timestamp",
      },
    ],
  },
  {
    name: "infrastructure_assets",
    primaryKey: "id",
    columns: [
      { name: "id", definition: "VARCHAR(64) NOT NULL", typePrefix: "varchar(64)" },
      { name: "label", definition: "VARCHAR(200) NOT NULL", typePrefix: "varchar(200)" },
      { name: "category", definition: "VARCHAR(160) NOT NULL", typePrefix: "varchar(160)" },
      { name: "src", definition: "MEDIUMTEXT NOT NULL", typePrefix: "mediumtext" },
      { name: "alt", definition: "TEXT NOT NULL", typePrefix: "text" },
      {
        name: "status",
        definition: "VARCHAR(32) NOT NULL DEFAULT 'Active'",
        typePrefix: "varchar(32)",
      },
      {
        name: "created_at",
        definition: "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP",
        typePrefix: "timestamp",
      },
      {
        name: "updated_at",
        definition: "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP",
        typePrefix: "timestamp",
      },
    ],
  },
  {
    name: "enquiries",
    primaryKey: "id",
    columns: [
      { name: "id", definition: "VARCHAR(64) NOT NULL", typePrefix: "varchar(64)" },
      { name: "name", definition: "VARCHAR(160) NOT NULL", typePrefix: "varchar(160)" },
      { name: "company_name", definition: "VARCHAR(200) NOT NULL", typePrefix: "varchar(200)" },
      { name: "email", definition: "VARCHAR(254) NOT NULL", typePrefix: "varchar(254)" },
      { name: "phone", definition: "VARCHAR(64) NOT NULL DEFAULT ''", typePrefix: "varchar(64)" },
      { name: "product", definition: "VARCHAR(160) NOT NULL", typePrefix: "varchar(160)" },
      { name: "size", definition: "VARCHAR(160) NOT NULL", typePrefix: "varchar(160)" },
      { name: "quantity", definition: "VARCHAR(160) NOT NULL", typePrefix: "varchar(160)" },
      { name: "message", definition: "TEXT NOT NULL", typePrefix: "text" },
      {
        name: "status",
        definition: "VARCHAR(32) NOT NULL DEFAULT 'New'",
        typePrefix: "varchar(32)",
      },
      {
        name: "created_at",
        definition: "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP",
        typePrefix: "timestamp",
      },
      {
        name: "updated_at",
        definition: "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP",
        typePrefix: "timestamp",
      },
    ],
  },
];

const DB_HOST = process.env["MYSQL_HOST"] || "127.0.0.1";
const DB_PORT = Number(process.env["MYSQL_PORT"] || 3306);
const DB_USER = process.env["MYSQL_USER"] || "root";
const DB_PASSWORD = process.env["MYSQL_PASSWORD"] ?? "";
export const DB_NAME = process.env["MYSQL_DATABASE"] || "elegant_steel_db";

let pool: Pool | null = null;
let schemaReadyPromise: Promise<void> | null = null;

function quoteId(identifier: string): string {
  if (!/^[a-zA-Z0-9_]+$/.test(identifier)) {
    throw new Error(`Invalid SQL identifier: ${identifier}`);
  }
  return `\`${identifier}\``;
}

export async function ensureTableSchema(conn: Pool, table: TableSchema): Promise<void> {
  const tableId = quoteId(table.name);
  const pkId = quoteId(table.primaryKey);
  const colDefs = table.columns.map((col) => `${quoteId(col.name)} ${col.definition}`);
  colDefs.push(`PRIMARY KEY (${pkId})`);

  await conn.query(
    `CREATE TABLE IF NOT EXISTS ${tableId} (${colDefs.join(", ")}) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  );

  const [existingRows] = await conn.query<RowDataPacket[]>(
    `SELECT COLUMN_NAME, COLUMN_TYPE
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?`,
    [DB_NAME, table.name],
  );

  const existingCols = new Map<string, string>();
  for (const row of existingRows) {
    existingCols.set(
      String(row["COLUMN_NAME"]).toLowerCase(),
      String(row["COLUMN_TYPE"]).toLowerCase(),
    );
  }

  for (const col of table.columns) {
    const existingType = existingCols.get(col.name.toLowerCase());
    if (!existingType) {
      await conn.query(`ALTER TABLE ${tableId} ADD COLUMN ${quoteId(col.name)} ${col.definition};`);
    } else if (
      col.typePrefix &&
      col.name !== table.primaryKey &&
      !existingType.startsWith(col.typePrefix.toLowerCase())
    ) {
      await conn.query(
        `ALTER TABLE ${tableId} MODIFY COLUMN ${quoteId(col.name)} ${col.definition};`,
      );
    }
  }
}

async function seedDefaultData(conn: Pool): Promise<void> {
  const [prodCountRows] = await conn.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM `products`",
  );
  if (Number(prodCountRows[0]?.["cnt"] ?? 0) === 0) {
    for (const item of defaultProducts) {
      await conn.query(
        `INSERT INTO \`products\` (slug, title, heading, category, description, sizes_json, image, alt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          item.slug,
          item.title,
          item.heading,
          item.category,
          item.description,
          JSON.stringify(item.sizes),
          item.image,
          item.alt,
        ],
      );
    }
  }

  const [infraCountRows] = await conn.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM `infrastructure_assets`",
  );
  if (Number(infraCountRows[0]?.["cnt"] ?? 0) === 0) {
    const defaultInfra = [
      {
        id: "INF-01",
        label: "Steel billets",
        category: "Square-section storage",
        src: defaultProducts[0]!.image,
        alt: defaultProducts[0]!.alt,
        status: "Active",
      },
      {
        id: "INF-02",
        label: "Steel blooms",
        category: "Heavy section yard",
        src: defaultProducts[1]!.image,
        alt: defaultProducts[1]!.alt,
        status: "Active",
      },
      {
        id: "INF-03",
        label: "Steel round bars",
        category: "Diameter-sorted bay",
        src: defaultProducts[2]!.image,
        alt: defaultProducts[2]!.alt,
        status: "Active",
      },
      {
        id: "INF-04",
        label: "Bundled round bars",
        category: "Dispatch staging",
        src: imageSet.bundledBars.src,
        alt: imageSet.bundledBars.alt,
        status: "Active",
      },
    ];
    for (const tile of defaultInfra) {
      await conn.query(
        `INSERT INTO \`infrastructure_assets\` (id, label, category, src, alt, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [tile.id, tile.label, tile.category, tile.src, tile.alt, tile.status],
      );
    }
  } else {
    await conn.query(
      `UPDATE \`infrastructure_assets\` SET src = ? WHERE id = 'INF-04' AND src = '/assets/steel-billets-stockyard.jpg'`,
      [imageSet.bundledBars.src],
    );
  }

  const [enqCountRows] = await conn.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS cnt FROM `enquiries`",
  );
  if (Number(enqCountRows[0]?.["cnt"] ?? 0) === 0) {
    const defaultEnquiries = [
      {
        id: "ENQ-1042",
        name: "Rajeshwari Prasad",
        company_name: "Coastal Infra & Rolling Mills Pvt Ltd",
        email: "procurement@coastalinfra.in",
        phone: "+91 98480 31420",
        product: "Billets",
        size: "125 × 125 mm",
        quantity: "45 MT",
        message:
          "Looking for regular monthly supply of 125 × 125 mm square-section billets for re-rolling operations in Visakhapatnam.",
        status: "New",
      },
      {
        id: "ENQ-1041",
        name: "Srinivas Rao",
        company_name: "Vamsi Heavy Engineering Works",
        email: "srinivas@vamsieng.com",
        phone: "+91 94401 78210",
        product: "Round Bars",
        size: "110 mm – 180 mm",
        quantity: "18 MT",
        message:
          "Please share current availability and dispatch timeline for round bars between 110 mm and 180 mm diameter.",
        status: "In Review",
      },
      {
        id: "ENQ-1040",
        name: "Karthikeya Varma",
        company_name: "Deccan Forgings & Alloys",
        email: "buying@deccanforgings.co.in",
        phone: "+91 99892 44105",
        product: "Blooms",
        size: "250 × 320 mm",
        quantity: "30 MT",
        message:
          "Require 250 × 320 mm rectangular blooms for forging line. Kindly confirm stockyard pickup schedule.",
        status: "Quoted",
      },
    ];
    for (const enq of defaultEnquiries) {
      await conn.query(
        `INSERT INTO \`enquiries\` (id, name, company_name, email, phone, product, size, quantity, message, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          enq.id,
          enq.name,
          enq.company_name,
          enq.email,
          enq.phone,
          enq.product,
          enq.size,
          enq.quantity,
          enq.message,
          enq.status,
        ],
      );
    }
  }
}

export async function getDb(): Promise<Pool> {
  if (!pool) {
    const bootstrap = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
    });
    await bootstrap.query(
      `CREATE DATABASE IF NOT EXISTS ${quoteId(DB_NAME)} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
    );
    await bootstrap.end();

    pool = mysql.createPool({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
    });
  }

  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      for (const table of SCHEMA_TABLES) {
        await ensureTableSchema(pool!, table);
      }
      await seedDefaultData(pool!);
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }

  await schemaReadyPromise;
  return pool;
}

export async function syncAllSchemas(): Promise<{ database: string; tables: string[] }> {
  const db = await getDb();
  for (const table of SCHEMA_TABLES) {
    await ensureTableSchema(db, table);
  }
  return { database: DB_NAME, tables: SCHEMA_TABLES.map((t) => t.name) };
}
