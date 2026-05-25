export type ProjectStatus = "completed" | "in-progress" | "upcoming";

export interface Project {
  id: number;
  status: ProjectStatus;
  progress?: number;
  zh: { title: string; subtitle: string; goal: string; content: string[]; skills: string[] };
  en: { title: string; subtitle: string; goal: string; content: string[]; skills: string[] };
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    status: "completed",
    progress: 100,
    zh: {
      title: "通用物体检测 Demo",
      subtitle: "General Detection Demo",
      goal: "建立信心,跑通完整检测流程",
      content: [
        "使用预训练 YOLO26 / YOLO11",
        "图片、视频、摄像头三种输入",
        "导出检测框 + JSON 结果",
        "切换不同模型尺寸",
      ],
      skills: ["ultralytics", "predict CLI", "model n/s/m/l/x", "ONNX export"],
    },
    en: {
      title: "General Detection Demo",
      subtitle: "通用物体检测 Demo",
      goal: "Build confidence, run the full detection loop",
      content: [
        "Pre-trained YOLO26 / YOLO11",
        "Image / video / webcam input",
        "Export boxes + JSON results",
        "Swap model sizes",
      ],
      skills: ["ultralytics", "predict CLI", "model n/s/m/l/x", "ONNX export"],
    },
  },
  {
    id: 2,
    status: "in-progress",
    progress: 55,
    zh: {
      title: "工业缺陷检测",
      subtitle: "Industrial Defect Detection",
      goal: "贴近企业场景,完成数据闭环",
      content: [
        "自建小数据集 + 标注规范",
        "CVAT / Roboflow 协作标注",
        "训练 baseline + 3 轮数据迭代",
        "误差案例分析报告",
      ],
      skills: ["dataset versioning", "annotation QA", "error analysis", "experiment log"],
    },
    en: {
      title: "Industrial Defect Detection",
      subtitle: "工业缺陷检测",
      goal: "Enterprise scenario, complete the data loop",
      content: [
        "Build small dataset + annotation spec",
        "CVAT / Roboflow team labeling",
        "Train baseline + 3 data iterations",
        "Error-case analysis report",
      ],
      skills: ["dataset versioning", "annotation QA", "error analysis", "experiment log"],
    },
  },
  {
    id: 3,
    status: "upcoming",
    zh: {
      title: "实时检测系统",
      subtitle: "Realtime Detection System",
      goal: "从模型走向工程,产品级闭环",
      content: [
        "摄像头 / 视频流输入",
        "ByteTrack / BoT-SORT 跟踪",
        "FastAPI 服务化接口",
        "ONNX / TensorRT 部署",
        "FPS / 延迟 / 显存性能监控",
      ],
      skills: ["serving", "tracking", "ONNX Runtime", "perf monitoring"],
    },
    en: {
      title: "Realtime Detection System",
      subtitle: "实时检测系统",
      goal: "From model to product-grade system",
      content: [
        "Webcam / video stream input",
        "ByteTrack / BoT-SORT tracking",
        "FastAPI service interface",
        "ONNX / TensorRT deployment",
        "FPS / latency / VRAM monitoring",
      ],
      skills: ["serving", "tracking", "ONNX Runtime", "perf monitoring"],
    },
  },
];
