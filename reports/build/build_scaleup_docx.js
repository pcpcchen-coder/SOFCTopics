// 擴展挑戰盤點：詳細 Word 報告。node build_scaleup_docx.js
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, Table, TableRow, TableCell,
  WidthType, ShadingType, AlignmentType, LevelFormat, PageBreak, BorderStyle, Footer, PageNumber,
  TableOfContents,
} = require("docx");
const D = require("./scaleup_data.js");

const ROOT = path.resolve(__dirname, "..", "..");
const FIG = path.join(__dirname, "figs");
const OUT = path.join(ROOT, "reports", "GW級SOFC_擴展挑戰盤點_詳細報告_2026-12-18.docx");

const FONT = { ascii: "Calibri", hAnsi: "Calibri", eastAsia: "Microsoft JhengHei", cs: "Calibri" };
const ACCENT = "1F4E79", MUTED = "595959";

// ---- 參考文獻編號：依第一次引用順序 ----
const refOrder = [];
const refNo = (k) => { if (!k) return null; if (!refOrder.includes(k)) refOrder.push(k); return refOrder.indexOf(k) + 1; };
D.LAYERS.forEach((L) => L.items.forEach((it) => it.ev.forEach((e) => refNo(e[2]))));

function runs(text, base = {}) {
  const out = [];
  for (const p of text.split(/(\*\*[^*]+\*\*)/)) {
    if (!p) continue;
    if (p.startsWith("**")) out.push(new TextRun({ text: p.slice(2, -2), bold: true, font: FONT, ...base }));
    else out.push(new TextRun({ text: p, font: FONT, ...base }));
  }
  return out;
}
const P = (t, o = {}) => new Paragraph({ children: runs(t, o.run || {}), spacing: { after: 120, line: 300 }, ...o.para });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t, font: FONT })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t, font: FONT })] });
const LABEL = (t) => new Paragraph({ children: [new TextRun({ text: t, bold: true, font: FONT, color: ACCENT, size: 21 })], spacing: { before: 80, after: 40 }, keepNext: true });
const B = (t) => new Paragraph({ numbering: { reference: "bul", level: 0 }, children: runs(t), spacing: { after: 50, line: 290 } });
let numInst = 0;
const NUMS = (...items) => { numInst++; return items.map((t) => new Paragraph({ numbering: { reference: "num", level: 0, instance: numInst }, children: runs(t), spacing: { after: 60, line: 290 } })); };
const NOTE = (t) => new Paragraph({ children: runs(t, { color: MUTED, size: 19, italics: true }), spacing: { after: 120 } });
const gap = () => new Paragraph({ children: [], spacing: { after: 100 } });

function table(headers, rows, widths) {
  const border = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
  const borders = { top: border, bottom: border, left: border, right: border };
  const cell = (t, i, head) => new TableCell({
    width: { size: widths[i], type: WidthType.DXA }, borders,
    shading: head ? { type: ShadingType.CLEAR, fill: "DEEAF6", color: "auto" } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({ children: runs(String(t), { size: 19, bold: head || undefined }), spacing: { after: 0, line: 260 } })],
  });
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: widths,
    rows: [new TableRow({ tableHeader: true, children: headers.map((h, i) => cell(h, i, true)) }),
      ...rows.map((r) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, i, false)) }))],
  });
}
function figure(file, caption, wIn = 6.27) {
  const buf = fs.readFileSync(path.join(FIG, file));
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  const wpx = Math.round(wIn * 96), hpx = Math.round((wpx * h) / w);
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60 },
      children: [new ImageRun({ type: "png", data: buf, transformation: { width: wpx, height: hpx }, altText: { title: caption, description: caption, name: file } })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: runs(caption, { size: 19, color: MUTED }) }),
  ];
}
const evLine = (e) => {
  const n = refNo(e[2]);
  return `${e[0]}〔${e[1]}〕${n ? `［${n}］` : ""}`;
};

// =====================================================================
const C = [];
const add = (...xs) => xs.flat().forEach((x) => C.push(x));
const totalItems = D.LAYERS.reduce((a, L) => a + L.items.length, 0);

