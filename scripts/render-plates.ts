import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { portfolioConfig } from "../config/portfolio.config";

const root = process.cwd();

const fontDir = path.join(os.tmpdir(), "atelier-fonts");
mkdirSync(fontDir, { recursive: true });

async function prepareFonts() {
  const { decompress } = require("wawoff2") as { decompress: (input: Buffer) => Promise<Uint8Array> };
  for (const family of ["plus-jakarta-sans", "jetbrains-mono", "instrument-serif"]) {
    const dir = path.join(root, "node_modules/@fontsource", family, "files");
    for (const file of readdirSync(dir)) {
      if (!/-latin-(400|500|600|700)-(normal|italic)\.woff2$/.test(file)) continue;
      writeFileSync(path.join(fontDir, file.replace(".woff2", ".ttf")), await decompress(readFileSync(path.join(dir, file))));
    }
  }
}

const conf = path.join(fontDir, "fonts.conf");
writeFileSync(conf, `<?xml version="1.0"?><fontconfig><dir>${fontDir}</dir><cachedir>${fontDir}/cache</cachedir></fontconfig>`);
process.env.FONTCONFIG_FILE = conf;

const SANS = "Plus Jakarta Sans";
const MONO = "JetBrains Mono";
const SERIF = "Instrument Serif";

type TextOpts = { size?: number; fill?: string; weight?: number; font?: string; anchor?: "start" | "middle" | "end"; italic?: boolean; spacing?: number };

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const t = (x: number, y: number, value: string, o: TextOpts = {}) =>
  `<text x="${x}" y="${y}" font-family="${o.font ?? SANS}" font-size="${o.size ?? 14}" font-weight="${o.weight ?? 400}" font-style="${o.italic ? "italic" : "normal"}" fill="${o.fill ?? "#141413"}" text-anchor="${o.anchor ?? "start"}" letter-spacing="${o.spacing ?? 0}">${esc(value)}</text>`;

