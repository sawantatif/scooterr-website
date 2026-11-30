/**
 * TypeScript declarations for Google's <model-viewer> web component.
 * https://modelviewer.dev
 */

declare namespace JSX {
  interface IntrinsicElements {
    "model-viewer": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & ModelViewerAttributes,
      HTMLElement
    >;
  }
}

interface ModelViewerAttributes {
  src?: string;
  alt?: string;
  poster?: string;
  "camera-controls"?: boolean | "";
  "auto-rotate"?: boolean | "";
  "auto-rotate-delay"?: number | string;
  "rotation-per-second"?: string;
  "shadow-intensity"?: number | string;
  "shadow-softness"?: number | string;
  "environment-image"?: string;
  "skybox-image"?: string;
  exposure?: number | string;
  "camera-orbit"?: string;
  "camera-target"?: string;
  "field-of-view"?: string;
  "min-camera-orbit"?: string;
  "max-camera-orbit"?: string;
  "min-field-of-view"?: string;
  "max-field-of-view"?: string;
  "interaction-prompt"?: "auto" | "none" | "when-focused";
  "interaction-prompt-style"?: "basic" | "wiggle";
  "interaction-prompt-threshold"?: number | string;
  loading?: "auto" | "lazy" | "eager";
  reveal?: "auto" | "interaction" | "manual";
  "animation-name"?: string;
  "animation-crossfade-duration"?: string;
  autoplay?: boolean | "";
  ar?: boolean | "";
  "ar-modes"?: string;
  "ar-scale"?: "auto" | "fixed";
  style?: React.CSSProperties;
  className?: string;
  id?: string;
  ref?: React.Ref<HTMLElement>;
  onLoad?: React.ReactEventHandler<HTMLElement>;
  onError?: React.ReactEventHandler<HTMLElement>;
}