add(
  new Paragraph({ spacing: { before: 2400, after: 200 }, children: [new TextRun({ text: "GW 級天然氣 SOFC 電廠", font: FONT, size: 52, bold: true, color: ACCENT })] }),
  new Paragraph({ spacing: { after: 400 }, children: [new TextRun({ text: "擴展挑戰全面盤點：33 項挑戰、佐證、嚴重度排序與 Starbase 4.3 GW 案例", font: FONT, size: 34, color: ACCENT })] }),
  P("詳細報告｜2026-12-18｜範圍：不含 RAIBA", { run: { size: 24, color: MUTED } }),
  P("資料來源：SOFCTopics repository（docs/research/SCALE_UP_CHALLENGES.zh-TW.md 與 docs/sources/SCALEUP_A～D）", { run: { size: 21, color: MUTED } }),
  gap(), gap(),
  P("**閱讀說明：**每項佐證都標有 evidence layer 與閱讀深度——【外部】有外部出處；【推算】本研究自行計算；【假說】本研究的判斷或推論；【未知】查不到。閱讀深度：全文、摘要、二手。方括號內數字對應附錄 A 的參考文獻。嚴重度排序屬【假說】。", { run: { size: 21 } }),
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ children: [new TextRun({ text: "目錄", font: FONT, size: 32, bold: true, color: ACCENT })], spacing: { after: 200 } }),
  new TableOfContents("目錄", { hyperlink: true, headingStyleRange: "1-2" }),
  NOTE("（在 Word 中按右鍵 →「更新功能變數」即可產生頁碼）"),
  new Paragraph({ children: [new PageBreak()] }),
);

// ---- 1 執行摘要 ----
add(
  H1("1. 執行摘要"),
  P(`原始題目中，Gemini 對「Key Scale-Up Challenges」只列了兩項：熱與流體分布、周邊設備與經濟性。本報告排除 RAIBA，把它展開成 **${totalItems} 項挑戰、六個層級**，每項附「為什麼到 GW 級更難」、佐證與對策。`),
  ...NUMS(
    "**規模放大用三種方式讓問題變難：**線性放大（件數 × 故障率 = 天天發生的事件）、集中與共因風險（一個脫硫床、一條燃氣支線、一家供應商出事就影響數百 MW）、規模經濟缺席（同一模組複製數千次，單位成本幾乎不降）。",
    "**最關鍵的前三項【假說】：**資本支出（現況約 $4,800–5,700/kW，要降到約 $1,700–2,450/kW 才能跟 NGCC 競爭）；電堆壽命與更換物流（機隊實測劣化 0.7–3.2 %/kh，1 GW 每年換 137–200 MW）；製造產能（1 GW ≈ 2022 年全球 SOFC 出貨量的 4 年）。",
    "**最有衝擊力的新證據：**歐洲 ene.field 實場 86% 的故障與燃料電池模組無關、電堆只佔 1–2%；0.125 ppm H₂S 在 10 小時內讓重組率從 >95% 掉到 <10%；Bloom 因含苯脫硫罐違反 RCRA 罰款 $210,000；Bosch 2025 年退出 SOFC。",
    "**真實案例已經出現：**SpaceX 在 Starbase 申請約 4.3 GW 的 Bloom 燃料電池（第 13 章）。申請書的排放恰好等於型錄係數放大，CO 只比 PSD 主要污染源門檻少 2%；也顯示 AI 資料中心這類「搶時間」的買家會改變挑戰的優先順序。",
    "**SOFC 在 GW 級也有相對優勢：**低 NOx、用水少、低壓進氣、陽極尾氣利於碳捕集（乾基 CO₂ 約 95%）、可分期建置。",
  ),
);

// ---- 2 範圍與方法 ----
add(
  H1("2. 範圍與方法"),
  P("**範圍：**以天然氣為燃料、淨輸出 1 GW 的 SOFC 發電廠。刻意不討論 RAIBA（可重組陣列架構），以免讓架構方案影響對挑戰本身的判斷。"),
  P("**方法：**把挑戰分成六個層級，分四組平行查證：A 電池與電堆物理；B 周邊設備、系統整合與併網；C 製造、材料、供應鏈與經濟性；D 電廠、選址、法規、安全、環境與財務。先前已查證的 Bloom、劣化率、NETL 2022、熱循環數據直接沿用。"),
  P("**佐證原則：**每個數字附出處與閱讀深度；推算值附算式（見佐證檔案）；對公司的指控（Hindenburg、Hunterbrook）只陳述為指控，並附公司回應。"),
);

// ---- 3 規模感 ----
add(
  H1("3. 規模感：1 GW 到底有多大"),
  table(["數量", "項目", "說明"], D.SCALE, [2200, 2400, 4426]),
  gap(),
  P("這些數字說明：GW 級 SOFC 電廠的本質是「**資料中心等級的機隊管理**」，再加上「**化工廠等級的燃料處理**」。【推算】"),
);

