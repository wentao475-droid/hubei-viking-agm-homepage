import { strToU8, strFromU8, unzipSync, zipSync } from "fflate";
import { fail } from "./crm-store.js";

export const wordMime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export const wordFields = {
  buyer_address: "买方签约地址", buyer_representative: "买方授权代表",
  seller_name: "卖方签约主体", seller_address: "卖方签约地址", seller_phone: "卖方电话",
  seller_representative: "卖方授权代表", seller_account_name: "卖方收款户名",
  seller_bank: "卖方开户银行", seller_account: "卖方收款账号",
  signed_on: "合同日期", valid_from: "有效期起始日", valid_until: "有效期截止日",
  payment_terms: "付款约定", delivery_terms: "交货期限与方式",
  quality_terms: "质量要求", objection_hours: "到货后提出异议的小时数",
  settlement_note: "结算备注"
};

export const wordDefaults = {
  payment_terms: "甲方以银行电汇方式预付全额货款给乙方。",
  settlement_note: "结算数量以实际到货数量为准。"
};

export function lineCents(quantity, unitPrice) {
  if (!/^\d{1,10}$/.test(quantity) || !/^\d{1,10}(?:\.\d{1,4})?$/.test(unitPrice)) return null;
  const [whole, fraction = ""] = unitPrice.split(".");
  return (BigInt(quantity) * BigInt(whole + fraction.padEnd(4, "0")) + 50n) / 100n;
}

export function centsText(cents) {
  return (cents / 100n).toString() + "." + (cents % 100n).toString().padStart(2, "0");
}

function chineseCurrency(amount) {
  const digits = "零壹贰叁肆伍陆柒捌玖";
  const [integer, fraction] = amount.split(".");
  const number = BigInt(integer);
  const text = number.toString();
  const units = ["", "拾", "佰", "仟"];
  const groups = ["", "万", "亿"];
  let out = "", zero = false;
  for (let i = 0; i < text.length; i++) {
    const digit = Number(text[i]), place = text.length - i - 1;
    if (digit) {
      if (out && zero) out += "零";
      out += digits[digit] + units[place % 4];
      zero = false;
    } else if (out) zero = true;
    if (place % 4 === 0) {
      const group = text.slice(Math.max(0, i - 3), i + 1);
      if (Number(group)) out += groups[place / 4];
    }
  }
  const [jiao, fen] = (fraction || "").padEnd(2, "0").split("").map(Number);
  return (out || "零") + "元" + (jiao ? digits[jiao] + "角" : "") +
    (fen ? (jiao ? "" : "零") + digits[fen] + "分" : "整");
}

const xml = (value) => String(value ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "")
  .replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);

const declaration = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const wordNs = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
const relNs = "http://schemas.openxmlformats.org/package/2006/relationships";
const paragraph = (value, { bold = false, center = false, keep = false, size = 24 } = {}) =>
  `<w:p><w:pPr>${keep ? "<w:keepNext/>" : ""}<w:spacing w:after="50" w:line="${size * 13}" w:lineRule="exact"/>${center ? '<w:jc w:val="center"/>' : ""}</w:pPr><w:r><w:rPr><w:rFonts w:ascii="SimSun" w:hAnsi="SimSun" w:eastAsia="宋体"/>${bold ? "<w:b/>" : ""}<w:sz w:val="${size}"/><w:szCs w:val="${size}"/><w:lang w:val="zh-CN" w:eastAsia="zh-CN"/></w:rPr><w:t xml:space="preserve">${xml(value).replace(/\r\n?|\n/g, '</w:t><w:br/><w:t xml:space="preserve">')}</w:t></w:r></w:p>`;

const table = (rows, widths, borders = true) => `<w:tbl><w:tblPr><w:tblW w:w="${widths.reduce((a, b) => a + b, 0)}" w:type="dxa"/><w:tblBorders>${["top", "left", "bottom", "right", "insideH", "insideV"].map(edge => `<w:${edge} w:val="${borders ? "single" : "nil"}" w:sz="6" w:color="000000"/>`).join("")}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${widths.map(width => `<w:gridCol w:w="${width}"/>`).join("")}</w:tblGrid>${rows.map((row, i) => `<w:tr><w:trPr><w:cantSplit/>${borders && i === 0 ? "<w:tblHeader/>" : ""}</w:trPr>${row.map((value, j) => `<w:tc><w:tcPr><w:tcW w:w="${widths[j]}" w:type="dxa"/></w:tcPr>${paragraph(value, { center: borders, bold: borders && i === 0, size: 22 })}</w:tc>`).join("")}</w:tr>`).join("")}</w:tbl>`;

