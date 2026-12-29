# SOFCTopics

研究主題：**把大量 SOFC（固態氧化物燃料電池）擴展成 GW 級天然氣發電廠的挑戰與解法。**

三個主軸：

1. **成本**：資本支出、燃料、電堆更換、LCOE
2. **預測性維護**：千萬片等級電池的劣化監測、預測與更換
3. **類 RAIBA 架構**：借用 [RAIBA](https://github.com/pcpcchen-coder/RAIBA)（Reconfigurable Array of Inexpensive Battery Architecture）的可重組陣列思維，提升電廠的韌性與穩健性

## 從這裡開始

| 文件 | 內容 |
|---|---|
| [`reports/`](reports/README.md) | **彙整報告：Word 報告與簡報；最新為 Starbase 4.3 GW 的 35 頁市場研究報告與 25 頁技術簡報（2026-12-02）** |
| [`reports/Starbase_4.3GW_SOFC_市場採用與利基分析.docx`](reports/Starbase_4.3GW_SOFC_市場採用與利基分析.docx) | **最新研究**：Starbase 4.3 GW 新聞與監管證據核實、SOFC 大規模採用驅動因素、真實利基、經濟性、供應能力、競爭格局與運轉邊界 |
| [`reports/Starbase_4.3GW_SOFC_25頁技術簡報/`](reports/Starbase_4.3GW_SOFC_25頁技術簡報/) | **25 頁完整技術簡報（PPTD）**：主索引、`pages/` 與 `media/` 必須一起保留（2026-12-02） |
| 前案（2026-11-30） | [`36 頁研發立項與架構評估`](reports/GW級SOFC天然氣電廠_研發立項與架構評估.docx)；[`25 頁技術簡報`](reports/GW級SOFC天然氣電廠_25頁技術簡報/)，完整保留、未被新案覆蓋 |
| [`docs/brief/00_ORIGINAL_BRIEF.md`](docs/brief/00_ORIGINAL_BRIEF.md) | 原始題目與 Gemini 回覆（逐字保存） |
| [`docs/brief/02_ORIGINAL_BRIEF_TRANSLATION.zh-TW.md`](docs/brief/02_ORIGINAL_BRIEF_TRANSLATION.zh-TW.md) | 原始題目與 Gemini 回覆的中文逐字翻譯（附查證註記） |
| [`docs/brief/01_BRIEF_SUMMARY.zh-TW.md`](docs/brief/01_BRIEF_SUMMARY.zh-TW.md) | 題目整理與初步觀察 |
| [`docs/research/SOFC_GW_RAIBA_MAPPING.zh-TW.md`](docs/research/SOFC_GW_RAIBA_MAPPING.zh-TW.md) | RAIBA 架構對應到 SOFC 電廠（含查證與模型後的更新） |
| [`docs/research/LCOE_DEGRADATION_MODEL.zh-TW.md`](docs/research/LCOE_DEGRADATION_MODEL.zh-TW.md) | **LCOE ＋ 劣化模型：超額配置、RAIBA 架構比較、與 NGCC 比較、kill criteria（第 4.1 節：2026-11-26 已決定的 K1–K5）** |
| [RAIBA repo `docs/sofc-gw/`](https://github.com/pcpcchen-coder/RAIBA/blob/main/docs/sofc-gw/README.zh-TW.md) | **第三輪研究（2026-11-25～26）：放大規模的成本、預測性維護規劃、RAIBA 導入的優缺點**，各有主文件、模型、Word、簡報、互動動畫 |
| [`models/`](models/README.md) | 模型程式碼（Python），可重現 |
| [`docs/research/SCALE_UP_CHALLENGES.zh-TW.md`](docs/research/SCALE_UP_CHALLENGES.zh-TW.md) | **擴展挑戰全面盤點（不含 RAIBA）：33 項挑戰、佐證、嚴重度排序** |
| [`docs/research/HOTBOX_OPENING_COST.zh-TW.md`](docs/research/HOTBOX_OPENING_COST.zh-TW.md) | **開箱代價的量化：熱循環文獻、代價拆解、RAIBA 進／停分界** |
| [`docs/sources/THERMAL_CYCLING_SERVICE_2026-11-24.zh-TW.md`](docs/sources/THERMAL_CYCLING_SERVICE_2026-11-24.zh-TW.md) | 熱循環、redox、熱箱維修停機的文獻查證 |
| [`docs/sources/LITERATURE_TO_VERIFY.md`](docs/sources/LITERATURE_TO_VERIFY.md) | 待查證文獻與事實清單（含查證狀態） |
| [`docs/sources/VERIFICATION_GEMINI_CITATIONS_2026-11-23.zh-TW.md`](docs/sources/VERIFICATION_GEMINI_CITATIONS_2026-11-23.zh-TW.md) | Gemini 7 筆引用的查證報告 |
| [`docs/sources/FACTS_BLOOM_DEGRADATION_2026-11-23.zh-TW.md`](docs/sources/FACTS_BLOOM_DEGRADATION_2026-11-23.zh-TW.md) | Bloom 標竿、SOFC 劣化、成本、NGCC 的事實查核 |
| [`docs/tracking/STARBASE_SOFC_TRACKER.zh-TW.md`](docs/tracking/STARBASE_SOFC_TRACKER.zh-TW.md) | Starbase 與 GW 級 SOFC 的每日追蹤：目前狀態表與新進展 |
| [`docs/tracking/MONTHLY_2026-12.zh-TW.md`](docs/tracking/MONTHLY_2026-12.zh-TW.md) | **過去一個月彙整（2026-11-29～12-29）**：時間軸、認知變化、關鍵數字、出處 |
| [`docs/session/`](docs/session/) | 各次工作 session 的紀錄 |

## Evidence Layers

所有文件都要區分：

- 【RAIBA 事實】：RAIBA repo 已有的內容
- 【外部】：外部文獻或公開資訊，必須查證
- 【假說】：本專案提出的工程假說
- 【未知】：必須取得資料才能回答

不可以把假說寫成事實。

## Repository 結構

```text
SOFCTopics/
├── README.md
├── CLAUDE.md          # AI 工作區規則
├── models/            # LCOE ＋ 劣化模型（Python）
├── reports/           # Word 報告、PowerPoint 簡報與產生程式
└── docs/
    ├── brief/         # 題目
    ├── research/      # 分析與架構
    ├── sources/       # 文獻、外部回覆（Gemini / ChatGPT）、查證紀錄
    ├── tracking/      # 每日追蹤紀錄
    └── session/       # session 紀錄
```
