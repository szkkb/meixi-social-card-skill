---
# gstack: design-md-format=spec
name: Dual-Brand MG Video Design System (萧船长集运系统 JiyunX XC-94 × 美西转运 MeixiPro)
description: 双品牌严格隔离的 MG 动态图形视频设计真源：ToB「萧船长集运系统」严格对齐现行官网 XC-94 打包台实物感（牛皮纸箱棕 + 黑白热敏面单 + 敏货标签橙 + 铅封红印章 + 深棕暗仓 + 直立宋体），ToC「美西转运」完整继承「航空运单暖纸算式」并补齐全部 10 个真源色值。
colors:
  # --- Default / Primary Namespace: ToB · 萧船长集运系统 (JiyunX · XC-94 MANIFEST REDESIGN) ---
  primary: "#CC420A"              # --action-orange · 行动橙：按钮与白字小标签底(配白字 4.83:1 AA)
  primary-hover: "#A83208"        # --wa-accent · 悬停与链接强调色(on kraft 5.42:1 / white 6.72:1 / box 4.57:1；禁放到比 #E3D3B7 更深的底)
  on-primary: "#FFFFFF"           # 行动橙与热敏白字
  surface: "#EFE6D5"              # --wa-paper / --kraft-bg · 牛皮纸主底(配 #181614 14.57:1 AAA)
  surface-box: "#E3D3B7"          # --kraft-box · 纸箱面 / 热敏单托盘(配 #181614 12.26:1 AAA)
  surface-deep: "#BFA682"         # --kraft-deep · 深纸箱 / 实体硬投影(配 #181614 7.73:1 AAA；禁放橙色链接)
  surface-thermal: "#FFFFFF"      # --thermal-white · 热敏面单信息层白底
  surface-dark: "#2B241D"         # 深棕暗仓区块 / 9:16 底部字幕托底(配 #FFFFFF 15.30:1 / #EFE6D5 12.35:1 AAA)
  surface-dark-deep: "#2B2115"    # 更深棕底轨(配 #FFCFB3 11.14:1 AAA / #FF5A1F 5.06:1 AA)
  border: "#CBBBA0"               # --wa-line · 牛皮纸分隔线与撕口虚线(on #2B241D 8.13:1 AAA)
  text: "#181614"                 # --wa-ink · 正文与宋体主标题墨(on #EFE6D5 14.57:1 AAA)
  text-thermal: "#141413"         # --thermal-ink · 热敏面单纯黑墨(on #FFFFFF 18.43:1 MAX AAA / on #FF5A1F 5.91:1 AA+)
  text-muted: "#5C5346"           # --muted · 次要文字与单位(on #EFE6D5 6.10:1 AA+ / on #FFFFFF 7.55:1 AAA；替代低对比 #7B8C84)
  accent: "#FF5A1F"               # --sensitive-orange · 敏货标签橙(禁配白小字[3.12:1]；仅配 #141413 黑墨[5.91:1]、大号粗体衬底、激光线或深棕幕[4.91:1])
  accent-deep: "#C23B0A"          # 深敏货橙(配白字 5.35:1 AA)
  accent-soft: "#FFCFB3"          # --lime(沿用旧变量名) · 浅橙高亮衬底(配 #181614 12.74:1 AAA / on #2B241D 10.80:1 AAA)
  focus-ring: "#A44712"           # 可访问性焦点环(3px solid，offset 5px)
  success: "#141413"              # 热敏单核验通过默认走纯黑实心章(18.43:1)；避免复现旧绿 #2B8A3E(4.15:1)
  warning: "#CC420A"              # 敏货与规则提醒小标签统一走行动橙(配白字 4.83:1 AA)
  error: "#C92A2A"                # --stamp-red · 铅封红：严格仅用于出库核验铅封印章(on #FFFFFF 5.46:1 AA)
  # --- Isolated Secondary Namespace: ToC · 美西转运 (MeixiPro, 完整继承 DESIGN.md 全部 10 色 + 深幕爆点) ---
  toc-primary: "#0060C9"          # --verify · 租户正蓝(仅标合计线与合计数，on #FFFAF1 5.74:1 AA；禁用 #037EF3)
  toc-on-primary: "#FFFAF1"       # 租户蓝反白暖纸字
  toc-surface: "#FFFAF1"          # --paper · 暖白航空运单纸底
  toc-surface-rule: "#F4ECDE"     # --paper-rule · 发丝规线 / 次级面
  toc-surface-outer: "#F5EDE1"    # ★补回 · --paper-page 画外台面 / 预览外框缓冲底
  toc-ink: "#102546"              # --ink · 标题与深蓝墨转场底(on #FFFAF1 14.69:1 AAA)
  toc-text: "#1A1D26"             # ★补回 · 正文主墨(on #FFFAF1 16.19:1 AAA)
  toc-ink-soft: "#27466D"         # --ink-soft · 次级说明(on #FFFAF1 9.25:1 AAA)
  toc-text-muted: "#7C5922"       # ★补回 · --text-warm 暖褐注释(on #FFFAF1 6.10:1 AA+；禁用 #CACCD1)
  toc-accent: "#D0433B"           # --annotate · 航空红(on #FFFAF1 4.44:1，仅 ≥24px 粗体数字、划线与单次手写批注)
  toc-edge-blue: "#2E5FA3"        # ★补回 · --edge-blue 航空蓝(严格仅限 45° 红白蓝航空边饰，禁进正文区)
  toc-punch: "#FFE14D"            # 深幕爆点黄(源自 DESIGN-xhs.md，仅限 #102546 深蓝转场幕 9:16 钩子高亮，11.73:1 AAA)
