# Starbase 4.3 GW 案例追蹤（2026-12-02 之後）

> 查核日：2026-12-18
> 前一版研究：`reports/Starbase_4.3GW_SOFC_市場採用與利基分析.docx`（2026-12-02）
> 證據等級：【已核實】官方或一手文件；【媒體報導】；【供應商聲明】；【推論】；【未知】
> 閱讀深度：〔全文〕〔摘要〕〔二手〕
> 對照分析：[`../research/SCALE_UP_CHALLENGES.zh-TW.md`](../research/SCALE_UP_CHALLENGES.zh-TW.md) 第 6 節
>
> **查不到的部分：** TCEQ 空污許可資料庫在查核當日逾時（Cloudflare 522），燃料電池申請在 2026-12-18 的最新狀態【未知】。以下狀態都註明觀察日期。
>
> **後續更新：** 許可類型與申請書原文已於 2026-12-29 查到，見 [`../tracking/STARBASE_SOFC_TRACKER.zh-TW.md`](../tracking/STARBASE_SOFC_TRACKER.zh-TW.md)。

---

## A. 2026-12-02 之後的發展

### A1. Starbase 市議會 12-09 通過稅務協議【已核實】〔全文〕

- 通過 Resolution No. 2026-33（Chapter 312 稅務減免＋Chapter 380 經濟發展協議）、Ordinance 2026-43、Resolution 2026-32，以及非約束性的 Resolution 2026-34（打算在 FY2027 取消市級財產稅）。三位委員出席兩位，皆 2–0 通過。
- **協議條款：**
  - 市級財產稅 100% 減免，2027–2036。
  - Chapter 380 協議延續到 2051。
  - 2030-12-31 前投資至少 US$5B、創造至少 100 個全職職位。
  - 26 筆固定付款，合計超過 US$556M；違約時市府可追回減免稅額。
  - 協議生效日 2026-12-10。
- **SpaceX 在會中的簡報【供應商聲明】：**
  - 初始投資 $24B，峰值應稅價值約 $18B。
  - "Construction began in the fourth quarter of 2026, with completion anticipated in the third quarter of 2027"。
  - "generate its own natural gas power, limiting additional demand on the Texas electrical grid"。
  - 閉式循環冷卻；500 個永久職位（其中 210 個屬於 "mechanical, turbine, and other trades"）；施工高峰 5,500 人。
- **會議文件沒有出現 Bloom、fuel cell 或 MW 數字。** 協議只要求電力、水、污水由業主自行提供或採購。
- **公眾意見：** 有人要求寫明必須離網自發電；也有人質疑透明度、排放與 100% 減免。
- 出處：
  - City of Starbase, Press Release "Starbase Reaches Historic PILOT and Investment Agreement with SpaceX…", 2026-12-09〔全文〕
  - City of Starbase, City Commission Packet 2026-12-14（含 12-09 會議紀錄草稿）〔全文〕
  - KRGV 2026-12-09〔全文〕；RGV Business Journal 2026-12-09〔全文〕
- 其他：Cameron County 在 11-17 以 3–2 否決刊登減免公告，縣級減免停擺〔二手〕；Starbase 在 12-14 又併入約 392 英畝（MyRGV 2026-12-15）〔二手〕。

### A2. TCEQ 狀態

**渦輪機案（Registration No. 185303）【已核實】〔全文〕**
- 2026-11-16 核准（Air Quality Standard Permit for EGUs）。
- Earthjustice 代表 South Texas Environmental Justice Network 等提出 Motion to Overturn（TCEQ Docket No. 2026-1469-AIR）。
- TCEQ General Counsel 2026-12-16 發函：動議期限延到 2026-12-28，委員會處理期限延到 2027-02-11；同函涵蓋另外 6 個資料中心電廠案。
- 出處：TCEQ, letter on filing motion to overturn, 2026-12-16, https://www.tceq.texas.gov/downloads/response/letter-on-filing-motion-to-overturn.pdf

**燃料電池案【媒體報導／二手】**
- Registration 186012、Project 417654；申請信 11-13，TCEQ 收件 11-18；最近觀察到的狀態為 pending。
- 許可類型說法不一（EGU standard permit registration vs "air new source permit application"），實際類型【未知】。
- **核心爭點：** TCEQ 是否把燃料電池與 8 台永久渦輪機合併為同一個 major source（PSD 門檻 250 tpy）；SpaceX 主張兩者 "economically distinct"。出處：TechCrunch 2026-12-01〔全文〕

### A3. 公司確認【已核實：沒有確認】

- Bloom 在 SEC EDGAR 上 12-02 之後沒有 8-K；Q3 10-Q 沒有提到 SpaceX。〔全文〕
- Musk 在 X 上表示 "Total power generation for Starbase compute probably reaches 8 to 10GW"（Yahoo Finance 2026-12-01）【媒體報導】〔全文〕
- Citi 估計約相當於 $14B 產品營收【二手】（theinference.org 2026-12-16）。訂單金額、分期與合約內容都沒有公開【未知】。

### A4. 申請內容細節【媒體報導／二手；數字為申請方估計】

| 項目 | 內容 |
|---|---|
| 燃料電池總容量 | 4,299.75 MW；Bloom Energy Server 6.5（325 kW）；約 13,230 台（媒體自算） |
| 燃料電池排放（tpy，以 8,760 h 滿載計） | CO 244.8、VOC 188.3、NOx 56.5；CO₂ 未揭露 |
| 渦輪機（暫時期） | 35 台，747.7 MW，NOx 248.86 tpy |
| 渦輪機（永久期） | 8 台 GE Vernova 7E（每台 88.56 MW），合計 708.5 MW，NOx 約 243.9 tpy |
| 燃料電池時程 | 開工 2026-12-31，初步運轉 2027-01-31〔二手〕 |
| 儲能 | 960 台 Tesla Megapack，約 3.75 GWh〔二手〕 |

