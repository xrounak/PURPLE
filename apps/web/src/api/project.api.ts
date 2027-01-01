
// import { apiFetch } from "./client";

export type ClipType = "video" | "audio" | "image" | "text";

export interface Clip {
  id: string;
  projectId: string;
  title: string;
  type: ClipType;
  sourceUrl: string | null;

  // Timeline coordinates (usually in seconds or ms)
  trackIndex: number;
  startTime: number;
  duration: number;
  trimStart: number;
  trimEnd?: number | null;

  transform?: {
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    opacity: number;
  };

  volume: number;
  playbackRate: number;
}

