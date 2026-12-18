# 擴展挑戰佐證 C：製造、材料、供應鏈與經濟性

> 查證日期：2026-12-18
> 閱讀深度：〔全文〕讀過原文；〔摘要〕只讀到摘要或檢索摘錄；〔二手〕來自轉述。
> 標記：【外部】有出處；【推算】本報告自行計算（附算式）；【假說】推論；【未知】查不到。
> 彙整文件：[`../research/SCALE_UP_CHALLENGES.zh-TW.md`](../research/SCALE_UP_CHALLENGES.zh-TW.md)

## C1. 全球 SOFC 製造產能

**挑戰：** 一座 1 GW 電廠的首批電堆加上每年的更換需求，在全球 SOFC 出貨量中佔很大比例。除了 Bloom，其他廠商的產能大多在 2025 年才剛從 10 MW 級走到 50–360 MW 級，而且有授權夥伴退出。

- 【外部】全球 SOFC 出貨：2021 年 207 MW；2022 年約 27,000 台、249 MW，增量大多來自 Bloom。2023 年以後 E4tech/ERM 沒有再出版年報。出處：*Fuel Cell Industry Review 2022*（經 H2-international 轉述）
- 【外部】Ceres 授權廠商（Ceres *Interim Results*, 2025-09-26）〔全文〕：
  - Doosan 在 2025-07 於韓國 "50MW factory" 開始量產。
  - **Bosch 在 2025-02 停止 SOFC 開發**，原文："The stationary hydrogen-to-power markets in Europe had not developed as Bosch expected"。
  - Delta 在 2025-07 購入桃園 112,000 m² 廠房，產能未公開。
- 【外部，二手】Elcogen ELCO I（2025-09）：產能從 10 MW 擴到 360 MW。
- 【外部，摘要】FuelCell Energy 卡加利廠：FY2022 每年 1 MW SOFC；擴產到 10 MW 的計畫因重組而延後。
- 【未知】Kyocera、三菱重工、Sunfire、SOFCMAN、Weichai 的 SOFC 年產能。

**【推算】**
- 1,000 MW ÷ 249 MW/yr ≈ **4.0 年**的 2022 年全球出貨量。
- 更換需求：電堆壽命 5 年 → 200 MW/yr（約 2022 年全球出貨的 80%）；7.3 年 → 137 MW/yr（約 55%）。
- 非 Bloom 已公告產能：Doosan 50 + Elcogen 360 + FCE 約 1 ≈ 0.41 GW/yr（可能重複計算）。

## C2. 關鍵材料

**挑戰：** Ni、Zr、La 的用量對全球市場都很小；真正的風險是**鈧（Sc）市場極小**，以及 **Y、Sc、Gd 受中國出口管制**。

- 【外部】USGS *Mineral Commodity Summaries 2026*〔全文〕：
  - 2025 年全球 Sc₂O₃ 產量 "about 80 tons"，"China was the leading producer"。
  - 鈧的主要用途明列 "solid oxide fuel cells used in large-scale power generation"。
  - 2025-04 中國把 Sc、Y、Gd 等列入出口管制，到 2025-12 仍有效。
  - 全球 Y₂O₃ 產量 10,000–15,000 t，大多由中國生產。
  - 稀土：中國 270,000 t ÷ 全球 390,000 t ≈ **69%**。
- 【外部】Bloom 使用氧化鈧穩定氧化鋯：Bloom 官方部落格（2026-07）稱其供應鏈 "can support up to 25 GW per year"、"not dependent on China"；供應商與採購量保密，無法獨立驗證。〔全文〕
- 【外部，二手】Biswas et al., *ACS Sustainable Chem. Eng.* 2024, DOI 10.1021/acssuschemeng.3c07934：Ni 541–4,328 kg/MW；Zr 284–7,234；La 33.5–343；Y 14.1–169（平板式到管式）。

**【推算】以 Battelle 2016 參考電池估算每 MW 材料量**（作用面積約 357 m²/MW）：

| 材料 | 每 MW |
|---|---|
| Ni | 約 510 kg |
| Zr | 約 288 kg |
| Y₂O₃ | 約 62 kg |
| La（只算 LSCF） | 約 16 kg |
| Co | 約 2.3 kg |
| SS441 鋼（只算連接板） | 約 830 kg |

- Y₂O₃ 約 62 t/GW，約佔全球年產 0.4–0.6%，**不構成瓶頸**。
- **鈧的敏感度：** 用 10ScSZ、電解質厚 100–150 µm、功率密度 0.25–0.4 W/cm² 估算，得 Sc₂O₃ **16–38 t/GW，約佔 2025 年全球產量的 20–47%**。Bloom 實際的電解質厚度與功率密度未確認，這只是量級判斷。