typography:
  # --- ToB · 萧船长集运系统 XC-94 (官网宋体优先 + 跨平台 SIL OFL 1.1 Noto Serif SC 兜底) ---
  display:
    fontFamily: "Songti SC, Noto Serif SC, Noto Serif CJK SC, serif"
    fontWeight: 900
    fontSize: 78px
    letterSpacing: -0.01em
    lineHeight: 1.16
  body:
    fontFamily: "PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontWeight: 500
    fontSize: 32px
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontWeight: 700
    fontSize: 28px
    letterSpacing: 0.04em
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontWeight: 700
    fontFeature: tnum
  # --- ToC · 美西转运 (严格继承 DESIGN.md) ---
  toc-display:
    fontFamily: Smiley Sans Oblique
    fontWeight: 400
    fontSynthesis: none
    fontSize: 88px
    letterSpacing: 0.01em
  toc-latin:
    fontFamily: Cabinet Grotesk
    fontWeight: 700
    fontSize: 44px
  toc-mono:
    fontFamily: Martian Mono
    fontWeight: 700
    fontFeature: tnum
  toc-hand:
    fontFamily: LXGW WenKai
    fontWeight: 700
    fontSize: 44px
rounded:
  sm: 3px
  md: 6px
  lg: 10px
  full: 0px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  2xl: 64px
components:
  frame-16x9:
    width: 1920px
    height: 1080px
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.full}"
  frame-9x16:
    width: 1080px
    height: 1920px
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.full}"
  tob-thermal-manifest:
    backgroundColor: "{colors.surface-thermal}"
    textColor: "{colors.text-thermal}"
    borderColor: "{colors.text-thermal}"
    shadowColor: "{colors.surface-deep}"
    rounded: "{rounded.full}"
  tob-action-badge:
    backgroundColor: "{colors.primary}"
    hoverBackgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  tob-sensitive-sticker:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.text-thermal}"
    borderColor: "{colors.text-thermal}"
    rounded: "{rounded.full}"
  tob-lead-seal:
    borderColor: "{colors.error}"
    textColor: "{colors.error}"
    fontFamily: "{typography.display.fontFamily}"
    rotate: -5deg
  tob-packing-tape:
    stripeColorA: "{colors.accent}"
    stripeColorB: "{colors.surface-dark-deep}"
    angle: -45deg
  tob-telemetry-rail:
    height: 72px
    backgroundColor: "{colors.surface-dark-deep}"
    textColor: "{colors.surface}"
    accentColor: "{colors.accent-soft}"
  tob-safe-zone-9x16:
    topClearance: 220px
    bottomCaptionBand: 420px
    rightInteractionClearance: 160px
  toc-waybill-frame:
    backgroundColor: "{colors.toc-surface}"
    textColor: "{colors.toc-text}"
    rounded: "{rounded.full}"
  toc-airmail-edge:
    height: 14px
    stripeWidth: 22px
    angle: 45deg
    redColor: "{colors.toc-accent}"
    blueColor: "{colors.toc-edge-blue}"
  toc-rule-total:
    height: 4px
    backgroundColor: "{colors.toc-primary}"
  toc-pen-strike:
    textColor: "{colors.toc-text-muted}"
    strikeColor: "{colors.toc-accent}"
    strikeHeight: 5px
    strikeAngle: -7deg
---

# 双品牌 MG 视频设计系统（`DESIGN-mg.md` · `XC-94` 同步版）

适用范围：MG（Motion Graphics）动态图形视频工作流（Remotion / HTML-to-Video / Motion Canvas 等代码或合成渲染管线），同时覆盖 **16:9 横屏（`1920×1080`，官网 / 演示 / 投屏）** 与 **9:16 竖屏（`1080×1920`，视频号 / 抖音 / 小红书短视频）**。

本文件与仓库既有三份静态图文真源严格分工、不互相覆盖：
- 公众号图片消息 / 小绿书 / 贴图号（`3:4`）→ `DESIGN.md`（Greenbook 算式）
- 杨美西转运小红书图文与视频封面（`3:4`）→ `DESIGN-xhs.md`（封箱 v3 CTR）
- 美西转运官网 SEO 配图（`16:9 / 4:3 / 1:1 / 9:16 / 1.91:1`）→ `DESIGN-web.md`（航单实证 v2）
- **MG 动态图形视频工作流（ToB 萧船长集运系统 `XC-94` + ToC 美西转运）→ 本文件 `DESIGN-mg.md`**

---

## Overview

