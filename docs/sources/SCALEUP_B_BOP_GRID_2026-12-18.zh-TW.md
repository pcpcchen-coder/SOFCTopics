# 擴展挑戰佐證 B：周邊設備（BoP）、系統整合與併網

> 查證日期：2026-12-18
> 閱讀深度：〔全文〕PDF 逐段核對；〔摘要〕只看過摘要或部分內文；〔二手〕只看到搜尋摘要或轉述。
> 標記：【外部】有出處的數據；【假說】推算或推論；【未知】查不到。
> 彙整文件：[`../research/SCALE_UP_CHALLENGES.zh-TW.md`](../research/SCALE_UP_CHALLENGES.zh-TW.md)

## B1. BoP 佔成本與可靠度的比例

**挑戰：** 小型系統的成本與故障多半不在電堆，而在周邊設備。放大到 GW 級時，同類設備的件數會成千上萬，個別元件的 MTBF 會直接變成整廠的故障頻率。

**成本：**
- 【外部】Battelle 250 kW SOFC 熱電共生系統，年產 1,000 套：
  - 未加價總成本 $243,241（$973/kW）。
  - 電堆 $73,566，佔 30.2%；BoP 約佔 70%。
  - 電力電子、控制與儀表 $95,050，佔 39.1%；熱回收佔 13.0%。
  - 單一混合式 inverter $75,000，約 $300/kW。〔全文〕
- 【外部】NETL 2022 大型模組：電堆 $225/kW（63%）、inverter $68/kW（19%），常壓模組合計 $356/kW。〔全文〕

**故障：**
- 【外部】歐洲 ene.field 實場試驗，共 1,046 台（SOFC 加 PEM）：
  - 只有 1–2% 的故障出在電堆。
  - 86% 的故障與燃料電池模組無關。
  - 重組器加 inverter 約佔 12%。
  - 第一年故障超過 3 次的機組佔 12%，這些機組的可用率降到 86.9%。
  - 出處：Nielsen et al., *Fuel Cells* 2019, DOI 10.1002/fuce.201800189〔全文〕
- 【外部】FuelCell Energy 200 kW 原型機（DOE DE-FE0026199）的教訓幾乎全是 BoP 問題：
  - 陽極回流 blower 熱重啟時咬死，原因是 "differential thermal growth between impeller and casing"。
  - 該 blower 殼體裂縫讓空氣進入陽極，疑似造成 redox 損傷。
  - 電氣櫃過熱、乾燥器內部交叉洩漏、多個熱電偶失效。
  - 出處：Ghezel-Ayagh, OSTI 1784013〔全文〕
- 【外部】GE 2004 放大研究（引用 IEEE Std 493-1997）：熱交換器、高溫閥、高溫管路的 MTBF 都是 40,000 h；inverter 200,000 h；當時報導的電堆 MTBF 為 13,400 h。出處：DOE/NETL DE-FC26-01NT40779, OSTI 897866〔全文〕

**對策：** 模組化加 N+2 冗餘。GE 的設計是 25 MW 用 8 個運轉模組加 2 個備用模組。

## B2. 高溫元件

**挑戰：** 在 600–850 °C 下運轉的轉動件與熱交換器，是 BoP 裡最脆弱、也最貴的部分。

- 【外部】EPFL 蒸汽驅動的陽極回流（AOR）風扇，把 6 kW 系統的 gross DC 效率從 52.2% 提高到 57.3%。出處：Wagner et al., *Applied Energy* 262 (2020) 114219, DOI 10.1016/j.apenergy.2019.114219〔全文，preprint〕
  - 同文回顧：Powell 等人的實驗只能用過大的風扇，因為 "no adequate fan was available off-the-shelf"。
- 【外部】NETL 2022 對高溫風扇的假設：絕熱效率 80%、馬達驅動效率 87.6%。【假說】這組假設相對樂觀。
- 【外部，二手】R&D Dynamics 2011：當時沒有能在 850 °C 可靠運轉的 blower。
- 【外部】Battelle 250 kW：陰極復熱器 $26,369，佔 BoP 的 15.5%。
- 【外部】FCE 原型機的陰極空氣預熱器按 40% 空氣利用率設計，實際只跑到約 20%，冷側達不到溫度，只好動用啟動用的電熱器。

**對策：** 把高溫 BoP 整合進模組內；改用蒸汽或燃料驅動的 ejector，避免高溫轉動件。

## B3. 輔機寄生負載

- 【外部】NETL 常壓 Case 0（無 CCS）：gross 669,409 kW，總輔機 19,346 kW（2.9%）；其中 blower 合計 7,940 kW（1.19%），假設 50% 陰極回流。
- 【外部】NETL 加壓 Case 0：blower 與壓縮機 110,856 kW，佔 gross 的 14.1%。
- 【外部，二手】小型系統專利：陰極 blower 最高可達輸出的 20%，λ_air 約 10–20。
- 【外部】FCE 原型機在高溫天時，blower 逼近最大能力，只好關掉乾燥器。

**對策：** 陰極熱回流；以內部重組吸熱，降低冷卻空氣需求；低壓降的復熱器。

## B4. 加壓 SOFC–GT 混合系統

**挑戰：** 陰極容積夾在壓縮機與渦輪之間，兩者強耦合，壓縮機容易 surge；陰陽極壓差必須嚴格控制；燃氣渦輪一跳機，所有耦合的電堆都受影響。

