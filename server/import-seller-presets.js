import { readFileSync } from "node:fs";
import Database from "better-sqlite3";
import { CrmStore } from "./crm-store.js";
import { OrderStore } from "./crm-orders.js";

try {
  const input = JSON.parse(readFileSync(0, "utf8"));
  if (!Array.isArray(input) || !input.length || input.some((row) => !row || typeof row.label !== "string")) {
    throw new Error("请通过标准输入提供卖方预设 JSON 数组");
  }
  const db = new Database(process.env.INQUIRY_DB_PATH || "/var/lib/viking-agm/inquiries.db", { fileMustExist: true });
  try {
    const store = new OrderStore(new CrmStore(db));
    const result = db.transaction(() => {
      const labels = new Set(store.sellerPresets().map(({ label }) => label));
      let added = 0;
      for (const row of input) {
        const label = row.label.trim();
        if (labels.has(label)) continue;
        store.saveSellerPreset(row);
        labels.add(label);
        added++;
      }
      return { added, skipped: input.length - added };
    }).immediate();
    console.log(JSON.stringify(result));
  } finally {
    db.close();
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
