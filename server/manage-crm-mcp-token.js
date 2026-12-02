import Database from "better-sqlite3";
import { readTokens } from "./crm-mcp-tokens.js";

const [operation, arg, ...extra] = process.argv.slice(2);
try {
  if (extra.length || !["issue", "list", "revoke"].includes(operation) || (operation === "list" ? arg !== undefined : !arg)) {
    throw new Error('用法：node manage-crm-mcp-token.js issue "人员标签" | list | revoke <令牌 ID>');
  }
  const db = new Database(process.env.INQUIRY_DB_PATH || "/var/lib/viking-agm/inquiries.db", { fileMustExist: true });
  try {
    const tokens = readTokens(db);
    if (operation === "revoke" && !tokens.revoke(arg)) throw new Error("令牌 ID 不存在或已撤销");
    const output = operation === "issue" ? tokens.issue(arg) : operation === "list" ? tokens.list() : { revoked: arg };
    console.log(JSON.stringify(output, null, 2));
  } finally {
    db.close();
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
