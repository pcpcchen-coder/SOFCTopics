# 待查證文獻清單

> 狀態欄：`未查證` / `已查證` / `有出入` / `找不到` / `部分查證`
> 查證細節：
> - Gemini 引用 → [`VERIFICATION_GEMINI_CITATIONS_2026-11-23.zh-TW.md`](./VERIFICATION_GEMINI_CITATIONS_2026-11-23.zh-TW.md)
> - Bloom、劣化、成本 → [`FACTS_BLOOM_DEGRADATION_2026-11-23.zh-TW.md`](./FACTS_BLOOM_DEGRADATION_2026-11-23.zh-TW.md)

## Gemini 引用

| # | 來源 | 查證結論 | 狀態 |
|---|---|---|---|
| 1 | Wei et al., *Nat. Commun.* 17, 2421 (2026), DOI 10.1038/s41467-026-69110-y | 效率 66.3%／68.5%、用水 −59.9%、空氣 −22% 都正確，但都是 **50 kW 個案**的數字。**LCOE $0.155/kWh 是 1 GW 單一模組的值，不是「>300 kW 模組」**；300 kW 是 hybrid 優於 standard 的交叉點。燃料價假設 10 ¢/kWh（約 $29/MMBtu）、折現率 5%、stack 壽命 5 年；**模型不含劣化** | **有出入** |
| 2 | Lin et al., *Chem. Eng. J.* 526, 170901 (2025), DOI 10.1016/j.cej.2025.170901 | 3 進 2 出 −50.7%、背壓 +34.6% 都正確；原文是 "power output"，不是 "power density"；9-cell 模擬；只讀到摘要 | 已查證 |
| 3 | Henrichsen (Cummins), DOE-CUMMINS-FE31941 (2024), DOI 10.2172/2481333 | 20 kW 級系統；摘要只有定性描述，**沒有 $/kW、kW/L 或劣化數字** | **有出入** |
| 4 | van Veldhuizen, TU Delft 博士論文 (2025), DOI 10.4233/uuid:879dfbd9-beef-40ea-98e7-f6a3da152b50 | 船用 SOFC，題目屬實；只讀到摘要 | 已查證 |
| 5 | Gandiglio, Lanzini, Santarelli, Springer 書章 (2018), DOI 10.1007/978-3-319-75602-8_8 | 大型固定式 SOFC 電廠回顧，題目屬實；只讀到 metadata | 已查證 |
| 6 | Ma et al., *Sustainability* 10(9), 3094 (2018), DOI 10.3390/su10093094 | 10-cell 全堆「quasi」多物理場模型；摘要沒有明寫「3D」 | 已查證 |
| 7 | Kuterbekov et al., *Nanomaterials* 12(7), 1059 (2022), DOI 10.3390/nano12071059 | SOFC 分類綜述，**跟 BoP／經濟性無關，不應拿來當作那方面的引用** | **有出入** |

## 其他事實

