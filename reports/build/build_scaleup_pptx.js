// 擴展挑戰盤點簡報：NODE_PATH=$PWD/node_modules node build_scaleup_pptx.js
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require("/root/.claude/skills/synced/43161c45-ea9a-4b18-a3b3-e0e07d3cd14d_c743e592-211a-4a44-8f1b-8ed7c869972d/pptx/scripts/apply_theme.js");
const D = require("./scaleup_data.js");

const OUT = path.resolve(__dirname, "..", "GW級SOFC_擴展挑戰盤點_簡報_2026-12-18.pptx");
const THEME = {
  name: "SOFC Ember", headFontFace: "Microsoft JhengHei", bodyFontFace: "Microsoft JhengHei",
  colors: { dk1: "1B1F24", lt1: "FFFFFF", dk2: "1E2B38", lt2: "F2F4F6", accent1: "D9541E", accent2: "1F6F8B",
    accent3: "E3A33B", accent4: "6B7A89", accent5: "4E9A5B", accent6: "B23A48", hlink: "1F6F8B", folHlink: "6B7A89" },
};
const HEX = THEME.colors;
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "GW 級 SOFC 電廠擴展挑戰全面盤點";
pres.author = "SOFCTopics";
const C = pres.SchemeColor;

pres.defineSlideMaster({ title: "TITLE", background: { color: C.text2 }, objects: [
  { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.2, w: 11.7, h: 1.5, fontSize: 44, bold: true, color: C.background1, valign: "bottom", align: "left", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.85, w: 11.7, h: 1.0, fontSize: 22, color: C.accent3, valign: "top", align: "left", margin: 0 }, text: "" } },
] });
pres.defineSlideMaster({ title: "SECTION", background: { color: C.text2 }, objects: [
  { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 2.3, w: 11.7, h: 0.6, fontSize: 18, color: C.accent3, align: "left", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.9, w: 11.7, h: 1.4, fontSize: 40, bold: true, color: C.background1, valign: "top", align: "left", margin: 0 }, text: "" } },
], slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: C.accent4, align: "right" } });
pres.defineSlideMaster({ title: "CONTENT", background: { color: C.background1 }, margin: [0.5, 0.6, 0.7, 0.6], objects: [
  { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 12.1, h: 0.9, fontSize: 30, bold: true, color: C.text2, valign: "middle", align: "left", margin: 0 }, text: "" } },
  { text: { text: "SOFCTopics｜GW 級 SOFC 擴展挑戰盤點｜2026-12-18", options: { x: 0.6, y: 6.95, w: 8, h: 0.3, fontSize: 10, color: C.accent4, margin: 0 } } },
], slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: C.accent4, align: "right" } });

async function icon(Comp) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#FFFFFF", size: 256 }));
  return "image/png;base64," + (await sharp(Buffer.from(svg)).png().toBuffer()).toString("base64");
}
async function iconCircle(s, Comp, x, y, d, fill, name) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" }, objectName: name + "-circle" });
  const p = d * 0.24;
  s.addImage({ data: await icon(Comp), x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p, objectName: name + "-glyph", altText: name });
}
const card = (s, x, y, w, h, name, fill = C.background2) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { type: "none" }, objectName: name });
const txt = (s, t, o) => s.addText(t, { isTextBox: true, margin: 0, valign: "top", color: C.text1, fontSize: 14, ...o });
const content = (sec) => pres.addSlide({ masterName: "CONTENT", sectionTitle: sec });
const hdr = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.text2 }, fontSize: 13 } });
const cell = (t, o = {}) => ({ text: t, options: { fontSize: 12, ...o } });
const tblOpts = (o) => ({ border: { type: "solid", pt: 0.5, color: "D5DAE0" }, fontFace: "Microsoft JhengHei", valign: "middle", margin: [0.04, 0.08, 0.04, 0.08], ...o });
const axis = () => ({
  catAxisLabelColor: HEX.accent4, valAxisLabelColor: HEX.accent4, catAxisLabelFontSize: 12, valAxisLabelFontSize: 11,
  valGridLine: { color: "E3E6EA", size: 0.75 }, catGridLine: { style: "none" },
  catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt", titleFontFace: "+mn-lt", valAxisTitleFontFace: "+mn-lt",
  showValue: true, dataLabelFontSize: 12, dataLabelColor: HEX.dk1, showLegend: false,
});
const L = Object.fromEntries(D.LAYERS.map((l) => [l.key, l]));
const shortEv = (it, k = 0) => it.ev[k][0];