export function renderSalesContract(order, buyer, fields) {
  const title = (text) => paragraph(text, { bold: true, keep: true });
  const signature = [
    [`甲方：${buyer.buyer_name}`, `乙方：${fields.seller_name}`],
    [`授权代表人：${fields.buyer_representative}`, `授权代表人：${fields.seller_representative}`],
    [`地址：${fields.buyer_address}`, `地址：${fields.seller_address}`],
    [`电话：${buyer.buyer_phone}`, `电话：${fields.seller_phone}`],
    [`开户名：${buyer.account_name}`, `开户名：${fields.seller_account_name}`],
    [`开户银行：${buyer.bank_name}`, `开户银行：${fields.seller_bank}`],
    [`账号：${buyer.bank_account}`, `账号：${fields.seller_account}`],
    ["盖章：\n\n日期：", "盖章：\n\n日期："]
  ];
  const goods = [
    ["名称", "规格", "单位", "数量", `单价\n(${fields.tax_basis === "inclusive" ? "含税" : "不含税"})`, "总价", "备注"],
    ...order.items.map((item, i) => [item.product,
      item.form === "sheet" ? `${item.length}×${item.width}×${item.thickness} mm` : `${item.length} m×${item.width} mm×${item.thickness} mm`,
      item.form === "sheet" ? "片" : "卷", item.quantity, item.unit_price,
      centsText(lineCents(item.quantity, item.unit_price)), i === 0 ? fields.settlement_note : ""])
  ];
  const content = [
    paragraph("玻璃纤维隔板销售合同", { center: true, bold: true, size: 36, keep: true }),
    ...(order.contract_number ? [paragraph(`合同编号：${order.contract_number}`)] : []),
    paragraph(`甲方（买方）：${buyer.buyer_name}`),
    paragraph(`乙方（卖方）：${fields.seller_name}    日期：${fields.signed_on}`),
    paragraph("甲、乙双方经友好协商，根据《民法典》及其他相关法律法规的规定，本着平等互利、诚实信用的原则，乙方向甲方销售相关货物事宜达成合同条款如下："),
    title("（一）销售货物"), table(goods, [1561, 1696, 720, 1034, 1219, 1134, 1427]),
    paragraph(`合计（大写）人民币${chineseCurrency(order.amount)}    ¥${order.amount}`, { bold: true }),
    title("（二）付款方式"), paragraph(fields.payment_terms),
    ...(buyer.signing_type === "company" ? [paragraph(
      `开票抬头：${buyer.invoice_title}    税号：${buyer.tax_id}` +
      [["类型", buyer.invoice_type], ["地址", buyer.invoice_address], ["电话", buyer.invoice_phone],
        ["开户行", buyer.invoice_bank], ["账号", buyer.invoice_account], ["收票邮箱", buyer.invoice_email]]
        .filter(([, value]) => value).map(([label, value]) => `\n${label}：${value}`).join("")
    )] : []),
    title("（三）货物交付"),
    paragraph(`${fields.delivery_terms}${order.delivery_date ? `\n约定交期：${order.delivery_date}` : ""}\n收货地址：${buyer.delivery_address}\n收货人：${buyer.recipient}    电话：${buyer.recipient_phone}`),
    title("（四）质量要求"), paragraph(`${fields.quality_terms}\n如发现产品与约定标准不符，甲方应在货到 ${fields.objection_hours} 小时内向乙方提出异议。`),
    title("（五）争议解决"), paragraph("本合同履行过程中产生的争议，应由双方友好协商解决。协商不成的，向乙方所在地人民法院提起诉讼。"),
    title("（六）其它"), paragraph(`本合同有效期自 ${fields.valid_from} 至 ${fields.valid_until}。本合同一式贰份，双方各执壹份，传真件、扫描件具有同等法律效力。`),
    ...(order.notes ? [paragraph(`补充约定：${order.notes}`)] : []),
    // Put both parties' signature blocks in one unsplittable row.
    table([[signature.map(row => row[0]).join("\n"), signature.map(row => row[1]).join("\n")]], [4390, 4390], false)
  ].join("");
  return Buffer.from(zipSync({
    "[Content_Types].xml": strToU8(declaration + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "_rels/.rels": strToU8(declaration + `<Relationships xmlns="${relNs}"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`),
    "word/document.xml": strToU8(declaration + `<w:document xmlns:w="${wordNs}"><w:body>${content}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="993" w:right="1416" w:bottom="709" w:left="1276" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>`)
  }));
}

export function validateWordUpload(data) {
  try {
    let size = 0;
    const parts = unzipSync(data, { filter(file) {
      if (/(?:vbaProject\.bin|macroEnabled)/i.test(file.name)) throw new Error();
      if (!["[Content_Types].xml", "_rels/.rels", "word/document.xml"].includes(file.name)) return false;
      size += file.originalSize;
      if (size > 8 * 1024 * 1024) throw new Error();
      return true;
    } });
    const types = strFromU8(parts["[Content_Types].xml"]);
    const main = strFromU8(parts["word/document.xml"]);
    const rels = strFromU8(parts["_rels/.rels"]);
    if (!types.includes("application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml") ||
        /macroEnabled/i.test(types) || !rels.includes("word/document.xml") ||
        !/<(?:[\w.-]+:)?document(?:\s|>)/.test(main) || /<!DOCTYPE|<!ENTITY/i.test(types + main + rels)) throw new Error();
  } catch {
    fail("请选择可编辑的标准 .docx 文件（不支持宏、损坏文件或过大的文档）");
  }
}