- 【推論】POWER 與 Earthjustice 的 "43 generators/turbines" 可能是兩期合計（35＋8）。

### A5. 反對聲音

- Earthjustice（2026-12-10）："SpaceX shouldn't get a billionaire exemption from the rules"；指控排放預估 "flawed and unrealistic"；指出許可在一份「未許可先施工」投訴後三天核發。〔全文〕
- Public Citizen 與 FracTracker 於 11-13 提出「先施工」投訴〔二手〕。

---

## B. 場址條件

### B1. 天然氣供應

- 【推論】燃料電池 4.3 GW 約需 0.59–0.72 Bcf/d（Bloom 熱耗率 5,811–7,127 Btu/kWh HHV、1,020 Btu/scf）；加上 708 MW 單循環渦輪機，總量約 0.8–0.9 Bcf/d。
- Starpipe：8 英里、16 吋，SpaceX 關係企業向德州鐵路委員會申報，供火箭甲烷推進劑，預計 2027-01 下旬投入（Reuters 經 Pipeline Journal 轉述，2026-06-30）【媒體報導】〔全文〕
- Port Pipeline 1：4 英里、24 吋，2026-08 申報，正以定向鑽穿越 Brownsville Ship Channel〔二手〕。
- 區域主幹：Rio Bravo 2 條共 4.5 Bcf/d，供 Rio Grande LNG（EIA 2026-05-26）【已核實】；Bay Runner Twin 增量 2.6 Bcf/d（Enbridge 2026-08-06）【供應商聲明】；Valley Crossing 2.6 Bcf/d 輸往墨西哥。
- 【未知】Starbase 的供氣合約與供應商。
- 【推論】需求約等於一條 Bay Runner 等級管線的三分之一，要和 LNG 出口搶同一走廊容量。

### B2. 電網

- SpaceX 立場：離網自發電【供應商聲明】。
- 德州審計長把 "Starbase Super Compute Facility" 列為 Qualifying Large Data Center Project，生效日 2026-11-16【已核實】〔全文〕
- ERCOT 研究：429 個場址共申請 177 GW 大型負載，只有 14 個被認定能完全自給（KRGV 2026-12-15）【媒體報導】。
- 【未知】大型負載併網申請、輸電專案。

### B3. 沿海環境

- 依 FEMA 圖資，園區約 81% 位於 100 年洪泛區，基準洪水位 7–9 ft，原始地面約 6 ft（Measured AI 分析）〔二手〕。
- 2008 年 Hurricane Dolly 在 South Padre 登陸，暴潮最高約 4 ft、陣風接近或超過 100 mph（NHC TCR AL042008）【已核實】〔摘要〕。
- **鹽霧對 SOFC：** 鹽污染造成陰極微結構粗化與脫層（Thambiraj et al., *ECS Trans.*, 2017, "SOFC Cathode Degradation Due to Salt Contamination"）〔摘要〕；LSCF 在 700 °C 對 NaCl 較敏感（Liu et al., *Chem. Res. Chinese Univ.*, 2013, https://link.springer.com/article/10.1007/s40242-013-3052-4）〔摘要〕。
- 【未知】Bloom 的進氣過濾與機殼防腐規格，以及此環境下的劣化率。

### B4. 水資源

- 區域（Region M）預估 2030 年缺水 924,400 acre-ft；Falcon 水庫蓄水 20.7%、Amistad 50.6%（RGV Business Journal 2026-11-05）【媒體報導】〔全文〕
- SpaceX 承諾出資最多 $220M 給 Brownsville 水務，第一筆 $40M 已付；鹹水淡化廠擴建預定 2029 年完成。

### B5. 物流與人力

- Port of Brownsville 航道浚深 2026-06 完工；鐵路由 BRG 經營，與 UP、BNSF 銜接【媒體報導】〔摘要〕。
- 【推論】約 13,000 台機組若在 1–2 年內交完，每天要進場約 18–36 台；園區只靠 SH-4 進出。
- 燃料電池區估計佔地約 143 英畝〔二手〕。

---

## C. Bloom 產能

- 產能說法互相矛盾：Industrial Info Resources（經 theinference.org 2026-12-16 轉述）稱 Fremont 目前約 1 GW/yr，計畫投資 $250M、2028 年底擴到 5 GW〔二手〕；Bloom 原目標 2026 年底 2 GW/yr；Bloom SVP 對 TechCrunch 稱 "4 to 5 GW per year by the end of next year"【供應商聲明】。2 GW/yr 是否已達成【未知】。
- 10-Q：2026-08 新租 158,400 平方英尺製造倉儲空間；Fremont 租賃改良資本支出增加 $197.5M【已核實】〔全文〕
- Q3 2026 營收 $1,235.8M（年增 138%）；全年指引 $4.4–4.6B【已核實】〔全文〕
- 主要客戶：Oracle 最高 2.8 GW（已簽 1.2 GW）、AEP 1 GW 供應協議、NTT DATA 900 MW（2026-11-05）。

## 待查

- 186012 的許可類型與最新狀態（TCEQ 資料庫恢復後）。
- 13,230 台這個台數；燃料電池的 CO₂ 排放。
- 「20 MW 契約輸電容量」條件是否存在。
- Fremont 實際產能（1 GW 或 2 GW）。
- 81% 洪泛區比例（需第三方 GIS 分析核對）。
