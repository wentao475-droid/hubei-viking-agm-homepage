import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import Database from "better-sqlite3";
import { strFromU8, unzipSync } from "fflate";
import { testApi } from "../crm-fixture.js";
import { wordMime } from "../crm-contract-word.js";

const example = () => ({
  request_key: randomUUID(), contract_number: "TEST-CONTRACT", preparation_version: null,
  signing_type: "company", buyer_name: "虚构甲方 & 公司", buyer_phone: "0123456789",
  buyer_address: "测试地址一", buyer_representative: "测试联络人", account_name: "虚构付款户名",
  bank_account: "000012345678", bank_name: "测试付款银行", delivery_address: "测试仓库 1 号",
  recipient: "测试仓管", recipient_phone: "0123456789", invoice_title: "虚构甲方 & 公司",
  tax_id: "TEST-TAX", invoice_email: "test@example.test", seller_name: "虚构乙方",
  seller_address: "测试地址二", seller_phone: "0123456789", seller_representative: "测试代表",
  seller_account_name: "虚构收款户名", seller_bank: "测试收款银行", seller_account: "000087654321",
  signed_on: "2026-12-15", valid_from: "2026-12-15", valid_until: "2027-01-31",
  payment_terms: "按约定预付款。", delivery_terms: "收到全额货款后七个工作日内送达。",
  quality_terms: "每片重量按约定核验。", objection_hours: "24", settlement_note: "按实际到货数量结算。",
  tax_basis: "exclusive", delivery_date: "2026-12-22", amount: "1000.08",
  items: [
    { product: "片材 <测试>", form: "sheet", length: "276", width: "148", thickness: "1.8", quantity: "20000", unit_price: "0.05" },
    { product: "卷材", form: "roll", length: "100", width: "132", thickness: "0.8", quantity: "3", unit_price: "0.025" }
  ]
});
const upload = (name, bytes, version) => {
  const body = new FormData();
  body.set("file", new Blob([bytes]), name);
  body.set("version", String(version));
  return body;
};
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X2ZcAAAAASUVORK5CYII=", "base64");

test("generate editable Word with a draft order and archive returns against their official revision", async (t) => {
  const api = await testApi(t);
  const lead = (await api.json("/inquiries", { name: "测试线索", phone: "0123456789", source_channel: "wechat" }, 201)).inquiry;
  const orderUrl = `/inquiries/${lead.id}/orders`;
  const generate = orderUrl + "/generate";
  const payload = example();
  assert.equal((await api.request(generate, payload, { Origin: "https://foreign.example" })).status, 403);
  await api.json(generate, { ...payload, amount: "1", confirm_amount: false }, 400);
  await api.json(generate, { ...payload, seller_name: "" }, 400);
  assert.equal((await api.json(orderUrl)).orders.length, 0);
  const draft = await api.json(`/inquiries/${lead.id}/order-preparation`, { ...payload, currency: "CNY" });
  assert.equal(draft.values.seller_name, payload.seller_name);
  await api.json(generate, payload, 409);

  const db = new Database(api.dbPath);
  t.after(() => db.close());
  db.exec("CREATE TRIGGER reject_generated_word BEFORE INSERT ON crm_contract_revisions BEGIN SELECT RAISE(ABORT, 'test rollback'); END");
  await api.json(generate, { ...payload, preparation_version: draft.version }, 500);
  assert.equal((await api.json(orderUrl)).orders.length, 0);
  assert.equal((await api.json(`/inquiries/${lead.id}/order-preparation`)).version, draft.version);
  db.exec("DROP TRIGGER reject_generated_word");

  const request = { ...payload, preparation_version: draft.version };
  let order = (await api.json(generate, request, 201)).order;
  assert.equal(order.status, "draft");
  assert.equal(order.official_contract_revision, null);
  assert.equal(order.amount, "1000.08");
  assert.equal((await api.json(generate, request, 201)).order.id, order.id);
  assert.equal((await api.json(orderUrl)).orders.length, 1);
  assert.equal((await api.json(`/inquiries/${lead.id}/order-preparation`)).version, null);
  const path = `/orders/${order.id}/contract-revisions`;
  assert.equal((await fetch(api.base + "/admin/api" + path + "/1")).status, 401);
  const file = await api.request(path + "/1");
  assert.equal(file.headers.get("content-type"), wordMime);
  assert.match(file.headers.get("content-disposition"), /^attachment/);
  const word = Buffer.from(await file.arrayBuffer());
  const document = strFromU8(unzipSync(word)["word/document.xml"]);
  assert.match(document, /人民币壹仟元零捌分/);
  assert.match(document, /片材 &lt;测试&gt;/);
  assert.match(document, /100 m×132 mm×0.8 mm/);
  assert.match(document, /虚构甲方 &amp; 公司/);
  assert.match(document, /收票邮箱：test@example.test/);
  assert.match(document, /<w:tblHeader\/>/);

  await api.json(path + "/1/returns", upload("page.png", png, order.version), 409);
  order = (await api.json(path + "/1/official", { version: order.version })).order;
  order = (await api.json(path + "/1/returns", upload("page-1.png", png, order.version), 201)).order;
  order = (await api.json(path + "/1/returns", upload("page-2.png", png, order.version), 201)).order;

  await api.json(path, upload("invalid.docx", Buffer.from([80, 75, 3, 4]), order.version), 400);
  await api.json(path, upload("return.png", png, order.version), 400);
  order = (await api.json(path, upload("edited.docx", word, order.version), 201)).order;
  assert.equal(order.official_contract_revision, 1);
  await api.json(path + "/2/official", { version: order.version }, 409);
  await api.json(path + "/2/official", { version: order.version - 1, replace: true }, 409);
  order = (await api.json(path + "/2/official", { version: order.version, replace: true })).order;
  await api.json(path + "/1/returns", upload("wrong.png", png, order.version), 409);
  await api.json(path + "/2/returns", upload("wrong.docx", word, order.version), 400);
  const pdf = Buffer.from("%PDF-1.4\n%%EOF");
  await api.json(path + "/2/returns", upload("客户回签.pdf", pdf, order.version), 201);

  const { contracts, preparation } = await api.json(`/orders/${order.id}`);
  assert.deepEqual(contracts.revisions.map(row => row.revision), [2, 1]);
  assert.deepEqual(contracts.returns.map(row => [row.revision, row.page]), [[2, 1], [1, 1], [1, 2]]);
  assert.equal(preparation.seller_name, "虚构乙方");
  assert.equal((await fetch(api.base + "/admin/api" + path + "/1/returns/1")).status, 401);
  const archived = await api.request(path + "/1/returns/2");
  assert.match(archived.headers.get("content-disposition"), /^inline/);
  assert.deepEqual(Buffer.from(await archived.arrayBuffer()), png);
  const downloaded = await api.request(path + "/2/returns/1?download=1");
  assert.match(downloaded.headers.get("content-disposition"), /^attachment/);
  assert.deepEqual(Buffer.from(await downloaded.arrayBuffer()), pdf);
});

