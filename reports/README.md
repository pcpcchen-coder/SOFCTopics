# reports/

| 檔案 | 內容 |
|---|---|
| `SOFC_GW_RAIBA_報告_2026-11-23.docx` | Word 報告（12 頁）：執行摘要、背景、RAIBA 對應、查證、模型、結果、kill criteria、參考文獻 |
| `SOFC_GW_RAIBA_簡報_2026-11-23.pptx` | PowerPoint 簡報（17 頁，含講者備註，圖表為 PowerPoint 原生圖表） |
| `SOFC_開箱代價_研究委託_單頁.pptx` | 給合作學校教授的單頁研究委託：痛點與要完成的項目 W1–W6（2026-11-24） |
| `GW級SOFC天然氣電廠_研發立項與架構評估.docx` | **36 頁研發立項與架構評估報告**：成本、預測維護、RAIBA-SOFC、RAM 與分階段研發閘門（2026-11-30） |
| `GW級SOFC天然氣電廠_25頁技術簡報/` | **25 頁完整技術簡報（PPTD）**：主索引、`pages/` 與 `media/` 必須一起保留；可在 Kimi 簡報編輯器預覽、編輯及匯出（2026-11-30） |
| `Starbase_4.3GW_SOFC_市場採用與利基分析.docx` | **35 頁完整研究報告**：Starbase 4.3 GW 證據邊界、SOFC 採用驅動因素與利基、同邊界經濟性、市場案例、供應鏈、競爭格局及 go／no-go 條件（2026-12-02） |
| `Starbase_4.3GW_SOFC_25頁技術簡報/` | **25 頁完整技術簡報（PPTD）**：主索引、25 個 `pages/` 頁面與 8 個 `media/` 圖表必須一起保留；每個內容頁附原始來源連結與證據標籤（2026-12-02） |
| `GW級SOFC_擴展挑戰盤點_詳細報告_2026-12-18.docx` | 擴展挑戰全面盤點詳細報告（26 頁）：33 項挑戰逐項的成因、佐證、對策，Starbase 4.3 GW 案例章，59 筆參考文獻 |
| `GW級SOFC_擴展挑戰盤點_簡報_2026-12-18.pptx` | 擴展挑戰全面盤點簡報（25 頁，含 Starbase 案例；原生圖表、講者備註） |
| `build/` | 產生較早期報告與簡報的程式，資料直接讀 `models/results/results.json` |

## 重新產生

模型更新後（`cd models && python3 -m sofc_lcoe.run_all`），依序執行：

```bash
cd reports/build && npm install
```

```bash
cd reports/build && python3 make_figs.py
```

```bash
cd reports/build && node build_docx.js
```

```bash
cd reports/build && NODE_PATH=$PWD/node_modules node build_pptx.js
```

```bash
cd reports/build && NODE_PATH=$PWD/node_modules node build_onepager.js
```

開箱代價分析（單頁委託的數字來源）：`cd models && python3 -m sofc_lcoe.service_scenarios`

`build_pptx.js` 用到 Claude pptx skill 的 `apply_theme.js`（寫入佈景主題色），路徑寫在檔案開頭；在其他環境執行時要改成對應路徑，或拿掉 `applyTheme` 那一行（簡報仍可產生，只是主題色會變成 Office 預設色）。

擴展挑戰盤點（Word 與簡報共用 `build/scaleup_data.js`）：

```bash
cd reports/build && python3 make_scaleup_figs.py && node build_scaleup_docx.js && NODE_PATH=$PWD/node_modules node build_scaleup_pptx.js
```

