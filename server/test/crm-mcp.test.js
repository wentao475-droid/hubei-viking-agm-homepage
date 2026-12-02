import assert from "node:assert/strict";
import test from "node:test";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { testApi } from "../crm-fixture.js";

test("CRM MCP exposes field rules and checks, corrects and imports leads without writing duplicates", async (t) => {
  const api = await testApi(t);
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("../crm-mcp.js", import.meta.url))],
    env: { VIKING_CRM_URL: api.base, VIKING_CRM_USERNAME: "admin", VIKING_CRM_PASSWORD: "test-password" }
  });
  const client = new Client({ name: "crm-mcp-test", version: "1.0.0" });
  t.after(() => client.close());
  await client.connect(transport);
  const call = (name, args) => client.callTool({ name, arguments: args });
  assert.equal((await client.listTools()).tools.length, 4);
  const fields = (await call("crm_import_fields", {})).structuredContent;
  assert.equal(fields.fields.length, 19);
  assert.equal(fields.default_grade, "B");

  const preview = async (leads) => {
    const response = await call("crm_import_preview", { leads, default_channel: "email" });
    assert.ok(!response.isError, JSON.stringify(response.content));
    return response.structuredContent;
  };
  const lead = { name: "测试线索", email: "buyer@example.test", phone: "00123456789", message: '需求 "AGM"\n第二行' };
  const invalid = await preview([{ name: "待补充" }]);
  assert.equal(invalid.counts.error, 1);
  assert.match(invalid.issues[0].error, /联系方式/);
  assert.ok(!(await call("crm_import_cancel", { batch_id: invalid.batch_id })).isError);
  const batch = await preview([lead, { ...lead, name: "重复" }]);
  assert.deepEqual(batch.valid_rows, [2]);
  assert.equal(batch.counts.duplicate, 1);
  assert.equal((await api.json("/inquiries")).total, 0);

  const confirm = (include_rows) => call("crm_import_confirm", { batch_id: batch.batch_id, token: batch.token, include_rows });
  assert.equal((await confirm([2, 3])).isError, true);
  assert.equal((await api.json("/inquiries")).total, 0);
  const saved = (await confirm(batch.valid_rows)).structuredContent;
  assert.equal(saved.imported, 1);
  assert.deepEqual((await confirm(batch.valid_rows)).structuredContent, saved);
  const { inquiry } = await api.json(`/inquiries/${saved.ids[0]}`);
  assert.equal(inquiry.phone, lead.phone);
  assert.equal(inquiry.message, lead.message);
  assert.equal(inquiry.lead_grade, "B");
  assert.equal(inquiry.notification_status, "skipped");
  const later = await preview([lead]);
  assert.equal(later.counts.duplicate, 1);
});

test("CRM read-only MCP includes all grades, filters and reads details without exposing write tools", async (t) => {
  const api = await testApi(t);
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("../crm-mcp.js", import.meta.url)), "--read-only"],
    env: { VIKING_CRM_URL: api.base, VIKING_CRM_USERNAME: "admin", VIKING_CRM_PASSWORD: "test-password" }
  });
  const client = new Client({ name: "crm-mcp-read-test", version: "1.0.0" });
  t.after(() => client.close());
  const lead = (await api.json("/inquiries", {
    name: "归档测试", email: "read@example.test", lead_grade: "D", source_channel: "email",
    initial_follow_up: "初始跟进资料"
  }, 201)).inquiry;
  await api.json("/inquiries", { name: "无效测试", email: "invalid@example.test", lead_grade: "E", source_channel: "wechat" }, 201);
  await client.connect(transport);

  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((tool) => tool.name).sort(), ["crm_lead_get", "crm_leads_list"]);
  assert.ok(tools.every((tool) => tool.annotations.readOnlyHint === true));
  const call = (name, args) => client.callTool({ name, arguments: args });
  const all = (await call("crm_leads_list", {})).structuredContent;
  assert.equal(all.total, 2);
  assert.equal(all.page_size, 20);
  assert.equal(all.stats.D, 1);
  assert.equal(all.stats.E, 1);
  assert.ok(all.inquiries.every((row) => !("email" in row)));

  const filtered = (await call("crm_leads_list", { q: "跟进资料", grade: "D", channel: "email" })).structuredContent;
  assert.deepEqual(filtered.inquiries.map((row) => row.id), [lead.id]);
  const detail = (await call("crm_lead_get", { id: lead.id })).structuredContent;
  assert.equal(detail.inquiry.email, "read@example.test");
  assert.ok(detail.activities.some((row) => row.content === "初始跟进资料"));
  assert.ok((await call("crm_import_preview", { leads: [{ name: "不应写入" }] })).isError);
});