**Creative North Star：**
- **ToB · 萧船长集运系统（`JiyunX` · `XC-94`）**：**拿真实业务一票就跑通 —— 不画大饼、上手就能把集运和核查干稳的实战系统。** 严格承接官网 `XC-94 MANIFEST REDESIGN`（2026-10-15 重构）的**「打包台实物感」**：牛皮纸箱棕做底、黑白热敏面单做信息层、敏货标签橙做行动高亮、铅封红专职印章，每幕只用一种实物隐喻、绝不伪装真实截图。
- **ToC · 美西转运（`MeixiPro`）**：**账算得清，不坑人。** 把计算器转过来摊在暖白航空运单纸上，用等宽可复算的算术和至多一笔红笔批注建立信任。

**Product context：**
- **ToB（业务二）**：**萧船长集运系统（`JiyunX`，`jiyunapp.com`）**，面向中国集运商户、传统货代与美国华人转运商户（散件合箱 8 道工序、自动算价、美线 10 位 HTS / 欧盟清关申报核查、30+ 国地址核验、Excel 整表批量核查、专线线路与出库核验交付）。
- **ToC（业务一）**：**美西转运（`MeixiPro`，固定搭配「注册商标杨美西」，`meixipro.com`）**，面向海外华人与留学生的跨境集运转运服务。
- **观看环境**：白天、手机屏、办公室/仓库强光环境、**前 3 秒默认静音播放**，且需经受平台 H.264/HEVC 二次压缩。

**Mode per surface：**
- **Persuade（0–3s 黄金钩子 / 9:16 首屏）**：零片头 Logo、零废话寒暄；手机竖屏严格遵循官网规则「先读标题和 CTA，再看示意区域」。
- **Operate（算价演示 / 8 道工序 / 核心工作台 / 线路卡）**：1:1 放大业务内容（`≥30px`），所有示意画面**必须显式标注「演示数据」「示例规则」或同等说明**，绝不伪装成真实系统截图，零虚构增长数字、评价或客户 Logo。
- **Read（规则核验与结论驻停）**：每次关键算价落定或铅封盖章后保留 `450ms` 静音复核驻停（Verify Dwell）。
- **Experience（品牌收口）**：ToB 落入 `#2B2115` 深棕状态轨与出库铅封章；ToC 落入 45° 红白蓝航空边饰与小程序复算凭据条。

**Key characteristics：**
- **ToB 100% 同步现行官网 `XC-94`（2026-10-15 重构）**：彻底废止 2026-10-15 之前的旧米白墨绿“业务手册”色板（`#F7F7EF / #173F35 / #214F40 / #CDEB9C`）以及本地 Agent 自拟的蓝青（候选 A）与紫黄（候选 B）。
- **单帧单一实物隐喻**：封箱胶带斜纹条、热敏面单、行李牌卡片、洞洞板货架、出库核验单 + 铅封印章、派工单——每个视频分镜**只用一种，绝不叠加**。
- **提前修补官网 2026-12-10 扫描的 4 处对比度缺口**：MG 内杜绝 `#FF5A1F` 配白小字（`3.12:1`）、低对比绿 `#2B8A3E`（`4.15:1`）、旧灰绿 `#6C8069`（`4.13:1`）及弱灰单位 `#7B8C84`（`4.24:1`）。
- **ToC 完整 10 色回归**：正式补齐此前漏进 `theme` 的 `#1A1D26`、`#7C5922`、`#2E5FA3`、`#F5EDE1`。

---

## Brand Naming & Isolation Rules (品牌实体决策 v1.2 · 2026-12-08)

| 维度 | ToC · 美西转运（`MeixiPro`） | ToB · 萧船长集运系统（`JiyunX` · `XC-94`） |
|---|---|---|
| **官方中文名** | 主名「**美西转运**」（**不加 ®**），固定搭配「注册商标杨美西」 | 产品名「**萧船长集运系统**」（**严禁**叫「杨美西系统」「美西转运系统」） |
| **官方英文与域名** | `MeixiPro` · `meixipro.com` | `JiyunX` · `jiyunapp.com` |
| **品牌隔离红线** | 视频与画面中**严禁出现**「萧船长」或 SaaS 系统品牌 | 视频与画面中**严禁借用**「美西转运」「杨美西」作主品牌 |
| **隐私与合规红线** | 画面、字幕、文件与提交信息中**不写创始人真名与法律主体名** | 同左，**不写创始人真名与法律主体名** |
| **视觉隔离总纲** | 暖白航空纸 `#FFFAF1` + 蓝 `#0060C9` + 航空红 `#D0433B` + 斜切得意黑 + 手写批注 | 牛皮纸箱棕 `#EFE6D5/#E3D3B7` + 黑白热敏单 `#FFFFFF/#141413` + 敏货橙 `#CC420A/#FF5A1F` + 铅封红章 `#C92A2A` + 直立宋体 + 零手写 |

---

## Colors

### A. ToB · 萧船长集运系统（`JiyunX` · `XC-94`）— Packing-Bench Material Hierarchy（零蓝 · 零旧绿 · 零紫）

**Strategy:** Tactile Material Layering（打包台三层物料分工：牛皮纸做环境底、纯白热敏纸做高反差信息层、敏货橙做行动高亮、铅封红仅盖章）。
**Light or dark:** 主体固定浅色打包台（牛皮纸 `#EFE6D5` + 热敏白 `#FFFFFF`），确保白天手机屏与办公室/仓库强光可读；深棕区块（`#2B241D` / `#2B2115`）专用于章节暗场转场、底部状态轨与 `9:16` 底部平台白字字幕托底。