// ---- 4 三種機制 ----
add(
  H1("4. 規模放大讓問題變難的三種機制"),
  table(["機制", "說明", "例子"], D.MECHANISMS, [2000, 3500, 3526]),
  gap(),
  P("後面六個層級的每一項挑戰，至少落在其中一種機制。判斷某項挑戰在 GW 級會不會變嚴重，可以先問：它是隨件數線性放大、會不會形成共因失效、以及能不能享受規模經濟。【假說】"),
);

// ---- 5–10 六個層級 ----
const FIGS_AFTER = {
  "1-5": ["su_fig4_chromium.png", "圖 1　鉻揮發對陰極劣化的影響（Talic et al. 2023）"],
  "2-1": ["su_fig1_failures.png", "圖 2　歐洲 ene.field 實場的故障來源（Nielsen et al. 2019）"],
  "4-1": ["su_fig3_capacity.png", "圖 3　一座 1 GW 電廠 vs 全球 SOFC 年出貨量"],
  "6-1": ["su_fig2_capex.png", "圖 4　資本支出：SOFC 現況、競爭門檻與 NGCC"],
};
D.LAYERS.forEach((L, li) => {
  add(
    ...(li === 0 ? [new Paragraph({ children: [new PageBreak()] })] : []),
    H1(`${li + 5}. 層級${"一二三四五六"[li]}：${L.name}（${L.items.length} 項）`),
    table(["#", "挑戰", "最關鍵的一個數字"], L.items.map((it) => [it.id, it.title, it.ev[0][0]]), [700, 2600, 5726]),
    gap(),
  );
  L.items.forEach((it) => {
    add(
      H2(`${it.id}　${it.title}`),
      LABEL("為什麼到 GW 級更難"),
      P(it.why),
      LABEL("佐證"),
      ...it.ev.map((e) => B(evLine(e))),
      LABEL("對策"),
      P(it.fix),
    );
    if (FIGS_AFTER[it.id]) add(...figure(...FIGS_AFTER[it.id]));
  });
});

// ---- 11 嚴重度 ----
add(
  new Paragraph({ children: [new PageBreak()] }),
  H1("11. 嚴重度排序（前 10 項）"),
  NOTE("評分方式：嚴重度（若不解決會不會擋住 GW 級）× 規模放大程度 × 佐證強度。屬【假說】。"),
  table(["排名", "編號", "挑戰", "為什麼排這裡"], D.TOP10.map((r, i) => [String(i + 1), ...r]), [800, 1300, 3000, 3926]),
  gap(),
  P("**排序的邏輯：**資本支出排第一，因為就算其他挑戰都解決了，現況與競爭門檻仍差 2–3 倍。第二、三名（壽命與換堆、產能）決定電廠能不能建起來、能不能穩定運轉。第四到第六名都屬於「共因或高頻事件」，到 GW 級才真正浮現。"),
);

// ---- 12 優勢 ----
add(
  H1("12. 跟 NGCC 比，SOFC 在 GW 級的相對優勢"),
  P("這些優勢不能抵銷前面的挑戰，但會影響選址、許可與政策論述。"),
  table(["面向", "SOFC", "NGCC", "出處"], D.ADVANTAGES, [1700, 2900, 2300, 2126]),
);

// ---- 13 Starbase 案例 ----
const S = D.STARBASE;
add(
  new Paragraph({ children: [new PageBreak()] }),
  H1("13. 案例：SpaceX Starbase 約 4.3 GW 燃料電池"),
  NOTE("證據邊界：4.3 GW 是向德州環境品質委員會（TCEQ）提出的申請容量，不是核准、合約、訂單或商轉容量。查核日 2026-12-18。"),
  H2("13.1 案例概要"),
  table(["項目", "內容", "Evidence"], S.facts.map((f) => [f[0], f[1], `${f[2]}${refNo(f[3]) ? `［${refNo(f[3])}］` : ""}`]), [1500, 5426, 2100]),
  gap(),
  H2("13.2 4.3 GW 的規模換算【推算】"),
  table(["項目", "4.3 GW 的數字", "對照"], S.scale, [2400, 3500, 3126]),
  gap(),
  H2("13.3 排放：預測已成真"),
  P(`申請書列出的燃料電池排放（CO 244.8、VOC 188.3、NOx 56.5 tpy）恰好等於 Bloom 型錄排放係數 × 4,300 MW × 8,760 h，驗證了第 5-3 項的推算方法。CO 只比 PSD 主要污染源門檻 250 tpy 少 2%，所以爭議焦點是 TCEQ 要不要把燃料電池和同場渦輪機合併為同一個 major source［${refNo("techcrunch2026")}］。`),
  ...figure("su_fig5_starbase_emissions.png", "圖 5　Starbase 燃料電池申請排放與 PSD 門檻"),
  H2("13.4 對照 33 項挑戰"),
  table(["挑戰", "在 Starbase 的樣貌", "判斷"], S.mapping, [2100, 5626, 1300]),
  gap(),
  H2("13.5 案例揭露的清單缺口：場址天災與共同環境風險"),
  P("原本的 33 項沒有把「場址天災」列成獨立挑戰。Starbase 顯示這在 GW 級是共因風險："),
  ...S.hazard.map((e) => B(evLine(e))),
  P("**建議【假說】：**把「場址天災與共同環境風險」列為第 34 項候選挑戰（層級五），待下一版盤點正式納入。"),
  H2("13.6 Starbase 改變了什麼判斷【假說】"),
  ...NUMS(...S.implications),
  H2("13.7 追蹤指標"),
  table(["指標", "下一個時間點"], S.tracking, [6026, 3000]),
);