- 【外部，二手】Siemens-Westinghouse 220 kW（3 atm）：在 UC Irvine 運轉約 2,900–3,000 h，效率最高約 53%，低於原先投影的 57%。
- 【外部】Mitsubishi MEGAMIE 250 kW 級：
  - 規劃效率 55% LHV（"planned values"）。
  - 九州大學原型機連續運轉 25,000 h。
  - 2019 年首台商轉機組設於丸之內。
  - 廠商自承："must be offered at a much more reasonable price"。
  - 出處：MHI Power Stories 2020〔全文〕
- 【外部】LG Fuel Cell Systems：
  - 2015 年 200 kW 級整合測試運轉 >2,000 h，效率約 57%。
  - 1 MW 設計號稱可擴展到 >20 MW。
  - 2018-12 關閉原型測試中心，理由是 "no longer fits corporate strategy"〔二手〕。
- 【外部】NETL HyPer：壓縮機與渦輪之間的陰極加歧管容積，是工業燃氣渦輪原流道的 200 倍，需要 cold-air bypass 維持 surge margin。出處：Restrepo & Tucker, ASME FUELCELL2017-3555, OSTI 1617845〔全文，部分〕
- 【外部】GE 2004：250 MW 混合系統預估效率 67.6%、$260/kW。
- 【外部】NETL：加壓容器 $27/kW，對比常壓貨櫃 $9/kW。
- 【假說】GW 級的兩條路都不好走：用數百台小渦輪，效率低；用一台大渦輪共用巨大的加壓陰極容積，surge 風險與共因失效同時上升。目前沒有 >1 MW 的實證。

## B5. 底循環

- 【外部】NETL Case 0：蒸汽輪機出力 107,700 kW，約佔 gross 的 15–16%。
- 【外部】NETL：NGFC 的用水主要來自蒸汽循環冷卻；拿掉底循環的案例可以變成淨產水。
- 【外部，摘要】Campanari 2016：常壓 SOFC 加蒸汽輪機的參考循環，效率 >78% LHV（無 CCS）。
- 【外部，二手】Eveloy 2016：在 SOFC-GT 上再加 ORC，約多 6 個百分點。
- 【未知】底循環的增量成本與 SOFC 排氣溫度。

## B6. 電力電子與併網

**挑戰：** SOFC 輸出低壓直流，需要 DC/DC 加 inverter。GW 級 SOFC 廠就是一座大型逆變器型電源（IBR）電廠：沒有慣量、故障電流有限，還要符合穿越（ride-through）規範。

- 【外部】NETL：inverter $68/kW（借用 NREL PV 成本），效率 97%；小型系統約 $300/kW（Battelle）。
- 【外部】GE 2004：最佳化的最大電堆電壓為 400 V。
- 【外部】NREL 2025：IBR 的電流飽和值 "usually selected as 1.2–1.5 p.u."。出處：NREL/TP-5D00-94430, OSTI 3011876〔全文，部分〕
- 【外部】NERC 2022 Odessa 事件：IBR 出力減少 1,711 MW，加上同步機 844 MW，合計 2,555 MW，頻率降到 59.7 Hz。〔全文，部分〕
- 【外部】FCE 原型機多次因 "grid disturbances" 跳到熱待機，說明現行設計的穿越能力不足。
- 【外部】Battelle：SOFC "cannot respond as quickly as a PEM stack without potentially damaging the stack due to thermal expansion issues"。
- 【外部，二手】IEEE 2800-2022 要求穿越、一次與快速頻率響應、無功能力，但要各轄區採納才有強制力。
- 【外部，二手】AEP 表示 Bloom 機組 "not designed to send energy back to the grid"（Utility Dive 2024）。
- 【未知】諧波、inverter 場域故障率、燃料電池電廠提供輔助服務的量化研究。

**對策：** grid-forming inverter，加上短時儲能補償 SOFC 的慢速響應。

## B7. 控制系統與資安

- 【外部】GE 2004：25 MW 用 10 個模組 × 8 個電堆，共 80 個 320 kW 電堆。
- 【外部】NETL 650 MW 案例：34 個並聯 SOFC 段，每段各有陰極熱交換器、陽極熱交換器與 3 台 blower。
- 【假說】若 NETL 那 34 段共 170 個高溫 BoP 主件都以 MTBF 40,000 h 計，每年約 37 次故障，平均約 10 天一次。
- 【外部，二手】FERC Order No. 901（2023-10）要求 NERC 針對 IBR 制定新標準；NERC 也發布了 IBR 資安指引。

## B8. 水管理

| 案例（NETL 2022） | gpm/MWnet | 約合 gal/MWh |
|---|---|---|
| NGFC 常壓 Case 0（無 CCS） | 3.05 | 183 |
| NGFC 常壓 Case 4（無 CCS） | 2.14 | 128 |
| NGFC 加壓 Case 4（無 CCS） | 0.71 | 43 |
| 對照：NGCC 冷卻塔中位數（Macknick 2012） | — | 205（130–300） |

- 【外部】NETL 設計的 OCR（氧碳比）為 2.1。
- 【外部】陽極回流可做到 "water-neutral operation"（Wagner 2020）。
- 出處：Macknick et al., *Environ. Res. Lett.* 7 (2012) 045802〔全文〕

## 待查

- Campanari 2016、Eveloy 2016 的 DOI。
- MEGAMIE 55% 的實測值與規劃值差異。
- Siemens-Westinghouse 220 kW 的實際運轉時數。
- NREL 的 IEEE 2800 數值表（nrel.gov 在本環境無法連線）。