| 角色 | 官网变量 (`app/globals.css` XC-94) | Hex | 实测 WCAG 对比度 | MG 使用铁律 |
|---|---|---|---|---|
| 牛皮纸主底 | `--wa-paper` / `--kraft-bg` | `#EFE6D5` | 配 `#181614` **`14.57:1` AAA** | 打包台主底面 |
| 纸箱面 | `--kraft-box` | `#E3D3B7` | 配 `#181614` **`12.26:1` AAA** / `#A83208` **`4.57:1` AA** | 热敏面单托盘与次级卡片底；**链接/强调色 `#A83208` 余量极小，严禁放到比 `#E3D3B7` 更深的底上** |
| 深纸箱 | `--kraft-deep` | `#BFA682` | 配 `#181614` **`7.73:1` AAA** | 纸箱硬阴影、折边与货架结构层（严禁放橙色字或次要灰字） |
| 正文与标题墨 | `--wa-ink` | `#181614` | on `#EFE6D5` **`14.57:1` AAA** | 牛皮纸上的宋体标题、正文与硬边线 |
| 次要文字与单位 | `--muted` | `#5C5346` | on `#EFE6D5` **`6.10:1` AA+** / on `#FFFFFF` **`7.55:1` AAA** | 副标、字段单位、注释（**替代官网缺口里的 `#7B8C84`**） |
| 分隔线 | `--wa-line` | `#CBBBA0` | on `#2B241D` **`8.13:1` AAA** | 牛皮纸分隔线与热敏单撕口虚线 |
| 行动橙（小字按钮与标签底） | `--action-orange` | `#CC420A` | 配 `#FFFFFF` **`4.83:1` AA** / on `#FFFFFF` **`4.83:1` AA** | **所有白字按钮、小字状态标签与 CTA 走这里**（修复官网“敏货”白字放 `#FF5A1F` 仅 `3.12:1` 的缺口） |
| 悬停 / 链接与强调 | `--wa-accent` | `#A83208` | 配 `#FFFFFF` **`6.72:1` AA+** / on `#EFE6D5` **`5.42:1` AA** / on `#E3D3B7` **`4.57:1` AA** | 按钮悬停、热敏单合计数值强调、高对比文字链接 |
| 敏货标签橙 | `--sensitive-orange`（深色 `#C23B0A`） | `#FF5A1F` / `#C23B0A` | **白字 on `#FF5A1F` 仅 `3.12:1` FAIL**；**`#141413` 黑墨 on `#FF5A1F` = `5.91:1` AA+**；on `#2B241D` = **`4.91:1` AA**；白字 on `#C23B0A` = **`5.35:1` AA** | **硬禁令：严禁白字小字印在 `#FF5A1F` 上，严禁 `#FF5A1F` 当白底小字！** 仅用于：① 配 `#141413` 黑墨的仓库敏货贴纸（`5.91:1`）；② 大号粗体衬底与纯装饰；③ 激光扫描线与深棕暗幕高亮 |
| 浅橙衬底 | `--lime`（沿用旧变量名） | `#FFCFB3` | 配 `#181614` **`12.74:1` AAA** / on `#2B241D` **`10.80:1` AAA** | 宋体标题重点词高亮衬底、热敏单当前激活行、深棕暗幕高可读辅助文字 |
| 热敏面单黑白层 | `--thermal-white` / `--thermal-ink` | `#FFFFFF` / `#141413` | **`18.43:1` MAX AAA** | 核心算价、单号、税号、运算符（`+` `=` 必须用 `#141413` 修复官网 `3.64:1` 缺口）与核验单主信息层 |
| 铅封印章红 | `--stamp-red` | `#C92A2A` | on `#FFFFFF` **`5.46:1` AA** / 配白字 **`5.46:1` AA** | **严格只用于铅封/出库核验印章**，禁止扩作普通报错文字、边框或手写批注 |
| 深棕区块 | 无变量（深棕系） | `#2B241D` / `#2B2115` | 配 `#FFFFFF` **`15.30:1`** / `#EFE6D5` **`12.35–12.73:1` AAA** | 底部品牌轨、封箱胶带暗场转场、9:16 底部 `y: 1500–1920px` 平台白字字幕托底 |
| 可访问性焦点环 | — | `#A44712` | `3px solid`，`outline-offset: 5px` | 交互式预览台与 Web/Remotion 控制器统一焦点态 |

> **已明确废弃/淘汰的三套 ToB 历史色板（严禁新样式或 MG 脚本引用）：**
> 1. ❌ **旧官网米白墨绿版（2026-10-15 前）**：`#F7F7EF / #173F35 / #214F40 / #CDEB9C` 以及残余灰绿 `#6C8069`（`4.13:1`）、`#8BE0A4`（`1.58:1`）、`#2B8A3E`（`4.15:1`）——已在 `app/globals.css` 被 `XC-94` 覆盖失效。
> 2. ❌ **本地 Agent 自拟 ToB 候选 A（蓝青）**：`#1F57A4 / #56DDC0 / #101F33 / #EFF6FF / #C3D4EF / #2B4564`——脱离品牌且与 ToC `#0060C9` 撞蓝。
> 3. ❌ **本地 Agent 自拟 ToB 候选 B（紫黄）**：`#58479D / #FFBC61 / #241E39 / #F8F3FF`——典型 AI-slop 紫调 SaaS 模板色。
> *(注：若个别业务节点确需高对比合规绿，严禁使用 `#2B8A3E`，只允许在纯白底上使用经实测的 `#1F6B30` [`6.55:1`]；默认优先用热敏黑墨 `#141413` 实心章或 `#C92A2A` 铅封印章。)*

