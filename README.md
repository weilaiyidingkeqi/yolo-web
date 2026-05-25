<div align="center">

# 🎯 yolo-web

### YOLO26 浏览器端实时目标检测 · Real-time Vision AI in Your Browser

**零后端 · 隐私优先 · WebGPU 加速 · 一键部署**

[![Live Demo](https://img.shields.io/badge/Live_Demo-yolo--web--dun.vercel.app-black?style=for-the-badge&logo=vercel)](https://yolo-web-dun.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![ONNX Runtime](https://img.shields.io/badge/ONNX_Runtime_Web-1.23-005CED?style=flat-square)](https://onnxruntime.ai/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](https://opensource.org/licenses/MIT)

[在线体验](https://yolo-web-dun.vercel.app/) · [快速开始](#-快速开始) · [部署](#-部署) · [技术架构](#-技术架构) · [二次开发](#-二次开发指南)

![yolo-web hero](presentation/images/yolo-web-initial-render.png)

</div>

---

## ✨ 这是什么

**yolo-web 是一个完全运行在浏览器里的 YOLO26 目标检测系统。** 打开网页,等几秒下载模型,然后摄像头、上传图片、样本库随便玩——所有推理都在你自己的设备上完成,**图片不离开本机,无需任何后端服务器**。

> 🎓 这个项目是一份 8 周 YOLO 学习路线的**阶段性课程汇报**,演示如何把训练好的模型工程化、产品化、并以最低成本(0 元服务器费用)分发给真实用户。

## 🌟 核心特性

- 🚀 **WebGPU 加速推理** — 用最新浏览器 GPU API,RTX 5070 Ti + Chrome 可达 30+ FPS
- 🔄 **自动降级** — WebGPU 不支持时回退到 WASM 多线程(Web Workers + SIMD)
- 🔒 **隐私优先** — 图片、视频帧从不离开你的设备,无需上传服务器
- 📦 **零后端** — 全静态部署,适合 Vercel / Netlify / Cloudflare Pages 等免费托管
- 🎨 **现代化 UI** — Next.js 15 App Router + Tailwind v4 + shadcn/ui,响应式 + 暗色主题
- 🌐 **中英双语** — 内置 i18n,可一键切换语言
- 📊 **完整可视化** — 实时 FPS、检测明细表、类别分布、置信度直方图
- 🎁 **双模型切换** — YOLO26n(NMS-free,2025 最新) + YOLO11n(后备,需 JS NMS)
- 📱 **跨设备** — 桌面 / 平板 / 手机摄像头都能用(HTTPS 下)
- 🐛 **iOS Safari 已知 bug 已处理** — InferenceSession 每 400 帧自动回收,避免内存泄漏

## 🖼 在线演示

👉 **[https://yolo-web-dun.vercel.app/](https://yolo-web-dun.vercel.app/)**

打开网站后可以试三种交互:

1. **样本图片库** — 点击预置图片(`bus.jpg`、COCO8 样例)看检测结果
2. **图片上传** — 拖入或选择本地图片,检测人/车/动物等 80 个 COCO 类别
3. **摄像头实时检测** — 点"摄像头实时" → 浏览器询问授权 → 看实时检测框 + FPS

> 💡 **首次打开** 需要下载 10MB 模型 + ~26MB WASM,大约 5-15 秒(取决于网速)。下载后浏览器自动缓存,二次访问秒开。

## 🚀 快速开始

### 先决条件

- Node.js 18+ (推荐 20 LTS)
- npm 9+ / pnpm / yarn
- 现代浏览器: Chrome 113+, Edge 113+, Safari 17+, Firefox 121+(WebGPU 体验最佳)

### 本地运行

```bash
# 1. 克隆仓库
git clone https://github.com/weilaiyidingkeqi/yolo-web.git
cd yolo-web

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 浏览器打开
# http://localhost:3000
```

### 生产构建

```bash
npm run build
npm run start
```

> ⚠️ **注意**:本地 `next build` 在某些 Windows + 大型 wasm 资源场景下可能卡死。如遇此情况,**直接推到 Vercel 构建即可**——服务器资源更充足,通常能顺利完成。

## 🛠 技术栈

| 类别 | 技术 |
|---|---|
| **框架** | [Next.js 15](https://nextjs.org/) (App Router) + React 19 |
| **样式** | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (Radix Primitives) |
| **AI 推理** | [ONNX Runtime Web 1.23](https://onnxruntime.ai/) (WebGPU EP + WASM EP) |
| **模型** | [YOLO26n](https://docs.ultralytics.com/) (10MB, NMS-free) + YOLO11n (后备) |
| **状态管理** | [Zustand 5](https://github.com/pmndrs/zustand) |
| **动画** | [Framer Motion 12](https://www.framer.com/motion/) |
| **图表** | [Recharts 3](https://recharts.org/) |
| **图标** | [Lucide React](https://lucide.dev/) |
| **类型** | TypeScript 5 |
| **部署** | [Vercel](https://vercel.com/) (零配置,自动 HTTPS + CDN) |

## 🏗 技术架构

```
┌─────────────────────────────────────────────────────────────┐
│                   浏览器(用户设备)                            │
│                                                             │
│  ┌────────────────┐   ┌─────────────────┐   ┌────────────┐  │
│  │  React UI 层    │ → │  推理协调器      │ → │ ONNX Runtime│ │
│  │  (Next.js 15)   │   │  (lib/yolo/*)   │   │  WebGPU/WASM│ │
│  └────────────────┘   └─────────────────┘   └────────────┘  │
│         ↓                      ↑                    ↑       │
│  ┌────────────────┐   ┌─────────────────┐   ┌────────────┐  │
│  │ 摄像头/上传/    │   │  预处理+后处理   │   │ yolo26n.   │ │
│  │ 样本库          │   │  (NMS, 缩放等)   │   │ onnx (10MB)│ │
│  └────────────────┘   └─────────────────┘   └────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              ↑
                              │ HTTPS, 仅静态资源
                              │
┌─────────────────────────────────────────────────────────────┐
│         Vercel Edge CDN (零计算, 仅文件分发)                  │
│         · *.onnx 模型文件                                     │
│         · ort-wasm-*.wasm 运行时                              │
│         · 编译后的 Next.js 静态资源                            │
└─────────────────────────────────────────────────────────────┘
```

### 关键工程决策

| 决策 | 理由 |
|---|---|
| **不做后端** | 模型小(10MB),WebGPU 已足够快; 用户隐私 + 0 服务器成本 |
| **双模型** | YOLO26n 默认(更新), YOLO11n 后备(更广测试) |
| **NMS-free 输出** | YOLO26 原生输出 `(1,300,6)`,省去 JS 端 NMS 的复杂度和性能损耗 |
| **COOP/COEP headers** | `Cross-Origin-Embedder-Policy: require-corp` 启用 SharedArrayBuffer,WASM 多线程必需 |
| **iOS Safari 帧回收** | 每 400 帧重建 InferenceSession,绕过 [ORT issue #27584](https://github.com/microsoft/onnxruntime/issues/27584) |
| **EP 自动降级** | WebGPU → WASM,确保覆盖所有现代浏览器 |

## 📂 项目结构

```
yolo-web/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # 根布局 + 字体 + metadata
│   ├── page.tsx                  # 单页主入口
│   └── globals.css               # Tailwind 全局样式
├── components/
│   ├── detection/                # 检测核心 UI
│   │   ├── DetectionLab.tsx      # 实时检测主容器
│   │   ├── WebcamCanvas.tsx      # 摄像头流处理
│   │   ├── ImageDropzone.tsx     # 图片拖放上传
│   │   ├── SettingsPanel.tsx     # 模型/阈值/输入尺寸控制
│   │   └── DetectionOverlay.tsx  # 检测框绘制
│   ├── analytics/                # 数据可视化(类别分布/置信度直方图)
│   ├── error-analysis/           # 错检漏检案例展示
│   ├── sections/                 # 内容板块(Hero / Roadmap / Concepts ...)
│   └── ui/                       # shadcn/ui 基础组件
├── lib/
│   ├── yolo/                     # 推理核心(无 UI 依赖)
│   │   ├── session.ts            # ONNX 会话管理 + EP 降级
│   │   ├── preprocess.ts         # 图像 → tensor
│   │   ├── postprocess.ts        # YOLO26 NMS-free 输出解析
│   │   ├── postprocess-legacy.ts # YOLO11 (1,84,8400) + NMS
│   │   └── labels.ts             # COCO 80 类别名(中英)
│   ├── i18n/                     # 国际化文案
│   ├── store/                    # Zustand 状态
│   └── constants/                # 学习路线/概念/项目卡片数据
├── public/
│   ├── models/                   # *.onnx 模型权重
│   ├── ort/                      # ONNX Runtime wasm 二进制
│   └── samples/                  # 测试图片(bus.jpg + COCO8 子集)
├── presentation/                 # 课程汇报材料(slides, 演讲稿, 截图)
├── next.config.ts                # COOP/COEP headers 配置
└── package.json
```

## 📦 部署

### 部署到 Vercel(推荐,与本项目相同方案)

最简单方式: 一键 Fork + 部署。

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/weilaiyidingkeqi/yolo-web)

或手动操作:

```bash
# 1. Fork 本仓库到你的 GitHub
# 2. 打开 https://vercel.com/new
# 3. 导入你 fork 的仓库,保持默认设置
# 4. 点击 Deploy,约 2-5 分钟得到 *.vercel.app 链接
```

### 部署到其他平台

只要支持 Next.js 15 或 Node.js 静态部署即可:

- **Netlify**: 连接 GitHub,Framework 选 Next.js,其余默认
- **Cloudflare Pages**: Build command `npm run build`,Output directory `.next`
- **自托管**: `npm run build && npm run start` 或导出静态站点

> 🚨 **重要**: 必须使用 HTTPS! 摄像头权限 API (`getUserMedia`) 和 WebGPU 都强制要求 HTTPS,本地开发的 `localhost` 是唯一例外。

## 🔧 二次开发指南

### 换成你自己的 YOLO 模型

1. 用 [Ultralytics](https://docs.ultralytics.com/) 训练或下载自己的 `.pt` 模型
2. 导出为 ONNX(参考 `scripts/python-export/export_yolo.py`):

   ```python
   from ultralytics import YOLO
   model = YOLO("your-model.pt")
   model.export(format="onnx", imgsz=640, simplify=True)
   ```

3. 把生成的 `.onnx` 放到 `public/models/`
4. 在 `lib/yolo/session.ts` 添加配置:

   ```ts
   "your-model": {
     name: "your-model",
     url: "/models/your-model.onnx",
     // ... 其他元数据
   }
   ```

5. 如果不是 COCO 80 类,修改 `lib/yolo/labels.ts`

### 修改 UI 主题/品牌

- **颜色/字体**: `app/globals.css` 里的 Tailwind v4 主题变量
- **品牌名/标题**: `app/layout.tsx` 的 metadata + `lib/i18n/` 文案
- **页面组合**: `app/page.tsx` 调整各 section 顺序或增删

### 添加新功能板块

按 `components/sections/*.tsx` 的模式新建组件,然后在 `app/page.tsx` 引入。

## 🐛 已知问题与限制

- **国内访问** : `*.vercel.app` 可能不稳定。建议绑定自定义域名或换 Cloudflare Pages
- **首次加载** : 10MB 模型 + 26MB wasm,弱网约 30 秒以上
- **WebGPU 兼容性**: 部分老旧 GPU/驱动会自动回退到 WASM,FPS 较低
- **iOS < 17**: 不支持 WebGPU,只能用 WASM,FPS 较低
- **Firefox**: WebGPU 默认未启用,需在 `about:config` 开启 `dom.webgpu.enabled`

## 🤝 贡献

欢迎 issue 和 PR! 一些可以贡献的方向:

- [ ] 添加更多 YOLO 变体(YOLOv8s/m, RT-DETR 等)
- [ ] 视频文件离线推理
- [ ] 检测结果导出(JSON / COCO format)
- [ ] 实时类别过滤/筛选
- [ ] 多目标跟踪(BYTETrack / DeepSORT)
- [ ] PWA(离线可用 + 安装到桌面)

## 📜 License

MIT License — 自由用于个人、学习、商业项目,请保留版权声明。

## 🙏 致谢

- [Ultralytics YOLO](https://github.com/ultralytics/ultralytics) — YOLO 系列模型与训练框架
- [ONNX Runtime Web](https://onnxruntime.ai/) — 浏览器端推理引擎
- [Vercel](https://vercel.com/) — 免费的现代化部署平台
- [shadcn/ui](https://ui.shadcn.com/) — 优雅的组件库
- [COCO Dataset](https://cocodataset.org/) — 80 类检测基准

---

<div align="center">

**如果这个项目对你有帮助,请给个 ⭐ Star 鼓励!**

[在线演示](https://yolo-web-dun.vercel.app/) · [反馈问题](https://github.com/weilaiyidingkeqi/yolo-web/issues) · [Fork & Build](https://github.com/weilaiyidingkeqi/yolo-web/fork)

Made with ❤️ for AI engineering learners

</div>
