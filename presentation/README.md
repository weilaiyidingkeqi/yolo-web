# 课程汇报材料 · README

`presentation/` 目录包含给导师做汇报的全部材料。

```
presentation/
├── 演讲稿.md         讲话稿(含 Q&A 预案)
├── slides.md         Marp 幻灯片(可导出 PPTX / PDF)
├── README.md         本文档
└── images/
    ├── yolo-web-initial-render.png     已有 · 首次渲染全页
    ├── yolo-web-final-fullpage.png     已有 · 最终全页
    └── (待补充)                         见下方截图清单
```

---

## 一、Marp 幻灯片 → PowerPoint / PDF 导出

`slides.md` 是 Marp 格式的 Markdown,可一键导出为 .pptx / .pdf / .html。

### 安装 Marp CLI(一次性)

```bash
npm install -g @marp-team/marp-cli
```

### 导出为 PowerPoint

```bash
cd presentation
marp slides.md --pptx -o slides.pptx
```

### 导出为 PDF

```bash
marp slides.md --pdf --allow-local-files -o slides.pdf
```

### 实时预览(开发幻灯片时用)

```bash
marp slides.md --preview
```

### VS Code 用户(更省事)

装 [Marp for VS Code](https://marketplace.visualstudio.com/items?itemName=marp-team.marp-vscode) 扩展,打开 `slides.md` 就有实时预览,右上角按钮可直接导出 PPTX / PDF。

---

## 二、截图清单(导出 PPT 前需要补齐)

`slides.md` 引用了以下图片,需要从实际页面截取放到 `presentation/images/`:

| 文件名 | 内容 | 截取建议 |
|---|---|---|
| `02-detection-lab.png` | Detection Lab 区(检测好一张街景图,带 bounding box) | 上传一张街景图后,截取整个 Live Demo 段 |
| `03-webcam.png` | 摄像头实时检测(自己被识别为 person) | 启动摄像头后截取 video + overlay 区 |
| `04-analytics.png` | 分析仪表盘三个图表 | 跑几次检测累积数据后,截取 Detection Analytics 段 |
| `05-error-analysis.png` | Project 2 误差分析 · 多 overlay 视图 | 选中一张 COCO8 样本,等推理完成,截取主视图(GT + Y26 + Y11 同时显示) |

### 截图操作

**Windows 截图**:
- `Win + Shift + S` → 框选区域 → 自动复制到剪贴板 → 粘贴到画图保存
- 或 `截图工具` 直接截屏并保存

**推荐 Edge / Chrome 浏览器全页截图**:
- F12 打开 DevTools → `Ctrl + Shift + P` → 输入 `Capture full size screenshot`
- 或 `Capture node screenshot` 截取单个元素

**截图设置建议**:
- 浏览器窗口宽度 ≥ 1280px(保证 desktop 布局)
- 暗色模式(已是默认)
- 中文界面(切换语言按钮在右上角)
- 用 PNG 格式,保留清晰度

---

## 三、演讲流程速查

### 开始前 Checklist

- [ ] `npm run dev` 启动 dev server(`http://localhost:3000`)
- [ ] 浏览器打开页面,等首页加载好(2-3 秒)
- [ ] 准备 1-2 张测试图片(街景、办公室)放桌面
- [ ] 准备 1 段 10-30 秒短视频
- [ ] 摄像头权限已允许
- [ ] 缩放调到 90%,让段落更紧凑
- [ ] 在 Error Analysis 段提前点 1-2 张 thumbnail 让模型预加载

### 演讲节奏

```
00:00 开场 + 项目背景  (1.5 min)
01:30 技术架构        (1 min)
02:30 演示三种输入    (5 min)  ← 留时间给观众看 boxes 出现
07:30 分析仪表盘      (1 min)
08:30 Project 2 误差分析 (3 min)  ← 核心亮点,留足时间
11:30 学习路线 + 工程细节 (1 min)
12:30 总结            (30 s)
13:00 Q&A             (3-5 min)
```

---

## 四、Marp 自定义说明

如果想调整幻灯片视觉:

- **主题切换**: `slides.md` 头部的 `theme: default` 可改为 `gaia` / `uncover`
- **颜色调整**: 修改 `style:` 块里的 CSS(accent 色当前 `#a78bfa`,可改)
- **图片位置**: `![bg right:50% w:100%](./images/xxx.png)` — `right:50%` 表示放右边 50% 宽,`w:100%` 是图片宽度
- **页面比例**: `size: 16:9` 或 `4:3`

[Marp 完整文档](https://marpit.marp.app/)

---

## 五、如果不想用 Marp

直接把 `slides.md` 的内容手动复制到 PowerPoint / Keynote / Google Slides,然后拖入对应图片即可。我把每页内容都按"一页 = 一节"组织好了。