| # | 主張 | 查證結論 | 狀態 |
|---|---|---|---|
| A | 新建 NGCC 的 LCOE | Lazard 2026：$51–129/MWh（v19.0 p.7；資本 $1,450–2,100/kW，p.28；高造價示意值 $2,400–2,600/kW，p.7 註 9）；EIA AEO2026：$55.5（不受 111 規則限制）～$77.5/MWh | 已查證（2026-11-27 補頁碼，見 [RAIBA 查證筆記](https://github.com/pcpcchen-coder/RAIBA/blob/main/docs/sofc-gw/04_ngcc_vs_sofc/evidence/LAZARD_NGCC_CHECK.zh-TW.md)） |
| B | Bloom 的 GW 級交易 | AEP 最多 1 GW（2024-11）；AEP–Google 702 MW / $4B（2026-10，次級來源）；Brookfield 最多 $5B 融資架構（2025-10）；Oracle 最多 2.8 GW（2026-04） | 部分查證（AEP 選擇權的 MW 數、AEP–Google 一手申報未讀） |
| C | 商用電堆壽命與更換週期 | Bloom：2014–15 年批次中位數 4.9 年，2018 年後的批次預估 ≥5 年；NETL 2022 假設 7.3 年 | 已查證 |
| D | 劣化率與電流密度、溫度的關係 | 劣化率：0.2%/kh（NETL、Ceres）～0.5%/kh（Jülich 平均）～1–1.5%/kh（DOE 系統現況）。**對電流密度的依賴文獻互相矛盾，沒有通用式** | 部分查證 |
| E | 單電池活性面積與功率密度 | NETL：550 cm²、320 mW/cm²；Elcogen：121 cm²；Bloom：每片約 25 W | 已查證 |

## 仍待查證

| # | 項目 | 為什麼重要 |
|---|---|---|
| F | 每次 SOFC 熱箱降溫／升溫的劣化（熱循環懲罰） | **部分查證（2026-11-24）**：文獻 0.01–0.8%／次，跨 80 倍，依設計成熟度而定；見 [`THERMAL_CYCLING_SERVICE_2026-11-24.zh-TW.md`](./THERMAL_CYCLING_SERVICE_2026-11-24.zh-TW.md) |
| G | 模組開箱維修的實際成本與停機時間 | **找不到公開數據**；直接成本是決定 RAIBA 進／停的主因（分界約 $33k／次），已列入學界委託項目 W5 |
| F2 | 熱循環二手來源原文：Pan 2020、Zheng 2025、Wu 2025、Van Herle 2008、Jülich 20×20 cm² 堆、Ceres 2014、Bloom "under an hour" | 目前只有二手或摘要 |
| H | 電堆突發故障率（每堆每年） | 影響 RAIBA 價值與可用率 |
| I | 電堆級 DC/DC 在 MW 規模下的增量成本（$/kW）與損失 | 用來對照損益兩平的 $107–157/kW |
| J | 熱自持的最低電流密度 | 決定超額配置的實務上限 |
| K | AEP–Google 702 MW 案的一手申報與成本拆分 | 目前是次級來源 |

## 擴展挑戰盤點的待查項（2026-12-18）

細節見 `SCALEUP_A`～`SCALEUP_D` 四份佐證檔案的「待查」段落。

| # | 項目 | 影響 |
|---|---|---|
| L | Zeng 2020 的 10–55 K/cm 原文；PNNL-15787 的入口溫降 | 熱梯度（1-1） |
| M | 超過 100 片電池電堆的實測流量偏差；量產電堆的電壓分布 | 1-2、1-9 |
| N | SOFC（非 SOEC）MW 級冷啟動時數與爬升率 | 3-3 |
| O | Bloom 電解質厚度與鈧用量 | 4-2 |
| P | Elcogen 360 MW 原始新聞稿；FCE FY2025 10-K；Kyocera、三菱重工、Sunfire 產能 | 4-1 |
| Q | Delaware 熱耗率 7,005 是 HHV 或 LHV；韓國 GGE 年度容量因數 | 6-2 |
| R | 2019 Delaware 罰單的污染物種類；苯年排放量 | 5-3 |
| S | Hunterbrook 2026 指控與 Bloom 反駁的對照 | 6-2 |
| T | Campanari 2016、Eveloy 2016 的 DOI；MEGAMIE 實測效率 | 2-4、2-5 |

## Starbase 4.3 GW 案例待查項（2026-12-18）

細節見 [`STARBASE_CASE_UPDATE_2026-12-18.zh-TW.md`](./STARBASE_CASE_UPDATE_2026-12-18.zh-TW.md)。

| # | 項目 | 影響 |
|---|---|---|
| U | TCEQ 燃料電池申請（Registration 186012）的許可類型與審查結果；是否與渦輪機合併計算 major source。**部分查證（2026-12-29）**：EGU 標準許可登記；2026-12-31 仍為 pending；合併計算未決 | 5-3 |
| V | 約 13,230 台的台數；燃料電池 CO₂ 排放。**部分查證（2026-12-29）**：申請書 4,299.75 MW ÷ 325 kW = 13,230 台；申請書未列 CO₂ 年排放，依所附型錄推算約 1,280 萬–1,570 萬短噸／年 | 5-3、6.2 |
| W | 「20 MW 契約輸電容量」條件是否存在 | 3-2 |
| X | Bloom Fremont 實際年產能（1、2 或 4–5 GW/yr） | 4-1 |
| Y | 園區 81% 位於 100 年洪泛區（需第三方 GIS 核對） | 第 34 項候選 |
| Z | Earthjustice 對渦輪機許可 Motion to Overturn 的結果（期限 2027-02-11）。2026-12-29：未決定 | 5-3 |

2026-12-29 新增（細節見 [追蹤紀錄](../tracking/STARBASE_SOFC_TRACKER.zh-TW.md)）：

| # | 項目 | 影響 |
|---|---|---|
| AA | 燃料電池與渦輪機、儲能在電氣上是否互相支援（申請書稱各自專用） | 3-2、3-3、5-3 |
| AB | SpaceX 2026-12-04 的 8-K（Item 2.03）內容，是否與 Starbase 電力設備融資有關。**已查證（2026-12-29）**：GPU 設備租賃，未提到發電設備 | 6-1、6-2 |
| AC | Project Jupiter 的 FERC 命令仍寫燃氣渦輪機，與改用燃料電池的說法不一致 | 5-2 |

2027-01-01 新增：

| # | 項目 | 影響 |
|---|---|---|
| AD | Green Chile 管線投入日 2027-05-17：需取得 Transwestern 2026-12-18 的 FERC 申報原件（Docket CP26-80）與延後原因 | 5-2 |
| AE | Project Jupiter 空污申請是否為 2,462 MW 銘牌、請求 1,600 MW 上限（只見於搜尋摘要，案號據稱 AQB 26-57(P)） | 5-3 |