const r = (x: number, y: number, w: number, h: number, fill: string, rx = 0, stroke = "none", sw = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const line = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`;

const circle = (cx: number, cy: number, radius: number, fill: string, stroke = "none", sw = 1) =>
  `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const shape = (d: string, fill: string, stroke = "none", sw = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;

const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function ledgerBefore() {
  let s = r(0, 0, 1280, 800, "#C9CED6") + r(0, 0, 1280, 56, "#3B5C8C") + t(16, 36, "LEDGERLINE ADMIN PORTAL v2.3", { size: 18, fill: "#fff", weight: 700 });
  ["Home", "Payouts", "Payments", "Reports", "Users", "Settings", "Help", "Logout"].forEach((item, i) => {
    s += r(520 + i * 94, 14, 88, 28, "#E4E7EC", 3, "#8894A8") + t(564 + i * 94, 33, item, { size: 12, anchor: "middle" });
  });
  s += r(12, 68, 1256, 34, "#FFF3B0", 0, "#C8A200") + t(24, 90, "NOTICE!! Scheduled maintenance Sunday. Please save your work. Click here for more information about the new terms.", { size: 13, fill: "#7A4B00", weight: 600 });
  range(6).forEach((i) => {
    const x = 12 + i * 210;
    s += r(x, 114, 202, 92, "#EDEFF3", 4, "#8894A8") + r(x, 114, 202, 24, "#8FA3C2", 4) + t(x + 8, 131, ["Balance", "Pending", "Sent", "Failed", "Fees", "Disputes"][i], { size: 12, fill: "#fff", weight: 700 }) + t(x + 8, 172, ["$48,210.55", "$6,120.00", "$112,004.10", "$840.00", "$1,204.77", "$0.00"][i], { size: 19, weight: 700 }) + t(x + 8, 195, "View details >>", { size: 11, fill: "#1D4ED8" });
  });
  ["New", "Edit", "Delete", "Export CSV", "Export XLS", "Print", "Refresh", "Send Payout", "Bulk", "Filter", "Reset"].forEach((item, i) => {
    s += r(12 + i * 92, 218, 86, 28, "#DDE1E8", 3, "#7C879B") + t(55 + i * 92, 237, item, { size: 11, anchor: "middle" });
  });
  s += r(12, 256, 1256, 532, "#fff", 0, "#8894A8") + r(12, 256, 1256, 28, "#D5DAE3");
  ["ID", "REF_CODE", "RECIPIENT", "BANK", "AMT", "CCY", "STATUS_FLAG", "CREATED_AT", "ACTIONS"].forEach((h, i) => {
    s += t(24 + i * 140, 275, h, { size: 11, weight: 700 });
  });
  range(20).forEach((row) => {
    const y = 284 + row * 25;
    s += r(12, y, 1256, 25, row % 2 ? "#EEF1F6" : "#fff", 0, "#C5CCD8");
    [`000${4810 + row}`, `LDG-PX-${91000 + row * 37}`, ["KALAYA PRESS PVT", "HARBOR GOODS", "FIELDNOTE INC", "TIDEWATER CLINIC"][row % 4], "BNK-0" + ((row % 5) + 1), (420 + row * 138.2).toFixed(2), "USD", ["1", "0", "2", "1"][row % 4], `2024-03-${String(28 - row).padStart(2, "0")} 11:0${row % 10}`, "edit | del | view"].forEach((v, i) => {
      s += t(24 + i * 140, y + 17, v, { size: 11, fill: i === 8 ? "#1D4ED8" : "#222" });
    });
  });
  return svg(1280, 800, s);
}

function ledgerAfter() {
  let s = r(0, 0, 1280, 800, "#F7F6F2") + r(0, 0, 220, 800, "#0B3B2E") + t(28, 48, "Ledgerline", { size: 24, fill: "#fff", font: SERIF });
  ["Overview", "Payouts", "Recipients", "Statements", "Settings"].forEach((item, i) => {
    if (i === 1) s += r(16, 92 + i * 44, 188, 34, "#BFE8D4", 2);
    s += t(28, 114 + i * 44, item, { size: 14, fill: i === 1 ? "#0B3B2E" : "#D7E8E0", weight: i === 1 ? 700 : 500 });
  });
  s += t(260, 70, "Payouts", { size: 40, font: SERIF }) + r(1064, 40, 176, 44, "#0B3B2E", 3) + t(1152, 68, "Send payout", { size: 14, fill: "#fff", weight: 700, anchor: "middle" });
  s += line(260, 108, 1240, 108, "#DCD8CF") + t(260, 144, "Available to send", { size: 13, fill: "#57534E" }) + t(258, 208, "$48,210.55", { size: 60, weight: 700, spacing: -2 }) + t(260, 244, "Next automatic payout Friday, 09:00", { size: 14, fill: "#57534E" });
  [["In transit", "$6,120.00"], ["Sent this month", "$112,004.10"], ["Needs attention", "1 failed"]].forEach(([k, v], i) => {
    const x = 700 + i * 185;
    s += line(x, 132, x, 244, "#DCD8CF") + t(x + 18, 152, k, { size: 12, fill: "#57534E" }) + t(x + 18, 190, v, { size: 22, weight: 600 });
  });
  s += r(1088, 208, 100, 26, "#FACC15", 2) + t(1138, 226, "Review", { size: 12, weight: 700, anchor: "middle" });
  s += line(260, 280, 1240, 280, "#DCD8CF") + t(260, 318, "Recent activity", { size: 18, weight: 700 });
  ["All", "In transit", "Failed"].forEach((f, i) => {
    if (i === 0) s += r(1000, 300, 44, 26, "#141413", 2);
    s += t([1022, 1100, 1190][i], 318, f, { size: 12, weight: 600, anchor: "middle", fill: i === 0 ? "#fff" : "#57534E" });
  });
  const rows = [["Kalaya Press", "Invoice 2041", "Paid", "$4,200.00"], ["Harbor Goods", "Weekly settlement", "In transit", "$6,120.00"], ["Tidewater Clinic", "Refund batch", "Failed", "$840.00"], ["Fieldnote", "Invoice 0932", "Paid", "$12,480.00"], ["Monsoon Tea Co.", "Weekly settlement", "Paid", "$3,915.40"], ["Studio Kalaya", "Invoice 118", "Paid", "$950.00"]];
  rows.forEach((row, i) => {
    const y = 344 + i * 70;
    s += line(260, y, 1240, y, "#E2DDD5") + circle(280, y + 35, 16, "#E4EFE9") + t(280, y + 40, row[0][0], { size: 13, weight: 700, anchor: "middle", fill: "#0B3B2E" }) + t(312, y + 32, row[0], { size: 15, weight: 600 }) + t(312, y + 52, row[1], { size: 12, fill: "#57534E" });
    s += r(820, y + 23, 92, 24, row[2] === "Failed" ? "#FACC15" : row[2] === "Paid" ? "#DDEFE5" : "#E8E5DD", 2) + t(866, y + 39, row[2], { size: 12, weight: 600, anchor: "middle" }) + t(1240, y + 41, row[3], { size: 16, font: MONO, anchor: "end" });
  });
  return svg(1280, 800, s);
}

function harborBefore() {
  let s = r(0, 0, 1280, 800, "#fff") + r(0, 0, 1280, 40, "#D9480F") + t(640, 26, "FREE SHIPPING OVER $50!!! SALE SALE SALE — SIGN UP NOW AND SAVE", { size: 14, fill: "#fff", weight: 700, anchor: "middle" });
  s += r(0, 40, 1280, 60, "#222") + t(24, 79, "HarborGoods", { size: 26, fill: "#FFD43B", weight: 700 });
  ["Shop", "Deals", "New", "Gifts", "Blog", "Account", "Cart (3)"].forEach((v, i) => (s += t(700 + i * 82, 76, v, { size: 13, fill: "#eee" })));
  s += t(24, 132, "Step 1 of 5: Account (you must register before checking out)", { size: 16, weight: 700, fill: "#B02A00" });
  range(14).forEach((i) => {
    const x = 24 + (i % 2) * 310;
    const y = 150 + Math.floor(i / 2) * 62;
    s += t(x, y + 12, ["First name*", "Last name*", "Email*", "Confirm email*", "Password*", "Confirm password*", "Phone*", "Fax", "Company", "Title", "Date of birth*", "Gender*", "How did you hear?*", "Referral code"][i], { size: 11, fill: "#444" }) + r(x, y + 18, 290, 30, "#fff", 2, "#999");
  });
  s += r(24, 596, 16, 16, "#2563EB") + t(48, 609, "Yes, send me daily offers, partner offers and SMS alerts", { size: 12 }) + r(24, 630, 180, 34, "#ddd", 4, "#999") + t(114, 652, "CANCEL", { size: 12, anchor: "middle", weight: 700 }) + r(214, 630, 130, 34, "#aaa", 4) + t(279, 652, "continue", { size: 12, anchor: "middle" }) + r(354, 630, 180, 34, "#D9480F", 4) + t(444, 652, "SHOP MORE!!", { size: 12, anchor: "middle", fill: "#fff", weight: 700 });
  s += r(660, 120, 596, 300, "#FFF9DB", 0, "#E8B800", 3) + t(958, 158, "YOU MAY ALSO LIKE", { size: 18, weight: 700, anchor: "middle", fill: "#B02A00" });
  range(3).forEach((i) => (s += r(680 + i * 190, 180, 176, 160, "#E9ECEF", 0, "#999") + t(768 + i * 190, 366, ["Mug $14", "Towel $22", "Candle $18"][i], { size: 13, anchor: "middle" }) + r(712 + i * 190, 378, 112, 26, "#2F9E44", 4) + t(768 + i * 190, 396, "ADD +", { size: 11, fill: "#fff", anchor: "middle", weight: 700 })));
  s += r(660, 440, 596, 230, "#F1F3F5", 0, "#999") + t(680, 470, "Cart summary (totals calculated at step 5)", { size: 14, weight: 700 });
  range(3).forEach((i) => (s += t(680, 510 + i * 36, ["Stoneware pour-over x1", "Linen apron x1", "Oak serving board x2"][i], { size: 13 }) + t(1236, 510 + i * 36, "price ?", { size: 13, anchor: "end", fill: "#999" })));
  s += r(0, 700, 1280, 100, "#333") + t(640, 744, "About | Careers | Press | Affiliates | Privacy | Terms | Cookies | Sitemap | Contact | Stores | Returns", { size: 12, fill: "#bbb", anchor: "middle" });
  return svg(1280, 800, s);
}

function harborAfter() {
  let s = r(0, 0, 1280, 800, "#FAF8F3") + t(64, 58, "Harbor Goods", { size: 28, font: SERIF }) + t(1216, 56, "Secure checkout", { size: 13, fill: "#57534E", anchor: "end" }) + line(64, 84, 1216, 84, "#DED8CC");
  ["1  Delivery", "2  Payment", "3  Review"].forEach((v, i) => {
    s += r(64 + i * 232, 110, 216, 3, i === 0 ? "#13293D" : "#DED8CC") + t(64 + i * 232, 136, v, { size: 13, weight: i === 0 ? 700 : 500, fill: i === 0 ? "#13293D" : "#6B655C" });
  });
  s += t(64, 196, "Where should it go?", { size: 36, font: SERIF }) + t(64, 226, "Guest checkout. No account needed.", { size: 14, fill: "#57534E" });
  [["Email", "you@example.com", 64, 252, 680], ["Full name", "", 64, 332, 680], ["Street address", "", 64, 412, 680], ["City", "", 64, 492, 332], ["Postcode", "", 412, 492, 332]].forEach(([label, value, x, y, w]) => {
    s += t(Number(x), Number(y) + 12, String(label), { size: 12, weight: 600 }) + r(Number(x), Number(y) + 20, Number(w), 44, "#fff", 3, "#C9C2B4") + t(Number(x) + 14, Number(y) + 48, String(value), { size: 14, fill: "#8A847A" });
  });
  s += r(64, 590, 680, 54, "#13293D", 3) + t(404, 623, "Continue to payment", { size: 15, weight: 700, fill: "#fff", anchor: "middle" }) + t(404, 674, "You will not be charged yet", { size: 12, fill: "#57534E", anchor: "middle" });
  s += r(808, 110, 408, 560, "#EFEBE2", 3) + t(840, 156, "Your order", { size: 20, weight: 700 });
  [["Stoneware pour-over", "$38.00", "#B5651D"], ["Linen apron", "$46.00", "#6B7F6A"], ["Oak serving board × 2", "$72.00", "#A67C52"]].forEach(([n, p, c], i) => {
    const y = 184 + i * 92;
    s += r(840, y, 68, 68, c, 3) + circle(874, y + 34, 18, "none", "#FAF8F3", 3) + t(926, y + 30, n, { size: 14, weight: 600 }) + t(926, y + 52, p, { size: 13, font: MONO, fill: "#57534E" });
  });
  s += line(840, 470, 1184, 470, "#CFC8B9");
  [["Subtotal", "$156.00"], ["Delivery", "$0.00"], ["Tax", "$12.48"]].forEach(([k, v], i) => (s += t(840, 502 + i * 30, k, { size: 14, fill: "#57534E" }) + t(1184, 502 + i * 30, v, { size: 14, font: MONO, anchor: "end" })));
  s += line(840, 590, 1184, 590, "#CFC8B9") + t(840, 630, "Total", { size: 18, weight: 700 }) + r(1056, 604, 136, 36, "#FACC15", 2) + t(1184, 630, "$168.48", { size: 20, font: MONO, weight: 600, anchor: "end" });
  return svg(1280, 800, s);
}

function fintechDesktop() {
  let s = r(0, 0, 1280, 800, "#0E1512") + t(48, 60, "Ledgerline", { size: 26, font: SERIF, fill: "#F3F1EA" });
  ["Overview", "Cash flow", "Payouts", "Statements"].forEach((v, i) => {
    if (i === 1) s += r(286, 38, 104, 30, "#BFE8D4", 2);
    s += t(200 + i * 100 + (i > 1 ? 16 : 0), 58, v, { size: 13, weight: 600, fill: i === 1 ? "#0B3B2E" : "#A9B8B0" });
  });
  s += line(48, 92, 1232, 92, "#22302A") + t(48, 140, "Net cash, last 12 weeks", { size: 14, fill: "#A9B8B0" }) + t(46, 200, "+$31,884", { size: 56, weight: 700, fill: "#F3F1EA", spacing: -1 }) + r(330, 166, 92, 28, "#FACC15", 2) + t(376, 185, "+12.4%", { size: 13, font: MONO, anchor: "middle", weight: 600 });
  const values = [120, 156, 142, 188, 170, 214, 196, 240, 232, 268, 254, 302];
  range(5).forEach((i) => (s += line(48, 260 + i * 80, 852, 260 + i * 80, "#1C2A24")));
  values.forEach((v, i) => {
    s += r(64 + i * 66, 580 - v, 34, v, i === 11 ? "#BFE8D4" : "#2E5A48", 1) + t(81 + i * 66, 604, `W${i + 1}`, { size: 11, font: MONO, fill: "#718279", anchor: "middle" });
  });
  s += line(896, 124, 896, 752, "#22302A") + t(928, 140, "Runway", { size: 14, fill: "#A9B8B0" }) + t(926, 190, "14.2 months", { size: 38, fill: "#F3F1EA", font: SERIF }) + t(928, 250, "Upcoming", { size: 13, weight: 700, fill: "#F3F1EA" });
  [["Payroll", "Apr 30", "-$22,400"], ["Cloud hosting", "May 02", "-$1,940"], ["Harbor Goods", "May 03", "+$6,120"], ["Rent", "May 05", "-$3,200"], ["Fieldnote", "May 08", "+$12,480"]].forEach(([n, d, a], i) => {
    const y = 274 + i * 72;
    s += line(928, y, 1232, y, "#22302A") + t(928, y + 30, n, { size: 14, fill: "#F3F1EA" }) + t(928, y + 52, d, { size: 11, font: MONO, fill: "#718279" }) + t(1232, y + 40, a, { size: 14, font: MONO, anchor: "end", fill: a.startsWith("+") ? "#BFE8D4" : "#D4D4D8" });
  });
  [["Money in", "$148,220"], ["Money out", "$116,336"], ["Unreconciled", "3 items"]].forEach(([k, v], i) => {
    const x = 48 + i * 280;
    s += line(x, 644, x + 244, 644, "#2E5A48", 2) + t(x, 678, k, { size: 13, fill: "#A9B8B0" }) + t(x, 718, v, { size: 30, weight: 600, fill: "#F3F1EA" });
  });
  return svg(1280, 800, s);
}

function fintechMobile() {
  let s = r(0, 0, 780, 1688, "#F7F6F2") + t(56, 80, "9:41", { size: 30, weight: 700 }) + r(664, 58, 60, 26, "none", 6, "#141413", 3) + r(670, 64, 40, 14, "#141413", 2);
  s += t(56, 178, "Payouts", { size: 72, font: SERIF }) + t(56, 270, "Available to send", { size: 28, fill: "#57534E" }) + t(52, 368, "$48,210.55", { size: 92, weight: 700, spacing: -3 }) + r(56, 420, 668, 100, "#0B3B2E", 8) + t(390, 482, "Send payout", { size: 32, weight: 700, fill: "#fff", anchor: "middle" });
  s += r(56, 560, 668, 120, "#FACC15", 6) + t(86, 610, "1 payout failed", { size: 30, weight: 700 }) + t(86, 652, "Tidewater Clinic · tap to fix", { size: 26 }) + t(56, 762, "Recent", { size: 32, weight: 700 });
  [["Kalaya Press", "Paid", "$4,200"], ["Harbor Goods", "In transit", "$6,120"], ["Fieldnote", "Paid", "$12,480"], ["Monsoon Tea Co.", "Paid", "$3,915"], ["Studio Kalaya", "Paid", "$950"]].forEach(([n, st, a], i) => {
    const y = 800 + i * 140;
    s += line(56, y, 724, y, "#DCD8CF", 2) + t(56, y + 62, n, { size: 30, weight: 600 }) + t(56, y + 104, st, { size: 24, fill: "#57534E" }) + t(724, y + 80, a, { size: 30, font: MONO, anchor: "end" });
  });
  s += line(0, 1552, 780, 1552, "#DCD8CF", 2);
  ["Home", "Payouts", "People", "More"].forEach((v, i) => {
    if (i === 1) s += r(225, 1586, 160, 56, "#BFE8D4", 6);
    s += t(110 + i * 196 - (i === 1 ? 1 : 0), 1624, v, { size: 26, weight: 600, anchor: "middle" });
  });
  return svg(780, 1688, s);
}

const vessel = (x: number, y: number, scale: number, fill: string) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${shape("M40 20 H200 L180 90 H60 Z", fill)}${shape("M70 110 H170 Q190 190 160 230 H80 Q50 190 70 110 Z", fill)}${r(30, 92, 180, 14, fill, 4)}${shape("M176 130 Q222 134 208 172 Q198 192 172 188", "none", fill, 14)}</g>`;

function commerceDesktop() {
  let s = r(0, 0, 1280, 800, "#FAF8F3") + t(48, 58, "Harbor Goods", { size: 28, font: SERIF });
  ["Kitchen", "Table", "Linen", "Journal"].forEach((v, i) => (s += t(500 + i * 92, 54, v, { size: 14, weight: 500 })));
  s += t(1232, 54, "Bag (3)", { size: 14, weight: 700, anchor: "end" }) + line(48, 82, 1232, 82, "#DED8CC");
  s += r(48, 106, 660, 646, "#D9C7AE") + r(48, 560, 660, 192, "#B89B78") + vessel(218, 235, 1.35, "#13293D");
  s += t(752, 140, "Kitchen / Coffee", { size: 12, fill: "#57534E" }) + t(752, 204, "Stoneware pour-over", { size: 46, font: SERIF }) + t(752, 252, "$38.00", { size: 22, font: MONO }) + t(752, 298, "Hand-glazed in small batches. Brews one or two cups.", { size: 15, fill: "#3D3A36" });
  s += t(752, 350, "Glaze", { size: 13, weight: 700 });
  ["#13293D", "#B5651D", "#E7E0D2", "#6B7F6A"].forEach((c, i) => (s += circle(770 + i * 50, 384, 18, c, i === 0 ? "#141413" : "#C9C2B4", i === 0 ? 3 : 1)));
  s += r(752, 432, 480, 56, "#13293D", 3) + t(992, 466, "Add to bag — $38.00", { size: 15, weight: 700, fill: "#fff", anchor: "middle" }) + r(752, 504, 264, 30, "#FACC15", 2) + t(766, 524, "Ships Tuesday if ordered today", { size: 13, weight: 600 });
  [["Materials", "Stoneware, food-safe glaze"], ["Care", "Dishwasher safe"], ["Returns", "30 days, prepaid label"]].forEach(([k, v], i) => {
    const y = 570 + i * 60;
    s += line(752, y, 1232, y, "#DED8CC") + t(752, y + 36, k, { size: 14, weight: 700 }) + t(1232, y + 36, v, { size: 14, fill: "#57534E", anchor: "end" });
  });
  return svg(1280, 800, s);
}

function commerceMobile() {
  let s = r(0, 0, 780, 1688, "#FAF8F3") + t(56, 80, "9:41", { size: 30, weight: 700 }) + t(56, 170, "Harbor Goods", { size: 48, font: SERIF }) + t(724, 166, "Bag (3)", { size: 28, weight: 700, anchor: "end" });
  s += r(0, 210, 780, 720, "#D9C7AE") + r(0, 760, 780, 170, "#B89B78") + vessel(210, 380, 1.55, "#13293D");
  s += t(56, 1030, "Stoneware pour-over", { size: 62, font: SERIF }) + t(56, 1096, "$38.00", { size: 36, font: MONO }) + t(56, 1166, "Hand-glazed in small batches.", { size: 28, fill: "#3D3A36" });
  ["#13293D", "#B5651D", "#E7E0D2", "#6B7F6A"].forEach((c, i) => (s += circle(92 + i * 100, 1256, 36, c, i === 0 ? "#141413" : "#C9C2B4", i === 0 ? 5 : 2)));
  s += r(56, 1344, 668, 60, "#FACC15", 4) + t(84, 1384, "Ships Tuesday if ordered today", { size: 26, weight: 600 }) + line(56, 1460, 724, 1460, "#DED8CC", 2) + r(56, 1520, 668, 104, "#13293D", 8) + t(390, 1584, "Add to bag — $38.00", { size: 30, weight: 700, fill: "#fff", anchor: "middle" });
  return svg(780, 1688, s);
}

function monsoonPlate() {
  let s = r(0, 0, 1200, 900, "#F1EBDD") + r(0, 0, 720, 620, "#1F4D3A");
  range(9).forEach((i) => (s += line(i * 90, 0, i * 90, 620, "#2F6450") + line(0, i * 78, 720, i * 78, "#2F6450")));
  s += shape("M225 450 V300 A135 135 0 0 1 495 300 V450", "none", "#F1EBDD", 36) + shape("M295 450 V310 A65 65 0 0 1 425 310 V450", "none", "#E8A317", 36) + circle(360, 300, 135, "none", "#6E9B87", 2) + circle(360, 310, 65, "none", "#6E9B87", 2);
  s += r(720, 0, 480, 310, "#E8A317") + t(760, 130, "Monsoon", { size: 96, font: SERIF, fill: "#141413" }) + t(764, 190, "TEA COMPANY", { size: 22, weight: 700, spacing: 6 }) + t(764, 262, "Primary lockup", { size: 14, font: MONO });
  s += t(760, 370, "Single origin,", { size: 48, font: SERIF, italic: true, fill: "#1F4D3A" }) + t(760, 424, "picked between rains.", { size: 48, font: SERIF, italic: true, fill: "#1F4D3A" }) + line(760, 466, 1150, 466, "#1F4D3A") + t(760, 504, "Construction: two concentric arches,", { size: 15 }) + t(760, 530, "stroke = 1/10 of mark height.", { size: 15 });
  [["#1F4D3A", "3435 C", 0, 420, "#fff"], ["#E8A317", "7549 C", 420, 300, "#141413"], ["#141413", "Black 6 C", 720, 240, "#fff"], ["#F1EBDD", "9043 C", 960, 240, "#141413"]].forEach(([c, p, x, w, on]) => {
    s += r(Number(x), 620, Number(w), 280, String(c)) + t(Number(x) + 32, 830, String(c), { size: 20, font: MONO, fill: String(on) }) + t(Number(x) + 32, 864, `PANTONE ${p}`, { size: 14, font: MONO, fill: String(on) });
  });
  s += line(960, 620, 1200, 620, "#141413");
  return svg(1200, 900, s);
}

function typePlate() {
  let s = r(0, 0, 1280, 720, "#F7F5F0") + t(64, 70, "Fieldnote type system", { size: 18, weight: 700 }) + t(1216, 70, "Scale 1.250 · Base 16", { size: 15, font: MONO, anchor: "end" }) + line(64, 98, 1216, 98, "#141413");
  s += t(56, 420, "Aa", { size: 330, font: SERIF }) + t(72, 490, "Instrument Serif", { size: 20, weight: 600 }) + t(72, 520, "Display and editorial", { size: 14, fill: "#57534E" });
  [["61.04", 61, "Notes that stay findable", SERIF], ["48.83", 49, "Headline level two", SERIF], ["31.25", 31, "Section heading in sans", SANS], ["20.00", 20, "Lead paragraph sets the context for a page.", SANS], ["16.00", 16, "Body copy is set at sixteen pixels with a 1.65 line height.", SANS], ["12.80", 13, "CAPTION 0123456789 — TABULAR", MONO]].forEach(([label, size, value, font], i) => {
    const y = [182, 262, 330, 386, 434, 482][i];
    s += t(480, y, String(label), { size: 13, font: MONO, fill: "#1D4ED8" }) + t(560, y, String(value), { size: Number(size), font: String(font), weight: i === 2 ? 700 : 400 }) + line(480, y + 18, 1216, y + 18, "#E2DDD5");
  });
  ["#141413", "#1D4ED8", "#FACC15", "#EFECE6"].forEach((c, i) => (s += r(64 + i * 288, 576, 272, 90, c) + t(64 + i * 288, 694, c, { size: 14, font: MONO })));
  return svg(1280, 720, s);
}

function poster() {
  let s = r(0, 0, 960, 1200, "#F3EEE3") + r(64, 64, 832, 640, "#C2410C") + circle(480, 420, 250, "#F3EEE3") + r(230, 420, 500, 284, "#C2410C");
  range(6).forEach((i) => (s += r(230, 440 + i * 44, 500, 8 + i * 5, "#F3EEE3")));
  s += t(56, 860, "Kalaya", { size: 190, font: SERIF, fill: "#141413" }) + t(64, 980, "season of letters", { size: 78, font: SERIF, italic: true, fill: "#C2410C" }) + line(64, 1030, 896, 1030, "#141413", 3);
  s += t(64, 1076, "Exhibition", { size: 24, weight: 700 }) + t(64, 1112, "12 June — 30 June", { size: 20, font: MONO }) + t(520, 1076, "Lionel Wendt Gallery", { size: 24, weight: 700 }) + t(520, 1112, "Colombo · Free entry", { size: 20, font: MONO });
  return svg(960, 1200, s);
}

function icons() {
  let s = r(0, 0, 1200, 900, "#E7EEF0") + t(60, 80, "Wayfinding glyphs", { size: 40, font: SERIF, fill: "#13293D" }) + t(1140, 76, "24u grid · 2u stroke", { size: 16, font: MONO, anchor: "end", fill: "#13293D" });
  const glyphs = ["M3 11 L12 3 L21 11 V21 H3 Z", "M4 7 H20 L18 20 H6 Z M9 7 V4 H15 V7", "M12 3 A9 9 0 1 0 12.01 3 M12 7 V12 L16 14", "M4 12 H20 M14 6 L20 12 L14 18", "M3 6 H21 V18 H3 Z M3 10 H21", "M12 21 C6 14 5 12 5 9 A7 7 0 0 1 19 9 C19 12 18 14 12 21 Z", "M4 20 L4 4 L20 12 Z", "M5 5 L19 19 M19 5 L5 19", "M4 9 H16 A4 4 0 0 1 16 17 H4 Z M7 3 V6 M11 3 V6", "M3 17 L9 9 L13 14 L16 11 L21 17 Z", "M12 4 V20 M4 12 H20", "M4 13 L9 18 L20 6", "M12 3 L21 8 V16 L12 21 L3 16 V8 Z M3 8 L12 13 L21 8 M12 13 V21", "M8 8 A4 4 0 1 0 8.01 8 M2 21 C3 16 13 16 14 21 M16 7 H22 M19 4 V10", "M4 4 H10 V10 H4 Z M14 4 H20 V10 H14 Z M4 14 H10 V20 H4 Z M14 14 H20 V20 H14 Z", "M3 12 C7 5 17 5 21 12 C17 19 7 19 3 12 Z M12 9 A3 3 0 1 0 12.01 9"];
  glyphs.forEach((d, i) => {
    const x = 60 + (i % 4) * 270;
    const y = 120 + Math.floor(i / 4) * 188;
    s += r(x, y, 252, 170, i === 5 ? "#13293D" : "#F8FAFA") + `<g transform="translate(${x + 78} ${y + 37}) scale(4)">${shape(d, "none", i === 5 ? "#FACC15" : "#13293D", 2)}</g>`;
  });
  return svg(1200, 900, s);
}

function wordmark() {
  let s = r(0, 0, 1280, 800, "#0B3B2E");
  range(12).forEach((i) => (s += line(80, 120 + i * 52, 1200, 120 + i * 52, "#17513F")));
  s += t(640, 440, "Ledgerline", { size: 220, font: SERIF, fill: "#BFE8D4", anchor: "middle" }) + r(200, 492, 880, 10, "#BFE8D4") + r(200, 520, 560, 10, "#BFE8D4") + r(200, 548, 240, 10, "#FACC15");
  s += t(80, 80, "Primary wordmark", { size: 18, font: MONO, fill: "#BFE8D4" }) + t(1200, 760, "Clear space = 1 rule interval", { size: 18, font: MONO, fill: "#BFE8D4", anchor: "end" });
  return svg(1280, 800, s);
}

function fallback() {
  let s = r(0, 0, 1280, 800, "#EFECE6");
  range(13).forEach((i) => (s += line(64 + i * 96, 0, 64 + i * 96, 800, "#D8D2C7")));
  s += r(352, 280, 576, 240, "#F7F5F0") + t(640, 400, "Shipped project", { size: 76, font: SERIF, anchor: "middle" }) + r(500, 440, 280, 36, "#FACC15", 2) + t(640, 464, "Preview unavailable at build", { size: 16, anchor: "middle", weight: 600 });
  return svg(1280, 800, s);
}

const initials = portfolioConfig.identity.fullName.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");

function monogram() {
  let s = r(0, 0, 512, 512, "#141413", 24);
  range(5).forEach((i) => (s += line(64 + i * 96, 40, 64 + i * 96, 472, "#2F2F2C", 2) + line(40, 64 + i * 96, 472, 64 + i * 96, "#2F2F2C", 2)));
  s += shape("M96 448 V224 A160 160 0 0 1 416 224 V448", "none", "#F7F5F0", 16) + t(256, 352, initials, { size: 196, font: SERIF, fill: "#F7F5F0", anchor: "middle" }) + r(96, 400, 320, 20, "#FACC15");
  return svg(512, 512, s);
}

function social(avatar: string) {
  const { identity } = portfolioConfig;
  let s = r(0, 0, 1200, 630, "#F7F5F0") + line(64, 100, 1136, 100, "#141413") + t(64, 76, identity.studioName, { size: 26, font: SERIF }) + t(1136, 74, `${identity.city} · Portfolio`, { size: 16, font: MONO, anchor: "end" });
  s += t(64, 232, identity.manifesto.lead, { size: 82, font: SERIF }) + t(64, 322, identity.manifesto.accent, { size: 82, font: SERIF, italic: true, fill: "#1D4ED8" }) + t(64, 396, "identities that hold up", { size: 82, font: SERIF }) + t(64, 478, "in print.", { size: 82, font: SERIF });
  s += r(64, 530, 372, 46, "#FACC15", 2) + t(84, 560, identity.discipline, { size: 20, weight: 700 }) + t(462, 560, identity.fullName, { size: 20 });
  s += `<image x="820" y="140" width="316" height="420" preserveAspectRatio="xMidYMid slice" href="data:image/jpeg;base64,${avatar}"/>`;
  return svg(1200, 630, s);
}

async function main() {
  await prepareFonts();
  const { default: sharp } = await import("sharp");
  const out = (file: string) => path.join(root, "public", file);
  mkdirSync(out("images"), { recursive: true });
  const jpg = async (markup: string, file: string) => sharp(Buffer.from(markup)).jpeg({ quality: 84, mozjpeg: true }).toFile(out(file));
  const shrink = async (file: string, width: number, height: number) => {
    const buffer = await sharp(out(file)).resize(width, height, { fit: "cover" }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    writeFileSync(out(file), buffer);
  };
  await shrink("images/avatar.jpg", 400, 400);
  await shrink("images/brand-photo-packaging.jpg", 1024, 1024);
  const plates: [string, string][] = [
    [ledgerBefore(), "images/redesign-before-1.jpg"],
    [ledgerAfter(), "images/redesign-after-1.jpg"],
    [harborBefore(), "images/redesign-before-2.jpg"],
    [harborAfter(), "images/redesign-after-2.jpg"],
    [fintechDesktop(), "images/ui-fintech-desktop.jpg"],
    [fintechMobile(), "images/ui-fintech-mobile.jpg"],
    [commerceDesktop(), "images/ui-commerce-desktop.jpg"],
    [commerceMobile(), "images/ui-commerce-mobile.jpg"],
    [monsoonPlate(), "images/brand-system-1.jpg"],
    [typePlate(), "images/brand-system-2.jpg"],
    [poster(), "images/brand-poster.jpg"],
    [icons(), "images/brand-icons.jpg"],
    [wordmark(), "images/brand-wordmark.jpg"],
    [fallback(), "images/project-fallback.jpg"],
  ];
  for (const [markup, file] of plates) await jpg(markup, file);
  const portrait = (await sharp(out("images/avatar.jpg")).toBuffer()).toString("base64");
  await jpg(social(portrait), "og.jpg");
  const mark = Buffer.from(monogram());
  for (const [file, size] of [["logo.png", 512], ["favicon.png", 64], ["apple-touch-icon.png", 180]] as const) {
    await sharp(mark).resize(size, size).png({ compressionLevel: 9, palette: true }).toFile(out(file));
  }
}

main();
