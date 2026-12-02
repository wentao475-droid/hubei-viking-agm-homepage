import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { leadFields } from "./crm-store.js";
import { defaultLeadGrade } from "./lead-grades.js";
import { createReadServer, result } from "./crm-mcp-read.js";

const origin = new URL(process.env.VIKING_CRM_URL || "http://127.0.0.1:3001");
if (origin.username || origin.password || origin.pathname !== "/" || origin.search || origin.hash ||
    (origin.protocol !== "https:" && !(origin.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname)))) {
  throw new Error("VIKING_CRM_URL 必须是 CRM 的 HTTPS 根地址或本机 HTTP 根地址");
}
const username = process.env.VIKING_CRM_USERNAME;
const password = process.env.VIKING_CRM_PASSWORD;
const readOnly = process.argv.includes("--read-only");
const columns = Object.keys(leadFields);
const dateFields = new Set(["first_contact_at", "next_follow_up_at", "follow_up_at"]);
const fieldRules = {
  name: "必填，填写已知姓名或可识别的线索名称。",
  email: "填写一个有效邮箱。邮箱、电话、微信号、WhatsApp、其他联系方式至少提供一项。",
  phone: "用文本保存区号和前导零。与其他联系方式合计至少填一项。",
  wechat: "用文本填写微信号。",
  whatsapp: "用文本填写号码，保留区号。",
  contact: "填写可实际联系的其他账号或链接。",
  source_channel: "来源渠道，使用 crm_import_fields 返回的渠道名称或代码。缺省时使用批次默认渠道。",
  source_detail: "选择其他渠道时必填。",
  lead_grade: "A 服务中、B 跟进中、C 潜在客户池、D 已流失、E 无效。留空默认 B。",
  initial_follow_up: "填写初始沟通时间时必填。沟通时间未知可只填内容。"
};
let session;

async function login() {
  if (!username || !password) throw new Error("请在 MCP 进程环境中配置 VIKING_CRM_USERNAME 和 VIKING_CRM_PASSWORD");
  const response = await fetch(new URL("/admin/login", origin), {
    method: "POST", redirect: "manual", signal: AbortSignal.timeout(15000),
    body: new URLSearchParams({ username, password })
  });
  const cookie = response.headers.getSetCookie()[0];
  if (response.status !== 303 || !cookie) throw new Error("CRM 登录失败，请核对地址与后台凭据");
  return cookie.split(";", 1)[0];
}

async function request(path, body, retry = true) {
  if (readOnly && (body !== undefined || !/^\/inquiries(?:\/\d+|\?[^#]*)$/.test(path))) {
    throw new Error("只读 MCP 仅允许查询线索列表与详情");
  }
  const loginAttempt = session ??= login();
  const cookie = await loginAttempt.catch((error) => {
    if (session === loginAttempt) session = null;
    throw error;
  });
  const multipart = body instanceof FormData;
  const headers = { Cookie: cookie, Origin: origin.origin };
  if (body !== undefined && !multipart) headers["Content-Type"] = "application/json";
  const response = await fetch(new URL("/admin/api" + path, origin), {
    method: body === undefined ? "GET" : "POST", headers, redirect: "error",
    signal: AbortSignal.timeout(30000), body: multipart ? body : body === undefined ? undefined : JSON.stringify(body)
  });
  if (response.status === 401 && retry) {
    if (session === loginAttempt) session = null;
    return request(path, body, false);
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.error || `CRM 请求失败（${response.status}）`);
  return data;
}

const server = readOnly ? createReadServer({
  list: ({ q, ...filters }) => request("/inquiries?" + new URLSearchParams(q ? { ...filters, q } : filters)),
  get: (id) => request(`/inquiries/${id}`)
}) : new McpServer({ name: "viking-crm-import", version: "1.0.0" }, {
  instructions: "先查询字段标准，从用户提供或已核实的资料补充缺项，未知字段留空。先预览再导入，只导入有效行。"
});

if (!readOnly) registerImportTools();

function registerImportTools() {
  const batchId = z.string().uuid();
  const rowsSchema = z.strictObject(Object.fromEntries(columns.map((key) => [
    key, z.string().describe(leadFields[key]).optional()
  ])));
  const summary = ({ counts, rows, token }, id) => ({
    batch_id: id, token, counts,
    valid_rows: rows.filter((row) => row.status === "valid").map((row) => row.row),
    issues: rows.filter((row) => row.status === "error" || row.status === "duplicate").map((row) => ({
      row: row.row, status: row.status, error: row.error, duplicates: row.duplicates
    }))
  });

  server.registerTool("crm_import_fields", {
    description: "读取线索导入标准、字段代码、渠道和等级。",
    annotations: { readOnlyHint: true }
  }, async () => {
    const options = await request("/crm/options");
    return result({
      fields: Object.entries(options.fields).map(([key, label]) => ({
        key, label, rule: fieldRules[key] || (dateFields.has(key) ? "YYYY-MM-DD HH:mm（上海时间），未知留空。" : "按已核实资料填写，未知留空。"),
        max_length: dateFields.has(key) ? undefined : ["message", "initial_follow_up"].includes(key) ? 5000 : 500
      })),
      channels: options.channels, grades: options.grades, grade_descriptions: options.gradeDescriptions,
      default_grade: defaultLeadGrade, max_batch_rows: 100
    });
  });

  server.registerTool("crm_import_preview", {
    description: "暂存并检查 Agent 整理的线索。返回有效行、重复项及逐行错误。行号从 2 开始。修正后可取消旧批次并重新预览。",
    inputSchema: {
      leads: z.array(rowsSchema).min(1).max(100),
      default_channel: z.string().max(500).optional(),
      default_detail: z.string().max(500).optional()
    }
  }, async ({ leads, default_channel, default_detail }) => {
    const csvCell = (value = "") => '"' + value.replaceAll('"', '""') + '"';
    const csv = [columns.join(","), ...leads.map((lead) => columns.map((key) => csvCell(lead[key])).join(","))].join("\r\n");
    const upload = new FormData();
    upload.set("file", new Blob([csv], { type: "text/csv" }), "agent-leads.csv");
    const { id } = await request("/crm/imports", upload);
    try {
      const preview = await request(`/crm/imports/${id}/preview`, { sheet: 0, mapping: columns, default_channel, default_detail });
      return result(summary(preview, id));
    } catch (error) {
      await request(`/crm/imports/${id}/cancel`, {}).catch(() => {});
      throw error;
    }
  });

  server.registerTool("crm_import_confirm", {
    description: "把预览中的有效行写入 CRM。使用同一批次的 token 和 valid_rows。重复与错误行无法通过此工具写入。重复调用同一批次返回原结果。",
    inputSchema: {
      batch_id: batchId, token: z.string().regex(/^[a-f0-9]{64}$/),
      include_rows: z.array(z.number().int().min(2).max(101)).min(1).max(100)
    },
    annotations: { destructiveHint: false, idempotentHint: true }
  }, async ({ batch_id, token, include_rows }) => result(await request(
    `/crm/imports/${batch_id}/confirm`, { token, include_rows, allow_duplicate_rows: [] }
  )));

  server.registerTool("crm_import_cancel", {
    description: "取消未确认的导入草稿并清除暂存数据。",
    inputSchema: { batch_id: batchId }
  }, async ({ batch_id }) => result(await request(`/crm/imports/${batch_id}/cancel`, {})));
}

await server.connect(new StdioServerTransport());
