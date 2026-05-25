export interface ConceptCategory {
  id: string;
  zh: { title: string; items: string[] };
  en: { title: string; items: string[] };
}

export const CONCEPT_CATEGORIES: ConceptCategory[] = [
  {
    id: "metrics",
    zh: {
      title: "评估指标",
      items: ["Precision", "Recall", "F1 score", "IoU", "mAP50", "mAP50-95", "Confusion matrix", "PR curve"],
    },
    en: {
      title: "Metrics",
      items: ["Precision", "Recall", "F1 score", "IoU", "mAP50", "mAP50-95", "Confusion matrix", "PR curve"],
    },
  },
  {
    id: "architecture",
    zh: {
      title: "模型结构",
      items: [
        "Backbone",
        "Neck",
        "Detection head",
        "Feature pyramid",
        "Anchor-based",
        "Anchor-free",
        "NMS",
        "NMS-free / end-to-end",
      ],
    },
    en: {
      title: "Architecture",
      items: [
        "Backbone",
        "Neck",
        "Detection head",
        "Feature pyramid",
        "Anchor-based",
        "Anchor-free",
        "NMS",
        "NMS-free / end-to-end",
      ],
    },
  },
  {
    id: "data",
    zh: {
      title: "数据问题",
      items: ["类别定义清晰", "标注一致", "数据泄漏", "类别不平衡", "小目标", "遮挡 & 复杂背景", "train/val/test 划分"],
    },
    en: {
      title: "Data Quality",
      items: [
        "Clear class definition",
        "Annotation consistency",
        "Data leakage",
        "Class imbalance",
        "Small objects",
        "Occlusion & complex backgrounds",
        "train/val/test split",
      ],
    },
  },
  {
    id: "deployment",
    zh: {
      title: "部署能力",
      items: ["PyTorch 推理", "ONNX 导出", "ONNX Runtime", "TensorRT", "OpenVINO", "FP16", "INT8", "服务化 API", "性能测试"],
    },
    en: {
      title: "Deployment",
      items: [
        "PyTorch inference",
        "ONNX export",
        "ONNX Runtime",
        "TensorRT",
        "OpenVINO",
        "FP16",
        "INT8",
        "Service API",
        "Perf testing",
      ],
    },
  },
];
