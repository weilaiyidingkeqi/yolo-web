export interface RoadmapWeek {
  week: number;
  zh: { focus: string; deliverable: string };
  en: { focus: string; deliverable: string };
}

export const ROADMAP_WEEKS: RoadmapWeek[] = [
  {
    week: 1,
    zh: { focus: "跑通预测、训练、验证、导出", deliverable: "项目 1 Demo" },
    en: { focus: "Run prediction, training, validation, export", deliverable: "Project 1 Demo" },
  },
  {
    week: 2,
    zh: { focus: "YOLO 数据格式、CVAT/Roboflow、数据集准备", deliverable: "数据集规范 + 第一版数据" },
    en: { focus: "YOLO format, CVAT/Roboflow, dataset preparation", deliverable: "Annotation spec + v1 dataset" },
  },
  {
    week: 3,
    zh: { focus: "自定义模型训练、指标理解", deliverable: "第一轮训练报告" },
    en: { focus: "Custom model training, metrics understanding", deliverable: "First training report" },
  },
  {
    week: 4,
    zh: { focus: "YOLO 原理、YOLOv1、YOLOv10", deliverable: "架构笔记 + 原理图" },
    en: { focus: "YOLO theory: YOLOv1, YOLOv10", deliverable: "Architecture notes + diagrams" },
  },
  {
    week: 5,
    zh: { focus: "系统调参、模型尺寸对比", deliverable: "实验对比表" },
    en: { focus: "Systematic tuning, n/s/m/l/x comparison", deliverable: "Experiment comparison table" },
  },
  {
    week: 6,
    zh: { focus: "工业缺陷项目迭代", deliverable: "项目 2 完成版" },
    en: { focus: "Industrial-defect project iteration", deliverable: "Project 2 release" },
  },
  {
    week: 7,
    zh: { focus: "ONNX、TensorRT、OpenVINO", deliverable: "推理速度对比" },
    en: { focus: "ONNX, TensorRT, OpenVINO", deliverable: "Inference speed comparison" },
  },
  {
    week: 8,
    zh: { focus: "实时检测系统 + 作品集整理", deliverable: "项目 3 + README + 部署文档" },
    en: { focus: "Realtime system + portfolio polish", deliverable: "Project 3 + README + deploy doc" },
  },
];

export const CURRENT_WEEK = 4;
