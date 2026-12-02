import express from "express";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { CrmStore } from "./crm-store.js";
import { createReadServer } from "./crm-mcp-read.js";
import { readTokens } from "./crm-mcp-tokens.js";

export function crmReadMcpRouter(db, allowedOrigins) {
  const router = express.Router();
  const tokens = readTokens(db);
  const store = new CrmStore(db);
  const reject = (res, status, message) => res.status(status).json({
    jsonrpc: "2.0", id: null, error: { code: -32000, message }
  });

  router.use((req, res, next) => {
    res.set("Cache-Control", "no-store");
    const origin = req.get("origin");
    if (origin && !allowedOrigins.includes(origin)) return reject(res, 403, "Origin not allowed");
    if (!tokens.accepts(req.get("authorization"))) {
      res.set("WWW-Authenticate", 'Bearer realm="viking-crm-read"');
      return reject(res, 401, "A valid CRM read token is required");
    }
    if (req.method !== "POST") {
      res.set("Allow", "POST");
      return reject(res, 405, "Method not allowed");
    }
    if (!req.is("application/json")) return reject(res, 415, "Expected application/json");
    next();
  });

  router.post("/", express.json({ limit: "16kb" }), (req, res, next) => {
    const server = createReadServer({
      list: (filters) => store.list(filters),
      get: (id) => ({ inquiry: store.get(id), activities: store.activities(id) })
    });
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on("close", () => { void server.close(); });
    server.connect(transport).then(() => transport.handleRequest(req, res, req.body)).catch(next);
  });
  router.use((error, _req, res, next) => {
    if (res.headersSent) return next(error);
    return reject(res, error.status === 413 ? 413 : error.status === 400 ? 400 : 500, "MCP request failed");
  });
  return router;
}