### B. ToC · 美西转运（`MeixiPro`）— Restored Full 10+1 Tokens from `DESIGN.md`

**Strategy:** Committed Waybill Paper。暖白航空纸 `#FFFAF1` 拥有主体画面，租户蓝 `#0060C9` 稀缺到只标合计线与合计数；此前旧 MG 工作流遗漏的 4 个真源色值（标 `★补回`）全部正式入库。
**Light or dark:** 主体拆账固定浅暖纸（`#FFFAF1`）；深蓝墨 `#102546` 仅作 0–3 秒强钩子或章节硬切转场幕。

| Token | Hex | 实测 WCAG 对比度 | 唯一职责与硬约束 |
|---|---|---|---|
| `toc-primary` | `#0060C9` | on `#FFFAF1` **`5.74:1` AA** | 租户正蓝，只标合计线（`.rule-total`）与合计数；**严禁用 `#037EF3`** |
| `toc-surface` | `#FFFAF1` | Base | 暖白航空运单主底 |
| `toc-surface-rule` | `#F4ECDE` | Rule | 64px 发丝横线与次级纸面 |
| `toc-surface-outer` | `#F5EDE1` | Outer Tray | **★补回**：预览页外台面 / 画外缓冲底，不进主正文区 |
| `toc-ink` | `#102546` | on `#FFFAF1` **`14.69:1` AAA** | 得意黑主标题、算式数字、深蓝转场幕底 |
| `toc-text` | `#1A1D26` | on `#FFFAF1` **`16.19:1` AAA** | **★补回**：常规中文正文主墨 |
| `toc-ink-soft` | `#27466D` | on `#FFFAF1` **`9.25:1` AAA** | 次级正文与辅助说明 |
| `toc-text-muted` | `#7C5922` | on `#FFFAF1` **`6.10:1` AA+** | **★补回**：运单抬头与暖褐注释；**严禁用 `$text-muted #CACCD1`（`1.55:1`）** |
| `toc-accent` | `#D0433B` | on `#FFFAF1` **`4.44:1`** | 航空红，**未过小字 AA，仅限 ≥24px 粗体数字、斜划线与全片最多 1 次手写批注** |
| `toc-edge-blue` | `#2E5FA3` | Edge Only | **★补回**：航空蓝，**严格仅限 45° 红白蓝航空边饰，禁止进入版心与 `#0060C9` 抢蓝** |
| `toc-punch` | `#FFE14D` | on `#102546` **`11.73:1` AAA** | 源自 `DESIGN-xhs.md`，仅用于 `#102546` 深蓝转场幕上的 9:16 关键词爆点 |

### C. 代码工作流直用 Theme 映射（Remotion / TypeScript `theme.ts` 参考）

```ts
export const MG_THEMES = {
  jiyunx: {
    brandName: "萧船长集运系统",
    brandEn: "JiyunX",
    domain: "jiyunapp.com",
    designSystem: "XC-94",
    kraftBg: "#EFE6D5",
    kraftBox: "#E3D3B7",
    kraftDeep: "#BFA682",
    waInk: "#181614",
    muted: "#5C5346",
    waLine: "#CBBBA0",
    actionOrange: "#CC420A",
    waAccent: "#A83208",
    sensitiveOrange: "#FF5A1F",
    sensitiveOrangeDeep: "#C23B0A",
    limeSoftOrange: "#FFCFB3",
    thermalWhite: "#FFFFFF",
    thermalInk: "#141413",
    stampRed: "#C92A2A",
    darkBrown: "#2B241D",
    darkBrownDeep: "#2B2115",
    focusRing: "#A44712",
  },
  meixipro: {
    brandName: "美西转运",
    brandEn: "MeixiPro",
    domain: "meixipro.com",
    primary: "#0060C9",
    paper: "#FFFAF1",
    paperRule: "#F4ECDE",
    paperOuter: "#F5EDE1",
    ink: "#102546",
    text: "#1A1D26",
    inkSoft: "#27466D",
    textWarm: "#7C5922",
    annotateRed: "#D0433B",
    edgeBlue: "#2E5FA3",
    darkPunch: "#FFE14D",
  },
} as const;
```

---

## Typography

### ToB · 萧船长集运系统（`JiyunX` · `XC-94`）— 直立宋体标题 × 无衬线正文 × 等宽单号
1. **中文主标题：`Songti SC`, `Noto Serif SC`（`Noto Serif CJK SC`）**（官网走本机字体不增外部请求；跨平台 Remotion/Linux 视频渲染加载同源 Google Fonts `Noto Serif SC` `wght@600;700;900`，SIL OFL 1.1：`https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@600;700;900&display=swap`）
   - 绝对直立（`font-style: normal`），视频主标题锁死 **`700–900` 字重 + `≥72px`**，确保宋体细横在 H.264 压缩下不发虚、不断笔。
