export type ImageFormat = "png" | "jpeg" | "webp";
export type backgroundColor = string | null;

export interface DomShotOffset {
  x: number;
  y: number;
}

export interface DomShotOptions {
  scale?: number;
  backgroundColor?: backgroundColor;
  quality?: number;
  format?: ImageFormat;
  useCORS?: boolean;
  width?: number;
  height?: number;
  offset?: DomShotOffset;
  onClone?: (clonedElement: HTMLElement) => void;
}

export interface DomShotApi {
  capture(element: HTMLElement, options?: DomShotOptions): Promise<string>;
  download(
    element: HTMLElement,
    filename: string,
    options?: DomShotOptions,
  ): Promise<void>;
  getSupportedFormats(): ImageFormat[];
  version: string;
}

declare const DomShot: DomShotApi;

export default DomShot;
