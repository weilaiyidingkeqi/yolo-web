export interface Phase {
  id: number;
  zh: { name: string; duration: string; description: string; skills: string[] };
  en: { name: string; duration: string; description: string; skills: string[] };
}

export const PHASES: Phase[] = [
  {
    id: 1,
    zh: {
      name: "快速入门",
      duration: "3 天",
      description: "搭环境,跑通预测/训练/验证/导出,建立整体手感。",
      skills: ["ultralytics CLI", "predict / train / val", "ONNX export"],
    },
    en: {
      name: "Quickstart",
      duration: "3 days",
      description: "Install, run predict/train/val/export, get end-to-end intuition.",
      skills: ["ultralytics CLI", "predict / train / val", "ONNX export"],
    },
  },
  {
    id: 2,
    zh: {
      name: "数据集与训练",
      duration: "第 1-2 周",
      description: "理解 YOLO 标注格式,学会数据集质量诊断与划分。",
      skills: ["YOLO 标注规范", "CVAT / Roboflow", "train/val/test 划分"],
    },
    en: {
      name: "Dataset Capability",
      duration: "Week 1-2",
      description: "YOLO annotation format, dataset QA, train/val/test split.",
      skills: ["YOLO format", "CVAT / Roboflow", "train/val/test split"],
    },
  },
  {
    id: 3,
    zh: {
      name: "原理与模型结构",
      duration: "第 3-4 周",
      description: "从会用 API 走到能解释模型为什么这样设计。",
      skills: ["Backbone / Neck / Head", "Anchor-free, NMS-free", "IoU / GIoU / DIoU"],
    },
    en: {
      name: "Theory & Architecture",
      duration: "Week 3-4",
      description: "Move from API user to architecture-aware engineer.",
      skills: ["Backbone / Neck / Head", "Anchor-free, NMS-free", "IoU / GIoU / DIoU"],
    },
  },
  {
    id: 4,
    zh: {
      name: "调参与误差分析",
      duration: "第 5-6 周",
      description: "面对漏检、误检、定位偏差,按方法论迭代。",
      skills: ["confusion matrix", "PR / F1 curves", "数据迭代"],
    },
    en: {
      name: "Tuning & Error Analysis",
      duration: "Week 5-6",
      description: "Handle false negatives, false positives, localization drift methodically.",
      skills: ["confusion matrix", "PR / F1 curves", "data iteration"],
    },
  },
  {
    id: 5,
    zh: {
      name: "部署与加速",
      duration: "第 7-8 周",
      description: "把模型从 .pt 推到 ONNX / TensorRT / OpenVINO 产品端。",
      skills: ["ONNX Runtime", "TensorRT", "FP16 / INT8 量化"],
    },
    en: {
      name: "Deployment & Acceleration",
      duration: "Week 7-8",
      description: "Push models from .pt to ONNX / TensorRT / OpenVINO production.",
      skills: ["ONNX Runtime", "TensorRT", "FP16 / INT8 quantization"],
    },
  },
  {
    id: 6,
    zh: {
      name: "企业级项目闭环",
      duration: "贯穿全程",
      description: "数据 → baseline → 误差分析 → 部署 → 监控 → 迭代,完整运营循环。",
      skills: ["dataset 版本", "实验记录", "部署文档", "监控与回归"],
    },
    en: {
      name: "Enterprise Loop",
      duration: "Throughout",
      description: "Data → baseline → analysis → deploy → monitor → iterate. The full loop.",
      skills: ["dataset versioning", "experiment logs", "deploy docs", "monitoring"],
    },
  },
];