2. **中文正文：`PingFang SC`, `Noto Sans SC`, `Microsoft YaHei`**（`500 / 600`，`≥32px`，SIL OFL 1.1 `Noto Sans SC` 兜底，全覆盖报关生僻货品汉字）。
3. **单号 / 航线代码 / 两位运单编号（`01`–`09`）/ 工单抬头：`JetBrains Mono`, `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`**（`tabular-nums`, `font-feature-settings: "zero" 1` 斜杠零，Google Fonts SIL OFL 1.1：`https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700;800&display=swap`）。
4. **手写体**：**严禁使用**（保持打包台与热敏打印的刚性工业质感，与 ToC 清晰隔离）。

### ToC · 美西转运（`MeixiPro`）— 完整继承 `DESIGN.md`
1. **中文主标题：`Smiley Sans Oblique`（得意黑）**（SIL OFL 1.1，ZeoSeven CDN `https://fontsapi.zeoseven.com/92/main/result.css`）— **单字重防糊铁律**：必须显式 `font-weight: 400; font-synthesis: none;`。
2. **等宽数字与标签：`Martian Mono`**（SIL OFL 1.1，Google Fonts `wght@300;400;500;700;800`，`tabular-nums`）。
3. **中文正文：`Noto Sans SC`**（`400 / 500 / 700`）。
4. **拉丁字标（`MeixiPro`）：`Cabinet Grotesk`**（ITF Free Font License，Fontshare `https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500,700,800&display=swap`）。
5. **红笔手写批注：`LXGW WenKai`（霞鹜文楷）**（SIL OFL 1.1，ZeoSeven CDN `https://fontsapi.zeoseven.com/292/main/result.css`）— **每支视频至多出现一次**。

### 视频可读性字号硬底线（1080p 基准）
- 主标题：`72–90px`（最多 2 行，9:16 每行 ≤ 8 汉字）
- 核心数据 / 税号 / 合计金额：`56–96px`
- 业务行正文 / 副句：`32–42px`
- 任何视频画面可见文字**绝不低于 `30px`**（轨道元信息最低 `26px` 且对比度 `≥4.5:1`）。

---

## Layout

### A. ToB `XC-94` · 16:9 横屏母版（`1920 × 1080`）与单幕单隐喻映射
承接官网「按一张运单从上往下读，区块带两位编号」与首屏「不对称双栏（`42% : 58%`）」结构；**每个视频分镜严格只用一种实物隐喻，绝不叠加**：

| 运单编号 | 视频常见分镜主题 | 唯一实物隐喻 | 画面构成 |
|---|---|---|---|
| `00` | 痛点钩子 / 上线公告 / 章节切分 | **封箱胶带斜纹条** | `#2B241D` 深棕暗仓 + 上下 `-45°` 敏货橙/深棕封箱斜纹条 + `#EFE6D5` 宋体大字 |
| `01` | 首屏算价 / HTS 税号 / 地址核验 | **黑白热敏面单** | 左 `42%` 牛皮纸（`01` 编号 + 宋体标题 + `#FFCFB3` 高亮 + `#CC420A` 行动签）+ 右 `58%` 纸箱托盘上纯白热敏单（`18.43:1`，右上固定 `演示数据 · 示例规则`） |
| `02` / `03` | 散件合箱 8 道工序 / 核心工作台 | **流水线工序带 / 工作台示意窗** | 单幕单焦点演示，强制标注 `演示数据`；禁止把示意画面伪装成真实后台截图 |
| `04` | 专线线路 / 国家能力 | **行李牌卡片** | `#E3D3B7` 纸箱面承载穿孔行李牌卡（航线代码等宽大字） |
| `06` | 价格方案 / 版本对比 | **洞洞板货架** | 规整模块陈列，单屏不叠印章与胶带 |
| `07` | 交付与售后保障 / 放行收口 | **出库核验单 + 铅封印章** | 黑白出库核验单 + **`#C92A2A` 铅封红印章唯一登场落章** |
| `09` | 预约演示 / 结尾 CTA | **派工单表单** | 极简派工单样式，不要求联系方式之外的冗余业务字段 |

- **底部 `72px` 状态轨**：`#2B2115` 深棕底，左侧锁定 `JiyunX · 萧船长集运系统 · jiyunapp.com`，右侧标注当前运单环节与 `XC-94`。

### B. ToB `XC-94` · 9:16 竖屏母版（`1080 × 1920` — 视频号 / 抖音 / 小红书）
严格落实官网移动阅读顺序「**手机先读标题和 CTA，再看示意区域**」并避开平台遮挡：
- **顶部遮挡禁区**：`y: 0–220px` 保持牛皮纸留白，不放核心标题。
- **上栏（标题与行动，`y: 220–680px`，`#EFE6D5`）**：两位编号 + 直立宋体大标题（`76–88px`，≤2 行）+ `#CC420A` 白字行动签。
- **中段（单一实物示意区，`y: 680–1480px`，`#E3D3B7` 托盘）**：**右侧留白 `160px`（`x: 920–1080px`）避点赞列**，居中落单张纯白热敏面单（`#FFFFFF / #141413`，带 `演示数据` 标），收尾拍下铅封红章。
- **底仓（平台字幕托底，`y: 1500–1920px`，`#2B241D`）**：深棕满幅出血，让抖音/视频号底部白字文案直接获得 `15.30:1 AAA` 天然托底。

