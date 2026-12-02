import { createHash, randomBytes } from "node:crypto";

const digest = (token) => createHash("sha256").update(token).digest("hex");

export function readTokens(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS crm_mcp_read_tokens (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    issued_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    revoked_at TEXT
  )`);
  const find = db.prepare("SELECT 1 FROM crm_mcp_read_tokens WHERE token_hash = ? AND revoked_at IS NULL");
  return {
    issue(label) {
      label = typeof label === "string" ? label.trim() : "";
      if (!label || label.length > 120 || /[\x00-\x1f\x7f]/.test(label)) throw new Error("请填写 1–120 字符的人员或用途标签");
      const id = randomBytes(12).toString("hex");
      const token = "vkr_" + randomBytes(32).toString("base64url");
      db.prepare("INSERT INTO crm_mcp_read_tokens (id, label, token_hash) VALUES (?, ?, ?)").run(id, label, digest(token));
      return { id, label, token };
    },
    list() {
      return db.prepare("SELECT id, label, issued_at, revoked_at FROM crm_mcp_read_tokens ORDER BY issued_at DESC, id").all();
    },
    revoke(id) {
      return db.prepare("UPDATE crm_mcp_read_tokens SET revoked_at = CURRENT_TIMESTAMP WHERE id = ? AND revoked_at IS NULL").run(id).changes === 1;
    },
    accepts(authorization) {
      const token = typeof authorization === "string" && authorization.match(/^Bearer (vkr_[A-Za-z0-9_-]{43})$/i)?.[1];
      return Boolean(token && find.get(digest(token)));
    }
  };
}
