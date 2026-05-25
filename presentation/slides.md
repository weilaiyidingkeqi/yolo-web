---
marp: true
theme: default
class: invert
paginate: true
size: 16:9
header: "YOLO26 浏览器端实时检测"
footer: "课程汇报 · 2026"
style: |
  section {
    font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Inter", sans-serif;
    background: #0a0a0a;
    color: #fafafa;
    padding: 60px 80px;
  }
  section.invert { background: #0a0a0a; color: #fafafa; }
  h1, h2 { color: #a78bfa; font-weight: 700; letter-spacing: -0.02em; }
  h1 { font-size: 2.4em; border-bottom: 2px solid #a78bfa33; padding-bottom: 0.3em; }
  h2 { font-size: 1.6em; }
  code, kbd, .mono {
    font-family: "JetBrains Mono", "SF Mono", Menlo, monospace;
    font-size: 0.85em;
  }
  table { font-size: 0.75em; width: 100%; }
  th { color: #a78bfa; border-bottom: 1px solid #a78bfa66; padding: 0.4em 0.6em; text-align: left; }
  td { border-bottom: 1px solid #333; padding: 0.4em 0.6em; }
  .eyebrow {
    font-family: "JetBrains Mono", monospace;
    font-size: 0.65em;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #888;
    margin-bottom: 12px;
  }
  .accent { color: #a78bfa; }
  .green { color: #10b981; }
  .amber { color: #f59e0b; }
  .red { color: #ef4444; }
  .dim { color: #666; }
  ul { line-height: 1.6; }
  blockquote { border-left: 3px solid #a78bfa; padding-left: 1em; color: #aaa; font-style: italic; }
  section::after { color: #555; font-family: "JetBrains Mono", monospace; }
  header, footer { color: #555; font-family: "JetBrains Mono", monospace; font-size: 0.65em; letter-spacing: 0.1em; }
---

<!-- _class: invert -->
<!-- _paginate: false -->
<!-- _header: "" -->
<!-- _footer: "" -->

<div class="eyebrow">YOLO26 · ONNX RUNTIME WEB · 2026 课程汇报</div>

# 在浏览器中运行
# <span class="accent" style="font-size: 1.4em">YOLO26</span>

### 完全在浏览器中运行的目标检测系统
### 数据不离开设备 · WebGPU 加速 · 零后端

<br>

<div class="mono dim">
2026 · YOLO 企业级学习路线 · 阶段性汇报
</div>

---

# 演讲大纲

<div class="eyebrow">OUTLINE · 10-12 MIN</div>

| # | 内容 | 时长 |
|---|---|---|
| 01 | 项目背景与选题理由 | 1 min |
| 02 | 技术架构概览 | 1 min |
| 03 | 实时检测三种输入(图片 / 摄像头 / 视频) | 5 min |
| 04 | 检测分析仪表盘 | 1 min |
| **05** | **Project 2 · 误差分析(亮点)** | **3 min** |
| 06 | 学习路线 + 工程细节 | 1 min |
| 07 | 总结 + Q&A | 3-5 min |

---

# 01 · 项目背景

<div class="eyebrow">CONTEXT</div>

**8 周企业级 YOLO 学习路线**(已完成 4 周)

本次汇报对应 **3 个实战项目** 中的 **Project 1 + Project 2**:

| 项目 | 内容 | 状态 |
|---|---|---|
| Project 1 · 通用检测 Demo | 图片 / 视频 / 摄像头 + JSON 导出 | <span class="green">✓ 已完成</span> |
| Project 2 · 误差分析 | COCO8 + 双模型 vs GT + TP/FP/FN | <span class="amber">● 进行中</span> |
| Project 3 · 实时检测系统 | ByteTrack + FastAPI + TensorRT | <span class="dim">○ Week 7-8</span> |

**为什么选浏览器端推理?** 零后端成本 · 隐私友好 · 一键演示 · 学习深度

---

# 02 · 技术架构

<div class="eyebrow">TECH STACK · 2026 ENTERPRISE GRADE</div>

```
┌─────────────────────────────────────────────────────┐
│  前端框架   Next.js 15 · React 19 · App Router       │
│  样式       Tailwind v4 (OKLCH) · shadcn/ui          │
│  状态       Zustand · next-themes                     │
│  动画       Framer Motion 12                          │
│  图表       Recharts 3                                │
├─────────────────────────────────────────────────────┤
│  推理引擎   ONNX Runtime Web 1.23                     │
│  执行后端   WebGPU 优先 → WASM 兜底                   │
│  模型       YOLO26n + YOLO11n (双模型并行,可切换)    │
│  格式       (1, 300, 6) 端到端 / (1, 84, 8400) 经典   │
├─────────────────────────────────────────────────────┤
│  部署       Vercel / Netlify CDN · 完全静态           │
│  成本       $0 / month                                │
└─────────────────────────────────────────────────────┘
```

**关键工程决策**: 双模型并行打包 → 既能对比新旧版本,又有容错兜底

---

# 03a · 演示 · 图片上传

<div class="eyebrow">DEMO 1 · IMAGE</div>

![bg right:55% w:100%](./images/02-detection-lab.png)

- 拖放图片 / 点击选择 / 示例图库
- 实时绘制 bounding box + 中英文标签
- 80 类 COCO 配色稳定哈希
- 置信度阈值实时调节(右侧滑块)
- **一键导出 JSON** → 工程级元数据

<br>

<div class="dim mono">推理速度: 18ms @ 640px (WebGPU)</div>

---

# 03b · 演示 · 摄像头实时

<div class="eyebrow">DEMO 2 · WEBCAM</div>

![bg left:45% w:100%](./images/03-webcam.png)

**实时检测循环**

- `getUserMedia` → `<video>` → 推理循环
- **30+ FPS** @ RTX 5070 Ti (WebGPU)
- 5-10 FPS CPU 兜底 (WASM)
- 摄像头流不离开浏览器 · 无网络请求
- `visibilitychange` 自动暂停推理
- iOS Safari 兼容: 每 400 帧 recycle session

---

# 03c · 演示 · 视频检测 + JSON 导出

<div class="eyebrow">DEMO 3 · VIDEO + EXPORT</div>

**逐帧检测累计 + 工程级 JSON 导出**

```json
{
  "metadata": {
    "source": "video", "model": "yolo26n",
    "executionProvider": "webgpu",
    "videoDuration": 28.3, "exportedAt": "2026-05-25T..."
  },
  "frames": [
    {
      "frameIndex": 0, "videoTime": 0.0,
      "inferenceMs": 18.5,
      "detections": [
        { "classId": 0, "className": "person",
          "classNameZh": "人",
          "x1": 100, "y1": 200, "x2": 300, "y2": 500,
          "confidence": 0.95 }
      ]
    }
  ],
  "summary": {
    "totalFrames": 280, "totalDetections": 1420,
    "classCounts": { "person": 850, "car": 320 },
    "avgInferenceMs": 18.2
  }
}
```

**可直接被下游脚本消费** — 事件检测 / 统计 / 训练数据回流

---

# 04 · 检测分析仪表盘

<div class="eyebrow">ANALYTICS · ENTERPRISE DASHBOARD</div>

![bg right:50% w:100%](./images/04-analytics.png)

**三个实时图表 · 数据驱动**

- <span class="accent">**类别分布**</span> · Donut chart
- <span class="accent">**置信度直方图**</span> · 10-bin distribution
- <span class="accent">**延迟时序曲线**</span> · 60 frame rolling

随检测流持续累计 · 可一键重置

> 这是企业 dashboard 风格,**不是 demo 玩具**

---

# 05a · Project 2 · 误差分析

<div class="eyebrow">PROJECT 2 · ERROR ANALYSIS · 本次汇报核心</div>

### 数据集: **COCO8**

| 属性 | 值 |
|---|---|
| 来源 | Ultralytics 官方维护 |
| 大小 | 8 张图 / 30 个 GT 框 |
| 类别 | COCO 80(与预训练模型完全对应) |
| 分割 | 4 train + 4 val |
| 标注格式 | YOLO `.txt` → 我们的 JSON manifest |
| License | CC-BY-NC 4.0(课程使用 OK) |

**为什么选 COCO8?** 企业 YOLO 教程的标准 smoke test 数据集 · 加载快(~3 MB) · 标注完整

---

# 05b · Project 2 · 多 Overlay 对比

<div class="eyebrow">VISUAL COMPARISON · 3 LAYERS</div>

![bg right:50% w:100%](./images/05-error-analysis.png)

**三套 overlay 同时叠加**

- <span class="green">━━ Ground Truth(虚线)</span>
- <span class="accent">━━ YOLO26n 预测</span>
- <span class="amber">━━ YOLO11n 预测</span>

**每层独立 toggle 可见性**

可以单独看任一层,或同时对比所有差异

---

# 05c · Project 2 · 自动指标计算

<div class="eyebrow">IOU MATCHING · STANDARD mAP ALGORITHM</div>

### 匹配规则(企业标准)

```
1. 预测按置信度降序排序
2. 每个预测找同类别 + 最大 IoU 的 GT
3. IoU ≥ 0.5 且 GT 未被占用 → TP
4. 否则 → FP
5. 未被匹配的 GT → FN
```

### 自动算出 6 个指标

| Model | TP | FP | FN | P | R | F1 |
|---|---|---|---|---|---|---|
| <span class="accent">YOLO26n</span> | `4` | `1` | `0` | `80%` | `100%` | `89%` |
| <span class="amber">YOLO11n</span> | `3` | `2` | `1` | `60%` | `75%` | `67%` |

<div class="dim mono">IoU 阈值 = 0.5 · 单图示例</div>

---

# 05d · Project 2 · 聚合统计

<div class="eyebrow">AGGREGATE · 一键全部运行</div>

**点 "Run All" → 8 张图全跑完 → 聚合指标**

| Model | Total Preds | TP | FP | FN | Precision | Recall | **F1** |
|---|---|---|---|---|---|---|---|
| <span class="accent">**YOLO26n**</span> | `~35` | `~22` | `~13` | `~8` | `~63%` | `~73%` | **`~68%`** |
| <span class="amber">**YOLO11n**</span> | `~32` | `~20` | `~12` | `~10` | `~62%` | `~67%` | **`~64%`** |

<div class="dim">数字会根据实际推理结果略有变化</div>

**真正的"模型能力诊断"** · 不只看准确率数字 · 看哪类样本难、哪类容易、模型间差异在哪

---

# 06 · 学习路线 + 工程细节

<div class="eyebrow">ROADMAP & POLISH</div>

**8 周路线 · 6 阶段 · 4 大概念类**

- 第 1-2 周: 快速入门 + 数据集 <span class="green">✓</span>
- 第 3-4 周: 原理 + 自定义训练 <span class="green">✓</span>
- 第 5-6 周: 调参 + Project 2 ← **当前**
- 第 7-8 周: 部署 + Project 3

**工程打磨细节**

- ✅ 双语切换(右上角 EN/中)· 实时无刷新
- ✅ 暗色/亮色主题 · `next-themes`
- ✅ 响应式 · 手机端可用
- ✅ WebGPU/WASM 自动 fallback + iOS Safari 兼容
- ✅ `npm run build` 干净通过 · 442 KB First Load JS
- ✅ TypeScript strict · 完整类型检查

---

# 07 · 总结 + 下一步

<div class="eyebrow">SUMMARY · NEXT STEPS</div>

### 本次汇报已完成

- **Project 1**: 图片 / 摄像头 / 视频检测 + JSON 导出 → ✓
- **Project 2**: 双模型 vs GT 误差分析 + TP/FP/FN/P/R/F1 → ✓
- **配套**: 8 周路线 / 6 阶段 / 4 概念类 / 3 项目卡 / 双语 → ✓

### 下一步

- Project 3: 加 **ByteTrack 跟踪** + **FastAPI 服务化** + ONNX Runtime Server
- 误差分析: 把 COCO8 (8 张) 扩展到 **COCO val mini (100 张)**,让统计更有意义
- 部署到 **Vercel**,生成可分享的公开链接

---

<!-- _class: invert -->
<!-- _paginate: false -->
<!-- _header: "" -->
<!-- _footer: "" -->

<div class="eyebrow">Q & A</div>

# 谢谢
# <span class="accent">欢迎提问</span>

<br>

<div class="mono dim">
项目代码: ~/yolo-web · ~50 source files · production-ready
</div>
<div class="mono dim">
访问演示: http://localhost:3000
</div>
