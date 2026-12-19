import type { SignaturePadFormat } from "./types";

/** Turns the outline of a stroke into the `d` of a smooth, closed SVG path. */
export function toPath(outline: number[][]) {
  if (!outline.length) return "";
  const round = (value: number) => Math.round(value * 100) / 100;
  const curves = outline.map(([x = 0, y = 0], index) => {
    const [nextX = 0, nextY = 0] = outline[(index + 1) % outline.length]!;
    return `${round(x)} ${round(y)} ${round((x + nextX) / 2)} ${round((y + nextY) / 2)}`;
  });
  const [x = 0, y = 0] = outline[0]!;
  return `M${round(x)} ${round(y)} Q${curves.join(" ")} Z`;
}

export type ImageOptions = {
  width: number;
  height: number;
  color: string;
  background?: string;
};

const escape = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

export function toSvg(paths: string[], { width, height, color, background }: ImageOptions) {
  const fill = background ? `<rect width="100%" height="100%" fill="${escape(background)}"/>` : "";
  const ink = paths.map((path) => `<path d="${escape(path)}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${fill}<g fill="${escape(color)}">${ink}</g></svg>`;
}

/** A data URL of the drawing. PNG and JPEG are drawn at `scale` times the size, to stay sharp. */
export async function toImage(
  paths: string[],
  format: SignaturePadFormat,
  options: ImageOptions,
  scale = 2,
) {
  // JPEG has no transparency, so it would turn black.
  const background = options.background ?? (format === "jpeg" ? "#ffffff" : undefined);
  const source = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(toSvg(paths, { ...options, background }))}`;
  if (format === "svg") return source;

  const image = new Image();
  image.src = source;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = options.width * scale;
  canvas.height = options.height * scale;
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL(`image/${format}`);
}
