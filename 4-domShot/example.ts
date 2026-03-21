import DomShot from "./DomShot";

const el = {} as HTMLElement;

const strRes = DomShot.capture(el, {
  scale: 5,
  backgroundColor: null,
  quality: 0.5,
  format: "jpeg",
  useCORS: false,
  width: 512,
  height: 512,
  offset: {
    x: 100,
    y: 400,
  },
});

// @ts-expect-error
DomShot.capture(el, { scale: "two" });

// @ts-expect-error
DomShot.capture(el, { format: "bmp" });

// @ts-expect-error
DomShot.capture("not el");

DomShot.download(el, "screenshot", {
  format: "png",
  quality: 1,
});

const version: string = DomShot.version;