### C. ToC · 16:9 & 9:16 航空运单母版
主体帧固定连续 `#FFFAF1` 暖白航空纸 + 上下 `14px` 45° 红白蓝 `.airmail-edge` + `64px` 发丝横线；`#102546` 深蓝墨仅作 0–3s 悬念钩子或章节切分幕；9:16 遵守同等 `220px / 160px / 420px` 平台遮挡安全区。

---

## Elevation & Depth

- **ToB（`XC-94` 打包台实物感）**：允许适度的实体纸箱/面单硬阴影（如热敏面单的 `6px 6px 0 #BFA682` 纸箱实色偏移投影）与克制微倾（仅铅封红印章 `-5deg`），绝不使用毛玻璃、霓虹发光光晕或无偏移彩晕。
- **ToC（美西转运）**：零阴影、零浮层卡片，深度完全由 `#F5EDE1 → #FFFAF1 → #F4ECDE → #102546` 纸面墨层表达。

---

## Shapes

- **ToB（`XC-94`）**：热敏面单与画幅主框保持 `0px` 裁切直边；行动按钮与小标签采用克制小圆角（`sm: 3px` / `md: 6px`）；**严禁统一大圆角冒泡卡片与悬浮药丸群**。
- **ToC（美西转运）**：一律 `0px` 锐角（航空单据形），唯一斜切元素为 `45°` 航空边饰与 `-7°` 红笔划线。

---

## Components

- **ToB · 黑白热敏面单（`tob-thermal-manifest`）**：`#FFFFFF` 底 + `2px solid #141413` 边框 + `6px 6px 0 #BFA682` 硬偏移投影；右上必挂等宽 `演示数据 · 示例规则` 标；内部运算符 `+` `=` 强制 `#141413`，单位强制 `#5C5346`。
- **ToB · 行动橙按钮/小标签（`tob-action-badge`）**：`#CC420A` 底 + `#FFFFFF` 字（`4.83:1`），悬停 `#A83208`（`6.72:1`），焦点环 `3px solid #A44712`（偏移 `5px`）。
- **ToB · 敏货橙实体贴纸（`tob-sensitive-sticker`）**：`#FF5A1F` 底 + **`#141413` 热敏黑墨字（`5.91:1 AA+`）** + `2px solid #141413` 边；**严禁改配白小字**。
- **ToB · 铅封红印章（`tob-lead-seal`）**：`#C92A2A` 双线方框印章 + `Songti SC / Noto Serif SC 900` + `-5deg` 旋转，落在纯白热敏面单留白角（`5.46:1`），不遮挡下方任何文字。
- **ToB · 封箱胶带斜纹条（`tob-packing-tape`）**：`-45deg` `#FF5A1F` / `#2B2115` `12px` 等宽斜纹，仅用于公告/转场幕（`aria-hidden`）。
- **ToC · 航空边饰 / 合计蓝线 / 红笔批改**：严格沿用 `DESIGN.md` 定义（`#2E5FA3` 仅限边饰、`#0060C9` 仅限合计线与合计数、`LXGW WenKai` 红笔批改全片至多一次）。

---

## Do's and Don'ts

- **Do：** ToB 严格使用官网 `XC-94` 色板与字体，每幕只用一种实物隐喻，所有示意画面必须标注「演示数据 / 示例规则」。
- **Do：** ToB 全片对比度守死 `≥4.5:1`——小字白底按钮走 `#CC420A`（`4.83:1`），敏货橙贴纸走 `#FF5A1F + #141413`（`5.91:1`），次要单位走 `#5C5346`（`6.10–7.55:1`），运算符走 `#141413`（`18.43:1`）。
- **Do：** 所有装饰动效（激光扫描线、CRT 扫描线、状态点脉冲）标 `aria-hidden`，零布局位移（Zero CLS），`prefers-reduced-motion: reduce` 时过渡关闭、算价演示定格为静态画面。
- **Do：** 真实图片与视频素材全部登记来源到项目 `docs/SOURCES.md`；ToC 完整载入 `DESIGN.md` 全部 10 色且得意黑锁死 `font-weight: 400; font-synthesis: none`。
- **Don't（硬红线）：** **严禁把白字小字印在 `#FF5A1F` 上（仅 `3.12:1`），严禁把 `#FF5A1F` 当白底文字（`3.12:1`），严禁把链接色 `#A83208` 放到比 `#E3D3B7` 更深的底上。**
- **Don't（硬红线）：** **严禁复活已废弃的旧官网墨绿色板（`#F7F7EF / #173F35 / #214F40 / #CDEB9C` 及残留 `#6C8069 / #8BE0A4 / #2B8A3E`）**，严禁回退到自拟候选 A（蓝青）或候选 B（紫黄）。
- **Don't（硬红线）：** **严禁在同一帧叠加多种实物隐喻**（如热敏单上又叠洞洞板又缠封箱胶带），严禁把铅封红 `#C92A2A` 用到印章以外的任何地方。
- **Don't（硬红线）：** **严禁把示意界面伪装成真实系统截图，严禁虚构增长数字、评价或客户 Logo**；严禁跨品牌串台，严禁出现创始人真名与法律主体名。