function layerTable(s, items, opts = {}) {
  const withFix = opts.fix !== false;
  const head = [hdr("#"), hdr("挑戰"), hdr("關鍵佐證"), ...(withFix ? [hdr("對策")] : [])];
  const rows = items.map((it) => [
    cell(it.id, { bold: true, color: C.accent1 }), cell(it.title, { bold: true, color: C.text2 }),
    cell(it.ev.slice(0, opts.nev || 1).map((e) => e[0]).join("；")),
    ...(withFix ? [cell(it.fix)] : []),
  ]);
  s.addTable([head, ...rows], tblOpts({ x: opts.x || 0.6, y: opts.y || 1.45, w: opts.w || 12.1, colW: opts.colW || (withFix ? [0.6, 2.2, 5.5, 3.8] : [0.6, 2.4, 9.1]), rowH: opts.rowH, objectName: opts.name || "layer-table" }));
}

async function main() {
  // ===== 開場 =====
  pres.addSection({ title: "開場" });
  let s = pres.addSlide({ masterName: "TITLE", sectionTitle: "開場" });
  s.addText("GW 級 SOFC 電廠擴展挑戰", { placeholder: "title" });
  s.addText("33 項挑戰、佐證與嚴重度排序｜不含 RAIBA｜2026-12-18", { placeholder: "body" });
  await iconCircle(s, fa.FaLayerGroup, 0.8, 1.2, 0.75, C.accent1, "title-icon");
  txt(s, "每項佐證標有 evidence layer：【外部】【推算】【假說】【未知】，並註明閱讀深度（全文／摘要／二手）。嚴重度排序屬【假說】。", { x: 0.8, y: 6.2, w: 11.7, h: 0.6, fontSize: 13, color: C.background2 });
  s.addNotes("原始題目中，Gemini 對擴展挑戰只列了熱流分布、周邊設備與經濟性兩項。這份簡報把它展開成 33 項、六個層級。本次刻意排除 RAIBA，只看挑戰本身。");

  s = content("開場");
  s.addText("結論：33 項挑戰，資本支出是最大門檻", { placeholder: "title" });
  const stats = [
    [fa.FaDollarSign, "$4.8–5.7k", "現況資本支出 $/kW", "競爭門檻約 $1.7–2.45k，差 2–3 倍", C.accent6],
    [fa.FaRecycle, "137–200", "MW／年換堆量", "機隊劣化 0.7–3.2 %/kh", C.accent1],
    [fa.FaIndustry, "4 年", "全球 SOFC 出貨", "一座 1 GW 電廠吃掉的量", C.accent1],
    [fa.FaTools, "86%", "故障不在燃料電池模組", "電堆只佔 1–2%（ene.field）", C.accent1],
  ];
  for (let i = 0; i < 4; i++) {
    const x = 0.6 + i * 3.08, y = 1.55, w = 2.86, h = 4.55;
    card(s, x, y, w, h, `stat-${i}`);
    await iconCircle(s, stats[i][0], x + 0.3, y + 0.3, 0.6, stats[i][4], `stat-icon-${i}`);
    txt(s, stats[i][1], { x: x + 0.3, y: y + 1.15, w: w - 0.5, h: 0.8, fontSize: 30, bold: true, color: C.text2, valign: "middle" });
    txt(s, stats[i][2], { x: x + 0.3, y: y + 2.05, w: w - 0.5, h: 0.7, fontSize: 16, bold: true, color: C.accent1 });
    txt(s, stats[i][3], { x: x + 0.3, y: y + 2.85, w: w - 0.5, h: 1.4, fontSize: 14 });
  }
  txt(s, "SOFC 在 GW 級也有優勢：低 NOx、用水少、低壓進氣、陽極尾氣利於碳捕集、可分期建置。", { x: 0.6, y: 6.3, w: 12.1, h: 0.45, fontSize: 15, bold: true, color: C.text2 });
  s.addNotes("四個數字。資本支出現況約每 kW 4,800 到 5,700 美元，要降到 1,700 到 2,450 才能跟燃氣複循環競爭。1 GW 每年要換 137 到 200 MW 的電堆。一座電廠等於 2022 年全球 SOFC 出貨量的 4 年。歐洲實場數據顯示 86% 的故障跟燃料電池模組無關，電堆只佔 1 到 2%。");

  s = content("開場");
  s.addText("規模感：1 GW 是資料中心等級的機隊管理", { placeholder: "title" });
  for (let i = 0; i < D.SCALE.length; i++) {
    const [big, lab, note] = D.SCALE[i];
    const x = 0.6 + (i % 3) * 4.07, y = 1.5 + Math.floor(i / 3) * 2.45, w = 3.85, h = 2.2;
    card(s, x, y, w, h, `scale-${i}`);
    txt(s, big, { x: x + 0.3, y: y + 0.25, w: w - 0.5, h: 0.8, fontSize: 26, bold: true, color: C.accent1, valign: "middle" });
    txt(s, lab, { x: x + 0.3, y: y + 1.1, w: w - 0.5, h: 0.4, fontSize: 16, bold: true, color: C.text2 });
    txt(s, note, { x: x + 0.3, y: y + 1.5, w: w - 0.5, h: 0.6, fontSize: 13, color: C.accent4 });
  }
  txt(s, "全部為【推算】，算式見佐證檔案。", { x: 0.6, y: 6.45, w: 12.1, h: 0.35, fontSize: 12, color: C.accent4 });
  s.addNotes("1 GW 需要數百萬到數千萬片電池、數萬個電堆。每天要換十幾到三十幾個電堆或模組。高溫周邊設備的故障約每 10 天一次。這已經不是傳統電廠「少數大機組」的思維，而是資料中心等級的機隊管理，再加上化工廠等級的燃料處理。");

  s = content("開場");
  s.addText("規模放大用三種方式讓問題變難", { placeholder: "title" });
  const mech = [[fa.FaChartLine, C.accent1], [fa.FaBullseye, C.accent6], [fa.FaCubes, C.accent2]];
  for (let i = 0; i < 3; i++) {
    const [name, desc, ex] = D.MECHANISMS[i];
    const x = 0.6 + i * 4.07, y = 1.5, w = 3.85, h = 4.9;
    card(s, x, y, w, h, `mech-${i}`);
    await iconCircle(s, mech[i][0], x + 0.3, y + 0.3, 0.7, mech[i][1], `mech-icon-${i}`);
    txt(s, name, { x: x + 0.3, y: y + 1.2, w: w - 0.5, h: 0.5, fontSize: 22, bold: true, color: C.text2 });
    txt(s, desc, { x: x + 0.3, y: y + 1.8, w: w - 0.5, h: 1.3, fontSize: 15 });
    txt(s, "例子", { x: x + 0.3, y: y + 3.2, w: w - 0.5, h: 0.35, fontSize: 13, bold: true, color: C.accent1 });
    txt(s, ex, { x: x + 0.3, y: y + 3.55, w: w - 0.5, h: 1.2, fontSize: 13, color: C.text1 });
  }
  s.addNotes("判斷一項挑戰到 GW 級會不會變嚴重，可以問三件事：它會不會隨件數線性放大、會不會形成共因失效、能不能享受規模經濟。SOFC 的麻煩在於三種都中。");

  s = content("開場");
  s.addText("33 項挑戰，分布在六個層級", { placeholder: "title" });
  for (let i = 0; i < D.LAYERS.length; i++) {
    const Ly = D.LAYERS[i];
    const x = 0.6 + (i % 3) * 4.07, y = 1.45 + Math.floor(i / 3) * 2.6, w = 3.85, h = 2.45;
    card(s, x, y, w, h, `layer-${i}`);
    txt(s, `${"一二三四五六"[i]}、${Ly.name}`, { x: x + 0.25, y: y + 0.18, w: w - 1.0, h: 0.4, fontSize: 16, bold: true, color: C.text2 });
    txt(s, `${Ly.items.length}`, { x: x + w - 0.85, y: y + 0.1, w: 0.6, h: 0.5, fontSize: 24, bold: true, color: C.accent1, align: "right" });
    txt(s, Ly.items.map((it) => it.title).join("、"), { x: x + 0.25, y: y + 0.7, w: w - 0.5, h: 1.6, fontSize: 12, color: C.text1 });
  }
  s.addNotes("六個層級從微觀到宏觀：電池電堆物理、系統與周邊設備、電網、製造與供應鏈、電廠、經濟與融資。後面每個層級一到兩頁，列出每項挑戰的關鍵佐證和對策。");

  // ===== 層級一 =====
  pres.addSection({ title: "層級一：電池與電堆" });
  s = content("層級一：電池與電堆");
  s.addText("層級一：電池與電堆物理（1/2）", { placeholder: "title" });
  layerTable(s, L.L1.items.slice(0, 5), { rowH: [0.4, 0.95, 0.95, 0.85, 0.95, 0.95], name: "l1a" });
  s.addNotes("熱梯度、流量分配、重組與積碳、燃料雜質、陰極側污染。其中燃料雜質是典型的共因風險：一次脫硫床穿透，就會同時毒化大量電堆。");

  s = content("層級一：電池與電堆");
  s.addText("層級一：電池與電堆物理（2/2）", { placeholder: "title" });
  layerTable(s, L.L1.items.slice(5), { rowH: [0.4, 1.05, 1.05, 1.0, 1.05], name: "l1b" });
  s.addNotes("劣化與壽命直接決定換堆頻率。電堆間差異在 GW 級特別重要：同一家製造商的兩台模組，劣化速率可以差 2.5 倍。");

  s = content("層級一：電池與電堆");
  s.addText("ppb 級的雜質，乘上 GW 級的流量", { placeholder: "title" });
  card(s, 0.6, 1.45, 4.6, 5.15, "h2s-card", C.text2);
  txt(s, "0.125 ppm", { x: 0.95, y: 1.75, w: 4.0, h: 0.9, fontSize: 40, bold: true, color: C.accent3 });
  txt(s, "H₂S 讓甲烷重組率在 10 小時內從 >95% 掉到 <10%", { x: 0.95, y: 2.75, w: 4.0, h: 1.0, fontSize: 16, bold: true, color: C.background1 });
  txt(s, "Ni-ScSZ 電池、800 °C（Wasajja 2021）【外部，摘要】\n\n脫硫床一旦穿透，會同時影響大量電堆：典型的共因風險。", { x: 0.95, y: 3.9, w: 4.0, h: 2.4, fontSize: 13, color: C.background2 });
  s.addChart(pres.charts.BAR, [{ name: "陰極劣化", labels: ["無 Cr 源", "緻密塗層", "多孔塗層", "裸 Crofer 連接板"], values: [12, 20, 55, 109] }], {
    x: 5.6, y: 1.45, w: 7.1, h: 5.15, barDir: "bar", catAxisOrientation: "maxMin", chartColors: [HEX.accent1], barGapWidthPct: 60,
    showTitle: true, title: "鉻揮發對陰極劣化（mΩ·cm²/kh，Talic 2023）", titleFontSize: 14, titleColor: HEX.dk2,
    dataLabelPosition: "outEnd", valAxisMinVal: 0, valAxisMaxVal: 130, valAxisMajorUnit: 20, objectName: "cr-chart", ...axis(),
  });
  s.addNotes("左邊是燃料側：0.125 ppm 的硫化氫就能在 10 小時內毒化重組。右邊是空氣側：未塗層的連接板讓陰極劣化變成 9 倍，濕度還會再乘 3。GW 級的燃料與空氣流量極大，ppb 級的雜質總量也跟著放大。");

  // ===== 層級二 =====
  pres.addSection({ title: "層級二：系統" });
  s = content("層級二：系統");
  s.addText("層級二：系統與周邊設備（7 項）", { placeholder: "title" });
  layerTable(s, L.L2.items, { fix: false, nev: 2, rowH: [0.4, 0.72, 0.72, 0.62, 0.72, 0.55, 0.55, 0.72], name: "l2" });
  s.addNotes("周邊設備主導成本與故障；高溫轉動件沒有成熟的現成品；加壓混合循環效率最高，但陰極容積是渦輪原流道的 200 倍，容易失速，目前沒有超過 1 MW 的實證。水管理是 SOFC 的相對優勢。");

  s = content("層級二：系統");
  s.addText("實場故障主要不在電堆，而在周邊設備", { placeholder: "title" });
  s.addChart(pres.charts.BAR, [{ name: "佔全部故障", labels: ["與燃料電池模組無關", "重組器＋逆變器", "電堆（1–2%）"], values: [86, 12, 1.5] }], {
    x: 0.6, y: 1.45, w: 7.4, h: 5.15, barDir: "bar", catAxisOrientation: "maxMin", chartColors: [HEX.accent2], barGapWidthPct: 55,
    showTitle: true, title: "歐洲 ene.field 實場 1,046 台的故障來源（%）", titleFontSize: 14, titleColor: HEX.dk2,
    valAxisMinVal: 0, valAxisMaxVal: 100, valAxisMajorUnit: 20, objectName: "fail-chart", ...axis(), dataLabelPosition: "outEnd", dataLabelFormatCode: "General",
  });
  const bopc = [["約 70%", "250 kW 系統的成本在周邊設備（Battelle 2016）"], ["40,000 h", "熱交換器、高溫閥 MTBF（GE 2004）"], ["約每 10 天", "GW 級高溫主件故障一次【推算】"]];
  bopc.forEach(([b, d], i) => {
    const y = 1.45 + i * 1.75;
    card(s, 8.4, y, 4.3, 1.55, `bop-${i}`);
    txt(s, b, { x: 8.65, y: y + 0.18, w: 3.8, h: 0.6, fontSize: 26, bold: true, color: C.accent1 });
    txt(s, d, { x: 8.65, y: y + 0.85, w: 3.8, h: 0.6, fontSize: 13 });
  });
  s.addNotes("ene.field 是歐洲 1,046 台燃料電池熱電共生機組的實場試驗。電堆故障只佔 1 到 2%，86% 的故障跟燃料電池模組無關。成本上，250 kW 系統約 70% 在周邊設備。放大到 GW 級，這些元件的件數成千上萬，故障就變成常態事件。");

  // ===== 層級三 =====
  pres.addSection({ title: "層級三：電網" });
  s = content("層級三：電網");
  s.addText("層級三：電網（3 項）", { placeholder: "title" });
  layerTable(s, L.L3.items, { fix: false, nev: 2, y: 1.45, colW: [0.6, 2.6, 8.9], rowH: [0.4, 0.75, 1.05, 1.05], name: "l3" });
  const grid = [["1,711 MW", "2022 Odessa 事件中逆變器型電源一次掉載（NERC）"], ["1.2–1.5 p.u.", "逆變器型電源的故障電流上限（NREL 2025）"], ["> 1 天", "冷啟動回到工作溫度（SOEC 數據，套用屬假說）"]];
  grid.forEach(([b, d], i) => {
    const x = 0.6 + i * 4.07;
    card(s, x, 5.0, 3.85, 1.6, `grid-${i}`);
    txt(s, b, { x: x + 0.3, y: 5.15, w: 3.3, h: 0.6, fontSize: 26, bold: true, color: C.accent1 });
    txt(s, d, { x: x + 0.3, y: 5.8, w: 3.3, h: 0.7, fontSize: 13 });
  });
  s.addNotes("GW 級 SOFC 電廠就是一座大型逆變器型電源電廠：沒有慣量、故障電流有限，還要符合穿越規範。FuelCell Energy 的原型機就曾多次因電網擾動跳到熱待機。冷啟動以天計，SOFC 基本上只能當基載。");

  // ===== 層級四 =====
  pres.addSection({ title: "層級四：製造" });
  s = content("層級四：製造");
  s.addText("層級四：製造與供應鏈（5 項）", { placeholder: "title" });
  layerTable(s, L.L4.items, { nev: 2, rowH: [0.4, 1.0, 1.05, 0.85, 1.0, 0.8], name: "l4" });
  s.addNotes("一座 1 GW 電廠就吃掉多年的全球產量；鈧的市場極小，且受中國出口管制；電堆無法拆修；規模經濟幾乎不存在；換堆等於持續運作一條生產線。");

  s = content("層級四：製造");
  s.addText("一座電廠，吃掉全球 4 年的 SOFC 出貨", { placeholder: "title" });
  s.addChart(pres.charts.BAR, [{ name: "MW", labels: ["1 GW 電廠首批電堆", "每年換堆（壽命 5 年）", "每年換堆（壽命 7.3 年）", "2022 年全球 SOFC 出貨"], values: [1000, 200, 137, 249] }], {
    x: 0.6, y: 1.45, w: 7.4, h: 5.15, barDir: "bar", catAxisOrientation: "maxMin", chartColors: [HEX.accent1], barGapWidthPct: 55,
    showTitle: true, title: "電堆需求與全球出貨（MW）", titleFontSize: 14, titleColor: HEX.dk2,
    dataLabelPosition: "outEnd", dataLabelFormatCode: "#,##0", valAxisMinVal: 0, valAxisMaxVal: 1200, valAxisMajorUnit: 200, objectName: "cap-chart", ...axis(),
  });
  card(s, 8.4, 1.45, 4.3, 2.45, "sc-card", C.text2);
  txt(s, "20–47%", { x: 8.65, y: 1.65, w: 3.8, h: 0.7, fontSize: 32, bold: true, color: C.accent3 });
  txt(s, "若用含鈧電解質，1 GW 可能吃掉的全球氧化鈧年產量【推算，未確認】", { x: 8.65, y: 2.4, w: 3.8, h: 1.3, fontSize: 13, color: C.background1 });
  card(s, 8.4, 4.1, 4.3, 2.5, "bosch-card");
  txt(s, "Bosch 2025 年退出", { x: 8.65, y: 4.3, w: 3.8, h: 0.5, fontSize: 20, bold: true, color: C.accent6 });
  txt(s, "\"The stationary hydrogen-to-power markets in Europe had not developed as Bosch expected\"（Ceres 2025）", { x: 8.65, y: 4.85, w: 3.8, h: 1.6, fontSize: 13, italic: true });
  s.addNotes("2022 年全球 SOFC 出貨 249 MW。一座 1 GW 電廠的首批電堆就等於 4 年的量，之後每年換堆還要 137 到 200 MW。材料方面，鎳和釔不是瓶頸，鈧才是：全球年產只有約 80 噸，2025 年起受中國出口管制。產業面，Bosch 在 2025 年退出 SOFC。");

  // ===== 層級五 =====
  pres.addSection({ title: "層級五：電廠" });
  s = content("層級五：電廠");
  s.addText("層級五：電廠（6 項）", { placeholder: "title" });
  layerTable(s, L.L5.items, { fix: false, nev: 2, colW: [0.6, 2.2, 9.3], rowH: [0.4, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72], name: "l5" });
  s.addNotes("佔地、燃氣供應、排放許可、安全規範、碳捕集、人力運維。排放許可要特別注意：Bloom 曾因含苯的脫硫罐違反危險廢棄物法規被罰。碳捕集則是 SOFC 在 GW 級的潛在差異化。");

  // ===== 層級六 =====
  pres.addSection({ title: "層級六：經濟" });
  s = content("層級六：經濟");
  s.addText("層級六：經濟與融資——資本支出要降一半以上", { placeholder: "title" });
  s.addChart(pres.charts.BAR, [{ name: "$/kW", labels: ["燃料電池 10 MW（EIA 2020）", "韓國忠州 40 MW（推算）", "競爭門檻上限（≤1.2×NGCC）", "競爭門檻（與 NGCC 打平）", "NGCC 418 MW（EIA 2020）", "NGCC 1,083 MW（EIA 2020）"], values: [6700, 5000, 2450, 1720, 1084, 958] }], {
    x: 0.6, y: 1.45, w: 7.4, h: 5.15, barDir: "bar", catAxisOrientation: "maxMin", chartColors: [HEX.accent2], barGapWidthPct: 50,
    showTitle: true, title: "每 kW 資本支出（美元）", titleFontSize: 14, titleColor: HEX.dk2,
    dataLabelPosition: "outEnd", dataLabelFormatCode: "#,##0", valAxisMinVal: 0, valAxisMaxVal: 8000, valAxisMajorUnit: 2000, objectName: "capex-chart", ...axis(), catAxisLabelFontSize: 11,
  });
  L.L6.items.forEach((it, i) => {
    const y = 1.45 + i * 1.75;
    card(s, 8.4, y, 4.3, 1.55, `l6-${i}`);
    txt(s, `${it.id} ${it.title}`, { x: 8.65, y: y + 0.15, w: 3.8, h: 0.4, fontSize: 15, bold: true, color: C.text2 });
    txt(s, it.ev[0][0], { x: 8.65, y: y + 0.6, w: 3.8, h: 0.85, fontSize: 12 });
  });
  s.addNotes("韓國忠州 40 MW 約每 kW 4,840 到 5,160 美元，圖中取約 5,000。我們的模型顯示，要降到 1,720 才能跟燃氣複循環打平。融資面，大型燃料電池園區的歷史不平順，廠商擔保都有上限。政策面，韓國清潔氫標案嚴重認購不足。");

  // ===== 綜合 =====
  pres.addSection({ title: "綜合" });
  s = content("綜合");
  s.addText("嚴重度前 10 名【假說】", { placeholder: "title" });
  s.addTable([[hdr("#"), hdr("編號"), hdr("挑戰"), hdr("為什麼排這裡")],
    ...D.TOP10.map((r, i) => [cell(String(i + 1), { bold: true, color: i < 3 ? C.accent1 : C.text1 }), cell(r[0]), cell(r[1], { bold: true, color: C.text2 }), cell(r[2])])],
    tblOpts({ x: 0.6, y: 1.45, w: 12.1, colW: [0.6, 1.4, 4.0, 6.1], rowH: 0.46, objectName: "top10" }));
  s.addNotes("評分方式是嚴重度乘以規模放大程度乘以佐證強度。資本支出排第一，因為就算其他挑戰都解決了，成本仍差 2 到 3 倍。第二、三名決定電廠能不能建起來、能不能穩定運轉。");

  s = content("綜合");
  s.addText("跟 NGCC 比，SOFC 在 GW 級的相對優勢", { placeholder: "title" });
  s.addTable([[hdr("面向"), hdr("SOFC"), hdr("NGCC"), hdr("出處")],
    ...D.ADVANTAGES.map((r) => [cell(r[0], { bold: true, color: C.text2 }), cell(r[1], { color: C.accent5, bold: true }), cell(r[2]), cell(r[3], { color: C.accent4 })])],
    tblOpts({ x: 0.6, y: 1.45, w: 12.1, colW: [2.2, 4.0, 3.2, 2.7], rowH: 0.62, objectName: "adv" }));
  txt(s, "這些優勢不能抵銷前面的挑戰，但會影響選址、許可與政策論述。", { x: 0.6, y: 6.1, w: 12.1, h: 0.4, fontSize: 14, bold: true, color: C.accent2 });
  s.addNotes("SOFC 不是只有缺點。低 NOx、省水、低壓進氣、陽極尾氣利於碳捕集，都是燃氣複循環比不上的地方。另外，現行聯邦溫室氣體標準的條文沒有涵蓋燃料電池，但這需要律師確認。");

  s = content("綜合");
  s.addText("研究缺口：查不到、但會影響判斷的數據", { placeholder: "title" });
  D.GAPS.forEach(([g, k], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.6 + col * 6.1, y = 1.5 + row * 0.98;
    card(s, x, y, 5.9, 0.82, `gap-${i}`);
    txt(s, k, { x: x + 0.2, y, w: 1.0, h: 0.82, fontSize: 13, bold: true, color: C.accent1, valign: "middle" });
    txt(s, g, { x: x + 1.2, y, w: 4.55, h: 0.82, fontSize: 13, valign: "middle" });
  });
  s.addNotes("這十項數據目前查不到公開資料，但會直接影響前面的判斷，也都登記在 repo 的待查清單裡。");

  s = pres.addSlide({ masterName: "SECTION", sectionTitle: "綜合" });
  s.addText("建議下一步", { placeholder: "body" });
  s.addText("先處理最大的門檻，再補最關鍵的數據", { placeholder: "title" });
  const nexts = [["資本支出拆解", "找出最大降本槓桿"], ["機隊數據", "大型園區的容量因數與換堆紀錄"], ["供應鏈盤點", "電堆供應商產能與多源採購"], ["併網研究", "穿越、故障電流與儲能配置"], ["燃料處理", "脫硫監測與冗餘設計"]];
  nexts.forEach(([a, b], i) => {
    const x = 0.8 + i * 2.38, y = 4.65;
    s.addShape(pres.shapes.OVAL, { x, y, w: 0.6, h: 0.6, fill: { color: C.accent1 }, line: { type: "none" }, objectName: `next-${i}` });
    txt(s, String(i + 1), { x, y, w: 0.6, h: 0.6, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle" });
    txt(s, a, { x, y: y + 0.75, w: 2.2, h: 0.4, fontSize: 16, bold: true, color: C.background1 });
    txt(s, b, { x, y: y + 1.15, w: 2.2, h: 0.8, fontSize: 13, color: C.background2 });
  });
  s.addNotes("完整的佐證、出處與閱讀深度，在 SOFCTopics repo 的 docs/research/SCALE_UP_CHALLENGES 與 docs/sources/SCALEUP_A 到 D。詳細報告是另一份 Word 檔。");

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
}
main().catch((e) => { console.error(e); process.exit(1); });