// ---- 14 缺口 ----
add(
  H1("14. 研究缺口"),
  P("以下數據查不到，但會影響判斷。也登記在 repo 的 docs/sources/LITERATURE_TO_VERIFY.md。"),
  table(["缺口", "影響項目"], D.GAPS, [7026, 2000]),
);

// ---- 14 下一步 ----
add(
  H1("15. 建議下一步"),
  ...NUMS(
    "**資本支出拆解：**取得 MW 級 SOFC 系統的成本拆分（電堆、周邊設備、電力電子、安裝），找出最大的降本槓桿。",
    "**機隊數據：**取得大型燃料電池園區的年度容量因數與換堆紀錄（韓國、Delaware），校準劣化與壽命假設。",
    "**供應鏈盤點：**確認主要電堆供應商的實際產能與擴產時程，評估多源採購的可行性。",
    "**併網研究：**以 GW 級逆變器型電源的條件，評估穿越能力、故障電流與儲能配置。",
    "**燃料處理：**評估管線氣的硫、矽氧烷與 C2+ 變動範圍，以及 GW 級脫硫系統的監測與冗餘設計。",
  ),
);

// ---- 附錄 ----
add(
  new Paragraph({ children: [new PageBreak()] }),
  H1("附錄 A　參考文獻"),
  ...refOrder.map((k) => new Paragraph({ numbering: { reference: "ref", level: 0 }, children: runs(D.REFS[k], { size: 19 }), spacing: { after: 60 } })),
  gap(),
  H1("附錄 B　佐證檔案索引"),
  table(["檔案（docs/sources/）", "內容"], [
    ["SCALEUP_A_STACK_PHYSICS_2026-12-18.zh-TW.md", "電池、電堆、模組層級的物理挑戰"],
    ["SCALEUP_B_BOP_GRID_2026-12-18.zh-TW.md", "周邊設備、系統整合與併網"],
    ["SCALEUP_C_MANUFACTURING_ECONOMICS_2026-12-18.zh-TW.md", "製造、材料、供應鏈與經濟性"],
    ["SCALEUP_D_PLANT_SITING_FINANCE_2026-12-18.zh-TW.md", "廠級、選址、法規、安全、環境與財務"],
    ["FACTS_BLOOM_DEGRADATION_2026-11-23.zh-TW.md", "Bloom 標竿、SOFC 劣化與成本參數"],
    ["THERMAL_CYCLING_SERVICE_2026-11-24.zh-TW.md", "熱循環、redox 與熱箱維修"],
    ["STARBASE_CASE_UPDATE_2026-12-18.zh-TW.md", "Starbase 4.3 GW 案例追蹤（2026-12-02 之後）"],
  ], [5000, 4026]),
  gap(),
  NOTE("每份佐證檔案都列出閱讀深度（全文／摘要／二手）與待查項目。完整內容：https://github.com/pcpcchen-coder/SOFCTopics"),
);

const doc = new Document({
  creator: "SOFCTopics", title: "GW 級 SOFC 電廠擴展挑戰全面盤點",
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 32, bold: true, color: ACCENT }, paragraph: { spacing: { before: 360, after: 160 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 26, bold: true, color: ACCENT }, paragraph: { spacing: { before: 280, after: 100 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [
    { reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
    { reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] },
    { reference: "ref", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "[%1]", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 600, hanging: 600 } } } }] },
  ] },
  sections: [{
    properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: MUTED })] })] }) },
    children: C,
  }],
});
Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(OUT, buf); console.log("wrote", OUT, "refs:", refOrder.length); });