---

## Motion

- **Approach:** `intentional` — **打包台机械节奏（Packing-Bench Mechanical Cadence）**，严格零布局位移（Zero CLS），尊重 `prefers-reduced-motion: reduce`（开启时所有过渡关闭，算价演示定格静态清晰态），所有纯装饰层（激光线 / 扫描线 / 状态脉冲）必须标注 `aria-hidden`。
- **Easing：**
  - 热敏面单切入 / 铅封盖章锁止：`cubic-bezier(0.16, 1, 0.3, 1)`（极快落位、零弹性过冲，严禁 `ease-in` 与果冻回弹）。
  - 双栏或托盘平滑移位：`cubic-bezier(0.65, 0, 0.35, 1)`。
  - 激光扫描线过条码：`linear`。
  - 算价金额 / HTS 编码校验跳字：`steps(4, end)`（离散步进）。
- **Duration（30fps 换算）：**
  - 状态翻色 / 激活行切到 `#FFCFB3`：`120–160ms`（4–5 帧）
  - 热敏单入场 / 铅封红印章落章：`220–280ms`（7–8 帧）
  - `#FF5A1F` 激光扫条码：`360–420ms`（11–13 帧）
  - 完整算价循环参考基准：`8s`（与官网首屏算价演示循环对齐）
  - **静音复核驻停（Verify Dwell）**：`450ms`（14 帧，每次算价合计或铅封盖章后强制保持静止）
- **The one authored moment：**
  - **ToB（萧船长集运系统 `XC-94`）**：一张标有 `演示数据 · 示例规则` 的黑白热敏面单从牛皮纸打包台切出 → `3px #FF5A1F` 激光线（`aria-hidden`）匀速扫过条码 → `JetBrains Mono` 离散跳码完成税号与算价 → **`#C92A2A` 铅封红印章以 `240ms cubic-bezier(0.16, 1, 0.3, 1)` 无回弹盖章定格并驻停 `450ms`**。
  - **ToC（美西转运）**：电子秤实测重量定格 → 虚标体积重被一笔 `-7°` 航空红斜线划掉（全片仅此一笔手写批注）→ `4px #0060C9` 合计线左起划过 → `Martian Mono` 合计金额落定。

---

## Decisions Log

| Date | Decision | Rationale |
|---|---|---|
| 2026-12-10 | 新建 `DESIGN-mg.md` 作为双品牌 MG 视频设计真源，保留根目录 `DESIGN.md` 不被覆盖 | 根目录 `DESIGN.md` 为公众号小绿书真源；本文件通过 gstack `/design-consultation` 产出并与 `DESIGN-xhs.md` / `DESIGN-web.md` 并列 |
| 2026-12-10 | 同步品牌实体决策 v1.2（`452186b`）口径与隔离红线 | 明确业务一「美西转运」（不加 ®、配注册商标杨美西、MeixiPro）与业务二「萧船长集运系统」（JiyunX）四维隔离，严禁出现创始人真名与法律主体名 |
| 2026-12-10 | **v2 重大同步：作废旧官网米白墨绿版，全面对齐萧船长官网 `XC-94 MANIFEST REDESIGN`（2026-10-15 重构）** | 负责人确认旧米白墨绿（`#F7F7EF / #173F35 / #214F40 / #CDEB9C`）已过时且在 `app/globals.css` 被 `XC-94` 覆盖失效；新版完整承接牛皮纸箱棕 + 黑白热敏面单 + 敏货橙 + 铅封红章 + 深棕暗仓 + 直立宋体，彻底淘汰自拟候选 A/B 及旧绿版 |
| 2026-12-10 | 依据 2026-12-10 官网可访问性扫描在 MG 规范层前置修补 4 处已知对比度缺口 | 禁止 `#FF5A1F` 配白小字（`3.12:1`），改为白字走 `#CC420A`（`4.83:1`）或黑墨 `#141413` 压 `#FF5A1F`（`5.91:1`）；清零旧绿残留 `#2B8A3E / #6C8069 / #8BE0A4` 与弱灰单位 `#7B8C84`，统一走 `#5C5346` 与 `#141413` |
| 2026-12-10 | 锁定「单帧单一实物隐喻」「示意区必标演示数据」「零虚构数字/评价/Logo」「`prefers-reduced-motion` 定格」 | 直接继承 `XC-94` 官网真源约束，避免 MG 视频沦为杂乱贴图或虚假营销广告 |
| 2026-12-10 | ToB 字体定为 `Songti SC` 优先 + 跨平台 SIL OFL 1.1 `Noto Serif SC`（`700/900`）兜底 + 无衬线正文 + 斜杠零等宽 | 与官网宋体标题一致，同时保证 Remotion / Linux 无本机宋体的环境出片像素稳定、不断笔、不回退变黑体 |
| 2026-12-10 | 补回 ToC 美西转运此前漏进 `theme` 的 4 个真源色值（`#1A1D26 / #7C5922 / #2E5FA3 / #F5EDE1`） | 与 `DESIGN.md` 100% 对齐，保持与 ToB `XC-94` 打包台体系的色域、字体、材质、红章边界彻底隔离 |
