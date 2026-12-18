# 擴展挑戰佐證 D：廠級、選址、法規、安全、環境與財務

> 查證日期：2026-12-18
> 閱讀深度：〔全文〕一手文件讀過相關段落；〔摘要〕只讀摘要、預覽或檢索摘錄；〔二手〕新聞或第三方轉述。
> 標記：【外部】有出處；【推算】自行計算（附算式）；【假說】解讀或推論；【未知】查不到。
> 彙整文件：[`../research/SCALE_UP_CHALLENGES.zh-TW.md`](../research/SCALE_UP_CHALLENGES.zh-TW.md)

## D1. 佔地與土地利用

**挑戰【假說】：** 模組本體很緊湊，但 GW 級要放約 3,000 台機組，再加上維修通道、調壓站、變電站、模組更換作業區與防火間距。實際廠區面積由這些周邊設施和間距決定。

- 【外部】Bloom Energy Server 6.5：325 kW，帶底座 9 m × 1.3 m × 2.5 m，重 13 t（Data Sheet 2026-02〔全文〕）。
  - 【推算】1 GW ≈ 3,077 台；只算設備投影 ≈ 36,000 m² ≈ 8.9 英畝（不含通道與周邊設施）。
- 【外部】Bloom 行銷說法："up to 100 megawatts on less than an acre"，沒有第三方驗證。
- 【外部，二手】Gyeonggi Green Energy（MCFC，華城）：59 MW 佔 5.1 英畝 → 約 11.6 MW/acre → 1 GW ≈ 86 英畝【推算】。
- 【外部，二手】Daesan（PAFC）：50 MW 佔 20,000 m² → 約 10.1 MW/acre → 1 GW ≈ 99 英畝【推算】。
- 【外部】NETL NGFC 650 MWe 的設計基準採 150 英畝綠地廠址；這是假設值，不是佈置計算結果。〔全文〕
- 【未知】NGCC 每 MW 的實際佔地。

## D2. 天然氣供應

**挑戰：** 1 GW 的用氣量和 1 GW NGCC 同一級距，必須接州際輸氣幹線的支線，加上大型計量與調壓站。Bloom 10-K 自承 "some jurisdictions are limiting new gas interconnections"。〔全文〕

【推算】以 1 GW 淨輸出、HHV/LHV = 1.108、1,037 Btu/cf（EIA）計：

| 效率（LHV） | 燃料（MMBtu/h，HHV） | MMscf/d |
|---|---|---|
| 55% | 6,874 | ≈ 159 |
| 60% | 6,301 | ≈ 146 |
| 65% | 5,816 | ≈ 135 |

- 【推算】以 Delaware 實測熱耗率 7,005 Btu/kWh 計，約 162 MMscf/d；EIA 2024 年 NGCC 平均熱耗率 7,548 計，約 175 MMscf/d。
- 【推算】60% 效率、容量因數 90% 時，約 48 Bcf/年。
- 【外部】Bloom 進氣壓力只需 12–18 psig，燃氣輪機則需要高壓，可能要增設燃料氣壓縮機。

## D3. 排放與環境許可

**挑戰：** 單機排放幾乎為零，但放大到 1 GW 後，CO 與 VOC 總量可能碰到主要污染源門檻；脫硫罐吸附的苯屬危險廢棄物，隨規模線性增加。

- 【外部】Bloom ES 6.5 排放係數（lb/MWh）：NOx 0.003、CO 0.013、VOC 0.01、CO₂ 679–833。
  - 【推算】1 GW、容量因數 90%：NOx ≈ 12、CO ≈ 51、VOC ≈ 39 短噸/年。
- 【外部】Red Lion（Delaware）許可上限 26.8 MW：CO 3.71、VOC 1.73、NOx 0.19 tpy → 等比放大到 1 GW：CO ≈ 138、VOC ≈ 65 tpy【推算】。
- 【推算】NGCC 約 883 lb CO₂/MWh（7,548 Btu/kWh × 116.98 lb/MMBtu）；Bloom 約低 6–23%。
- 【外部，全文】Delaware 爭議：
  - 2019 年 Red Lion 換電池許可聽證，公眾意見集中在脫硫罐屬危險廢棄物；DAQ 回應 "sulfur removal canisters are considered waste"。
  - 2019-08 DNREC 對空氣許可違規開罰 $40,000，另加 $5,454；公告未寫明污染物種類。
- 【外部，全文】EPA RCRA 和解：含苯（D018）的脫硫罐廢料運送時沒有開立危險廢棄物聯單，Bloom 同意罰款 $210,000（EAB Final Order 2020-05-12, Docket RCRA-HQ-2020-501）。
- 【外部，全文】CAA §111：eCFR 40 CFR 60 Subpart TTTT／TTTTa 全文沒有 "fuel cell" 一詞；受管 EGU 只限蒸汽發電機組、IGCC、燃氣輪機。
  - 【假說，需律師確認】燃料電池很可能不在受管範圍內。
  - 【外部，二手】EPA 於 2026-09 部分廢止 2024 年以 CCS 為基礎的標準。

## D4. 碳捕集優勢

**機會：** SOFC 陽極與陰極氣流分開，陽極尾氣用純氧燃燒、除水後幾乎只剩 CO₂，可以省掉胺吸收；代價是空分設備（ASU）與 CO₂ 壓縮純化（CPU）的用電。