test("seller presets fill only seller details and require explicit updates", async (t) => {
  const api = await testApi(t);
  const lead = (await api.json("/inquiries", { name: "预设测试", phone: "0123456789", source_channel: "wechat" }, 201)).inquiry;
  const prepUrl = `/inquiries/${lead.id}/order-preparation`;
  const input = { ...example(), label: "测试卖方人民币账户", tax_basis: "inclusive" };
  assert.equal((await api.request("/seller-presets", input, { Origin: "https://foreign.example" })).status, 403);
  await api.json("/seller-presets", { ...input, seller_account: "" }, 400);
  await api.json("/seller-presets", { ...input, tax_basis: "unknown" }, 400);
  const { preset } = await api.json("/seller-presets", input, 201);
  assert.equal(preset.values.seller_account, input.seller_account);
  assert.equal(preset.values.tax_basis, "inclusive");
  assert.ok(Object.keys(preset.values).every(key => key.startsWith("seller_") || key === "tax_basis"));
  const path = "/seller-presets/" + preset.id;
  assert.equal((await fetch(api.base + "/admin/api" + path)).status, 401);
  assert.deepEqual((await api.json(prepUrl)).seller_presets, [{ id: preset.id, label: preset.label }]);
  assert.deepEqual((await api.json(path)).preset, preset);
  await api.json("/seller-presets", { ...input, seller_account: "00042" }, 409);
  const order = (await api.json(`/inquiries/${lead.id}/orders/generate`, { ...input, ...preset.values }, 201)).order;
  const change = { ...input, seller_account: "00042", version: preset.version };
  await api.json(path, change);
  await api.json(path, change, 409);
  assert.equal((await api.json(path)).preset.values.seller_account, "00042");
  assert.equal((await api.json(`/orders/${order.id}`)).preparation.seller_account, input.seller_account);
});

test("Word orders accept optional address and phone fields and allocate editable HBWJ numbers", async (t) => {
  const api = await testApi(t);
  const lead = (await api.json("/inquiries", { name: "编号测试", phone: "0123400000", source_channel: "wechat" }, 201)).inquiry;
  const prepUrl = `/inquiries/${lead.id}/order-preparation`;
  const generate = `/inquiries/${lead.id}/orders/generate`;
  const { suggested_contract_number: suggested } = await api.json(prepUrl);
  assert.match(suggested, /^HBWJ\d{8}$/);

  const input = { ...example(), buyer_address: "", seller_address: "", seller_phone: "", contract_number: suggested, use_contract_number_preset: true };
  const results = await Promise.all([
    api.json(generate, input, 201),
    api.json(generate, { ...input, request_key: randomUUID() }, 201)
  ]);
  assert.deepEqual(results.map(({ order }) => order.contract_number).sort(), [suggested, suggested + "-02"]);
  assert.equal((await api.json(prepUrl)).suggested_contract_number, suggested + "-03");
  const { order } = await api.json(generate, {
    ...input, request_key: randomUUID(), use_contract_number_preset: false, contract_number: "HBWJ20261215-CUSTOM"
  }, 201);
  assert.equal(order.contract_number, "HBWJ20261215-CUSTOM");
  const manualDraft = await api.json(prepUrl, { ...example(), contract_number: "已手填合同号", currency: "CNY" });
  assert.equal(manualDraft.values.contract_number, "已手填合同号");
  assert.equal((await api.json(prepUrl)).values.contract_number, "已手填合同号");
});