**對策：** 改用 YSZ 或減薄的陽極支撐設計避開鈧；向非中國的副產品來源簽長期承購。

## C3. 製造良率與品管

**挑戰：** 陶瓷缺陷很難在線上完整檢出；硬焊或封接後的電堆無法拆修，一片壞電池就讓整堆報廢。

- 【外部】Battelle 2016〔全文〕："the entire stack must be scrapped if it includes a defect found either in factory testing or during a warranty period in the field"。
  - 出廠測試 6 小時，假設淘汰率 5.0%。
  - 【推算】報廢成本約佔電堆成本 **6.9–7.0%**。
- 【外部，摘要】Fraunhofer, *Proc. SPIE* 9806 (2016), DOI 10.1117/12.2220399：未檢出的電池缺陷到電堆洩漏測試時，處理成本已放大 "factor 100 or more"。
- 【外部，摘要】Atrex Energy, DOI 10.2172/1430240（2018）：含缺陷電池的電堆運轉 13,200 h 與 9,000 h 都沒有災難性失效。這說明「哪些缺陷真的要剔除」本身就需要研究。
- 【未知】商業廠的實際良率與量產 burn-in 時數。

## C4. 規模經濟與「模組堆疊」

**挑戰：** SOFC 電廠是把同一個模組複製數千次，模組數變多，單位成本幾乎不降；NGCC 則靠更大的單機取得規模經濟。

- 【外部】Battelle 2016 Table 10-2〔全文〕：250 kW 系統從年產 1,000 台到 10,000 台，只從 $1,434/kW 降到 $1,264/kW（−11.9%）；電池單價在 10,000 → 50,000 台/yr 間幾乎持平。
- 【外部】EIA / Sargent & Lundy 2020（2019$）〔全文〕：燃料電池 10 MW $6,700/kW；NGCC 418 MW $1,084/kW、1,083 MW $958/kW。
- 【外部】學習率：
  - NETL 2019（DOE/NETL-PUB-22563）〔全文〕：Ene-farm 的成本進步率 81%（每倍增降 19%）；文中引用 Bloom 系統成本約 $7,000–10,000/kWe。
  - Rivera-Tinoco et al., *Energy Convers. Manag.* 57 (2012), DOI 10.1016/j.enconman.2011.11.018〔摘要〕：研發階段學習率 13–17%。
  - Staffell & Green, *IJHE* 2013〔二手〕：Ene-farm 歷史約 15–16%。

## C5. 電堆更換物流與回收

- 【推算】以 30 kW 電堆（Battelle）計，1 GW 約 33,333 堆：壽命 7.3 年時**每天約 12.5 堆**，壽命 5 年時約 18 堆。
  - 若以 NETL 17.6 kW 電堆計，約 6.2 萬堆，每天 23–34 堆。
- 【外部】Bloom：2024 年影響報告寫 "We predict 2024 fleet medium time to refurbishment as 5 years"，2025 年版刪除了這句。
- 【外部，二手，立場可能偏空】Hunterbrook（2026-07-30）用 SGIP、EIA-923 等公開計量資料，主張多數機組不到 5 年效率就跌破保證線，並指 Bloom 的應計保固負債從 $20.0M 升到 $77.8M。**Bloom 已反駁，本項未確認。**
- 【外部】回收技術仍在實驗室到 TRL5：
  - BEST4Hy（Horizon 2020 101007216）〔二手〕
  - Saffirio et al. 2022, DOI 10.1016/j.susmat.2022.e00473〔摘要〕
  - Dragan 2024, *Materials* 17:6113, DOI 10.3390/ma17246113〔全文〕：可擴展的回收方法 "remains an unaddressed challenge"。

## C6. 實際裝置成本

| 來源 | 每 kW | 說明 |
|---|---|---|
| 加州 SGIP 2001–2014（2010$，NREL/DOE AMR TV016） | $9,537–11,275 | 所有燃料電池，依容量級距 |
| Bloom 產品成本（S-1，經 Greentech Media 轉述） | $5,086（2016Q1）→ $3,855（2018Q1） | 〔二手〕 |
| 韓國忠州 40 MW（Bloom 設備，2025-12 商轉） | 約 $4,840–5,160 | 【推算】2,710 億韓元，假設匯率 1,400；含土地、併網、融資 |

- 【推算】忠州的容量因數約 94%（年發電約 330 GWh ÷ 40 MW ÷ 8,760 h）。
- 【外部】德拉瓦 Delmarva Bloom 專案 2024/25 年容量因數 88.1%。

## 待查

- Bloom 的電解質厚度與鈧用量。
- Elcogen 360 MW 原始新聞稿。
- FCE FY2025 10-K。
- Biswas 2024 Table 原文。
- SGIP 2015 年以後的成本數據。
- Hunterbrook 與 Bloom 反駁的對照。