- 【外部＋推算】NETL 物流表：純氧燃燒器出口 CO₂ 29.8%、H₂O 68.7% → 乾基 CO₂ ≈ 95%；NGCC 煙氣只有 4–5%。
- 【外部，全文】NETL CCS 案例：捕集率 97.8%，排放 16.2 lb CO₂/MWh-net；ASU 19.96 MW、CPU 25.9 MW（650 MW 廠）。
- 【外部，全文】NETL：所有常壓 NGFC 的 CO₂ 損益兩平售價都低於 $40/t；NGFC 加 CCS 的 LCOE 比 F 級 NGCC 加 CCS 低約 $14/MWh。
- 【外部，二手】ExxonMobil／FuelCell Energy 的碳酸鹽燃料電池捕集示範預計 2026 年啟動，尚無實測數據。
- 【假說】在 §111 的 CCS 義務廢止後，CCS 只有在 45Q 或碳市場有收益時才是擴展推手（45Q 現況未確認）。

## D5. 規範、標準與安全

**挑戰【假說】：** 現行標準以單一系統或機組為單位，處理不了數百 MW 的聚合風險，例如共用氣體歧管、區段間火災蔓延、大量模組同時熱啟停。

- 【外部，全文】Bloom 10-K 自承現行法規是為 "large coal, oil, or gas-fired power plants" 制定，各機關的適用指引 "can be inconsistent"。
- 【外部】Bloom 已取得 ANSI/CSA FC 1-2014、UL 1741、UL 1998、IEEE 1547-2018、CARB DG-058 等認證。
- 【外部，摘要】IEC 62282-3-300:2012 明文排除 "fuel supply and/or fuel storage systems"；危險區域分類引用 IEC 60079-10。
- 【外部，二手】NFPA 853（2025 版）據稱已涵蓋 "engineered and field-constructed" 系統。
- 【外部，全文】韓國消防保險協會 2023 年論文：建築物內同等規模的燃料電池沒有發生過大規模火災或爆炸。出處：Lim et al., *J. Korean Soc. Disaster Secur.* 16(1), 2023, doi:10.21729/ksds.2023.16.1.71
- 【外部】2019 年江陵事故（2 死 6 傷）是水電解系統的儲氫罐爆炸，不是天然氣進料的 SOFC。
- 【未知】Bloom 機組起火的公開紀錄（查無不代表沒有發生）；UL 2265、ASME PTC 50 的適用性。

## D6. 可靠度、可用率與實績

- 【外部，全文】Bloom 10-K FY2025：2020 年後安裝的非冗餘系統可用率 "approximately 99.9%"。
- 【外部，全文】Delaware PSC 年報（第 13 年，2024-06 至 2025-05）：銘牌 27.5 MW，平均輸出 24.2 MW，**容量因數 88.1%**，熱耗率 7,005 Btu/kWh。
- 【外部，二手】Gyeonggi Green Energy 59 MW（2014 年商轉）：2024-05 宣布把 42 個模組全數換成升級版，含 7 年服務，合約約 $160M。
- 【外部】FuelCell Energy 與 POSCO Energy 糾紛：2020-06 FCE 終止授權並提起 ICC 仲裁；POSCO 反訴據報約 $880M；2021-12-20 和解。
- 【外部，全文】Bloom 自述：2008–2013 年出貨的電池壽命約 18 個月至 3 年；2016／2018 年出貨的平均估計壽命 4.8／5.2 年（8-K 2019-09-18）。

## D7. 融資與可融資性

- 【外部，全文】美國 §48E(j)（OBBBA）：燃料電池在 2025-12-31 之後、2033-12-31 之前開工者，享 30% 投資抵減，不要求排放率。
- 【外部，全文】Bloom："performance guaranty… is always contractually capped"。
- 【推算】Delaware 案：合約付款 $35.43M ＋ 燃氣 $6.37M ＝ $41.8M；售電 ≈ 212 GWh → **約 $197/MWh**；扣除 PJM 市場收入後，電費用戶淨負擔約 $154/MWh。這屬早期世代合約。
- 【外部，二手】韓國 CHPS：2024 年清潔氫標案目標 6,500 GWh，只決標 750 GWh。
- 【外部，全文】Hindenburg（2019-09-17）的指控涉及債務、電池壽命、服務成本、排放宣稱、危險廢棄物；**以下僅為指控**。Bloom 隔日 8-K 回應，稱報告有 "factual inaccuracies, misleading allegations"。
- 【外部，摘要】Bloom 財報重編（2020-02-12）：管理服務協議收入改為在合約期間認列，不影響現金。

## D8. 人力與運維組織

- 【推算】1 GW ≈ 3,000 台 Energy Server ≈ 2 萬個電力模組；以 5 年壽命計，每年約換 4,000 個，**平均每天約 11 個**。
- 【外部，全文】Bloom 2024 年底有 182 名專職現場服務人員；美國與印度各一座遠端監控中心，"24x7 coverage of every installation worldwide"；即時監測超過 500 個參數。
- 【推算】以 >1.5 GW 機隊計，約每名技師 8 MW；1 GW 約需 120 人。

## 待查

Delaware 熱耗率是 HHV 或 LHV；GGE 實際容量因數；Red Lion 全廠面積；NGCC 每 MW 佔地；2019 Delaware 罰單污染物種類；苯年排放量；UL 2265、ASME PTC 50 適用性；45Q 現況；韓國燃料電池電廠事故清單。