test("remote read MCP enforces individual credentials and rechecks revocation on every request", async (t) => {
  const api = await testApi(t);
  const endpoint = new URL("/api/mcp/crm-read", api.base);
  const manage = async (...args) => JSON.parse((await promisify(execFile)(process.execPath, [
    fileURLToPath(new URL("../manage-crm-mcp-token.js", import.meta.url)), ...args
  ], { env: { ...process.env, INQUIRY_DB_PATH: api.dbPath } })).stdout);
  const missing = await fetch(endpoint);
  assert.equal(missing.status, 401);
  assert.equal(missing.headers.get("cache-control"), "no-store");
  assert.match(missing.headers.get("www-authenticate"), /^Bearer/);
  assert.equal((await fetch(endpoint, { headers: { Authorization: "Bearer vkr_" + "x".repeat(43) } })).status, 401);
  assert.equal((await fetch(endpoint, { headers: { Cookie: api.cookie } })).status, 401);

  const first = await manage("issue", "测试甲");
  const second = await manage("issue", "测试乙");
  const publicList = await manage("list");
  assert.ok(publicList.some((entry) => entry.id === first.id && entry.label === "测试甲"));
  assert.ok(publicList.every((entry) => !entry.token && !entry.token_hash));
  const db = new Database(api.dbPath, { readonly: true });
  try {
    const record = db.prepare("SELECT token_hash FROM crm_mcp_read_tokens WHERE id = ?").get(first.id);
    assert.match(record.token_hash, /^[a-f0-9]{64}$/);
  } finally { db.close(); }
  const headers = (token) => ({ Authorization: "Bearer " + token });
  assert.equal((await fetch(endpoint, { headers: { ...headers(first.token), Origin: "https://foreign.example" } })).status, 403);
  assert.equal((await fetch(endpoint, { headers: headers(first.token) })).status, 405);
  assert.equal((await fetch(endpoint, { method: "POST", headers: headers(first.token), body: "text" })).status, 415);
  const lead = (await api.json("/inquiries", {
    name: "线上 MCP 测试", email: "remote@example.test", source_channel: "email", lead_grade: "E",
    initial_follow_up: "测试跟进"
  }, 201)).inquiry;

  const connect = async (token) => {
    const client = new Client({ name: "crm-remote-test", version: "1.0.0" });
    t.after(() => client.close());
    await client.connect(new StreamableHTTPClientTransport(endpoint, { requestInit: { headers: headers(token) } }));
    return client;
  };
  const client = await connect(first.token);
  assert.deepEqual((await client.listTools()).tools.map((tool) => tool.name).sort(), ["crm_lead_get", "crm_leads_list"]);
  const all = await client.callTool({ name: "crm_leads_list", arguments: {} });
  assert.equal(all.structuredContent.stats.E, 1);
  const detail = await client.callTool({ name: "crm_lead_get", arguments: { id: lead.id } });
  assert.equal(detail.structuredContent.inquiry.email, "remote@example.test");
  assert.ok(detail.structuredContent.activities.some((row) => row.content === "测试跟进"));
  assert.ok((await client.callTool({ name: "crm_import_confirm", arguments: {} })).isError);
  assert.equal((await fetch(new URL("/admin/api/inquiries", api.base), { headers: headers(first.token) })).status, 401);
  await manage("revoke", first.id);
  await assert.rejects(client.listTools(), /valid CRM read token is required/);
  assert.equal((await fetch(endpoint, { headers: headers(first.token) })).status, 401);
  const otherClient = await connect(second.token);
  assert.equal((await otherClient.listTools()).tools.length, 2);
  assert.equal((await api.json("/inquiries?grade=all")).total, 1);
});
