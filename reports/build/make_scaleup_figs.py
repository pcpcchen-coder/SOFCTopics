"""擴展挑戰盤點的報告用圖（Word 版）。PPT 用原生圖表，資料與此相同。"""
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager

OUT = Path(__file__).resolve().parent / "figs"
OUT.mkdir(exist_ok=True)
f = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
font_manager.fontManager.addfont(f)
SERIES = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4"]
INK, INK2, GRID, SURF = "#0b0b0b", "#52514e", "#e4e3df", "#fcfcfb"
plt.rcParams.update({"font.family": font_manager.FontProperties(fname=f).get_name(),
    "figure.facecolor": SURF, "axes.facecolor": SURF, "axes.edgecolor": GRID,
    "axes.labelcolor": INK2, "xtick.color": INK2, "ytick.color": INK2,
    "axes.grid": True, "grid.color": GRID, "axes.axisbelow": True,
    "axes.spines.top": False, "axes.spines.right": False, "axes.unicode_minus": False, "font.size": 11})


def hbar(ax, labels, vals, colors, fmt):
    y = range(len(labels))
    ax.barh(list(y), vals, color=colors, height=0.55)
    ax.set_yticks(list(y))
    ax.set_yticklabels(labels)
    ax.invert_yaxis()
    ax.grid(axis="y", visible=False)
    for i, v in enumerate(vals):
        ax.text(v, i, "  " + fmt(v), va="center", fontsize=10.5, color=INK)


# 1. ene.field 故障分布
fig, ax = plt.subplots(figsize=(8, 2.8))
hbar(ax, ["與燃料電池模組無關（周邊設備、系統、安裝）", "重組器＋逆變器", "電堆"], [86, 12, 1.5],
     [SERIES[0], SERIES[1], SERIES[2]], lambda v: "1–2%" if v == 1.5 else f"約 {v:g}%")
ax.set_xlim(0, 100)
ax.set_xlabel("佔全部故障的比例（%）")
ax.set_title("歐洲 ene.field 實場 1,046 台的故障來源（Nielsen et al. 2019）", loc="left", fontsize=11.5)
fig.tight_layout()
fig.savefig(OUT / "su_fig1_failures.png", dpi=170)
plt.close(fig)

# 2. 資本支出比較（$/kW）
fig, ax = plt.subplots(figsize=(8, 3.6))
labels = ["燃料電池 10 MW（EIA 2020，2019$）", "韓國忠州 40 MW SOFC（2025，推算）",
          "SOFC 跟 NGCC 競爭的門檻（本專案模型）", "NGCC 418 MW（EIA 2020）", "NGCC 1,083 MW（EIA 2020）"]
lo = [6700, 4840, 1720, 1084, 958]
hi = [6700, 5160, 2450, 1084, 958]
cols = [SERIES[1], SERIES[1], SERIES[3], SERIES[0], SERIES[0]]
y = list(range(len(labels)))
ax.barh(y, hi, color=cols, height=0.55)
for i in (1, 2):
    ax.barh(i, lo[i], color=cols[i], height=0.55, alpha=1.0)
    ax.barh(i, hi[i] - lo[i], left=lo[i], color=cols[i], height=0.55, alpha=0.45)
ax.set_yticks(y)
ax.set_yticklabels(labels)
ax.invert_yaxis()
ax.grid(axis="y", visible=False)
for i in y:
    t = f"${lo[i]:,}" if lo[i] == hi[i] else f"${lo[i]:,}–{hi[i]:,}"
    ax.text(hi[i], i, "  " + t, va="center", fontsize=10.5, color=INK)
ax.set_xlim(0, 8200)
ax.set_xlabel("每 kW 資本支出（美元）")
ax.set_title("資本支出：SOFC 現況、競爭門檻與 NGCC", loc="left", fontsize=11.5)
fig.tight_layout()
fig.savefig(OUT / "su_fig2_capex.png", dpi=170)
plt.close(fig)

# 3. 產能與需求（MW）
fig, ax = plt.subplots(figsize=(8, 2.8))
labels = ["1 GW 電廠首批電堆", "1 GW 電廠每年換堆（壽命 5–7.3 年）", "2022 年全球 SOFC 出貨"]
lo = [1000, 137, 249]
hi = [1000, 200, 249]
cols = [SERIES[1], SERIES[3], SERIES[0]]
y = list(range(3))
for i in y:
    ax.barh(i, lo[i], color=cols[i], height=0.55)
    if hi[i] > lo[i]:
        ax.barh(i, hi[i] - lo[i], left=lo[i], color=cols[i], height=0.55, alpha=0.45)
    t = f"{lo[i]:,} MW" if lo[i] == hi[i] else f"{lo[i]}–{hi[i]} MW"
    ax.text(hi[i], i, "  " + t, va="center", fontsize=10.5, color=INK)
ax.set_yticks(y)
ax.set_yticklabels(labels)
ax.invert_yaxis()
ax.grid(axis="y", visible=False)
ax.set_xlim(0, 1200)
ax.set_xlabel("MW")
ax.set_title("一座 1 GW 電廠 vs 全球 SOFC 年出貨量", loc="left", fontsize=11.5)
fig.tight_layout()
fig.savefig(OUT / "su_fig3_capacity.png", dpi=170)
plt.close(fig)

# 4. 鉻毒化
fig, ax = plt.subplots(figsize=(8, 2.9))
hbar(ax, ["無 Cr 源", "緻密 MnCo₂O₄ 塗層", "多孔塗層", "裸 Crofer 22 APU 連接板"], [12, 20, 55, 109],
     [SERIES[2], SERIES[0], SERIES[3], SERIES[1]], lambda v: f"{v:g}")
ax.set_xlim(0, 130)
ax.set_xlabel("陰極平均劣化（mΩ·cm²/kh，LSCF，800 °C）")
ax.set_title("鉻揮發對陰極劣化的影響（Talic et al. 2023）", loc="left", fontsize=11.5)
fig.tight_layout()
fig.savefig(OUT / "su_fig4_chromium.png", dpi=170)
plt.close(fig)
print("ok")

# 5. Starbase 燃料電池申請排放 vs PSD 門檻
fig, ax = plt.subplots(figsize=(8, 2.9))
vals = [244.8, 188.3, 56.5]
ax.barh([0, 1, 2], vals, color=[SERIES[1], SERIES[3], SERIES[0]], height=0.55)
ax.set_yticks([0, 1, 2]); ax.set_yticklabels(["CO", "VOC", "NOx"]); ax.invert_yaxis(); ax.grid(axis="y", visible=False)
for i, v in enumerate(vals):
    if v > 200:
        ax.text(v - 4, i, f"{v:g} tpy", va="center", ha="right", fontsize=10.5, color="white", fontweight="bold")
    else:
        ax.text(v + 3, i, f"{v:g} tpy", va="center", fontsize=10.5, color=INK)
ax.axvline(250, color=INK, lw=1.2, ls="--")
ax.text(253, 2.0, "PSD 主要污染源\n門檻 250 tpy", fontsize=10, color=INK, va="center")
ax.set_xlim(0, 320)
ax.set_xlabel("每年排放（短噸，以 8,760 h 滿載計）")
ax.set_title("Starbase 燃料電池申請排放（約 4.3 GW）", loc="left", fontsize=11.5)
fig.tight_layout()
fig.savefig(OUT / "su_fig5_starbase_emissions.png", dpi=170)
plt.close(fig)
print("ok5")
