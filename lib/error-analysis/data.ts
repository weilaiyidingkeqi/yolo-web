export interface GTBox {
  classId: number;
  className: string;
  classNameZh: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface Sample {
  id: string;
  split: "train" | "val";
  url: string;
  width: number;
  height: number;
  groundTruth: GTBox[];
}

export interface SampleManifest {
  dataset: string;
  description: string;
  license: string;
  source: string;
  totalSamples: number;
  classes: string[];
  classesZh: string[];
  samples: Sample[];
}

const MANIFEST_URL = "/samples/coco8/manifest.json";

let cachedManifest: Promise<SampleManifest> | null = null;

export function loadCoco8Manifest(): Promise<SampleManifest> {
  if (!cachedManifest) {
    cachedManifest = fetch(MANIFEST_URL).then((r) => {
      if (!r.ok) throw new Error(`Failed to load manifest: ${r.status}`);
      return r.json();
    });
  }
  return cachedManifest;
}
