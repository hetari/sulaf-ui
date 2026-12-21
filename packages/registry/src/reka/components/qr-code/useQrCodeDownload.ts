import type { QrCodeFormat } from "./types";

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The image did not load."));
    image.src = src;
  });
}

function toPng(image: CanvasImageSource, width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL("image/png");
}

/** Theme colors are often `oklch()`, which many SVG apps cannot read. So write `rgb()`. */
function setFill(element: Element, color: string, context: CanvasRenderingContext2D) {
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
  element.setAttribute("fill", `rgb(${red},${green},${blue})`);
  element.setAttribute("fill-opacity", String(alpha! / 255));
}

/** A copy of the code that looks the same outside the page. */
async function standalone(svg: SVGSVGElement, resolution: number) {
  const frame = svg.parentElement!;
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", String(resolution));
  copy.setAttribute("height", String(resolution));
  copy.removeAttribute("data-animate");
  copy.removeAttribute("class");
  copy.removeAttribute("style");

  // Token colors and classes do not exist in the file, so write the computed ones.
  const context = document.createElement("canvas").getContext("2d")!;
  const paths = svg.querySelectorAll("path");
  copy.querySelectorAll("path").forEach((path, index) => {
    setFill(path, getComputedStyle(paths[index]!).fill, context);
    path.removeAttribute("style");
  });

  const [left, top, width, height] = copy.getAttribute("viewBox")!.split(" ").map(Number);
  const background = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  background.setAttribute("x", String(left));
  background.setAttribute("y", String(top));
  background.setAttribute("width", String(width));
  background.setAttribute("height", String(height));
  setFill(background, getComputedStyle(frame).backgroundColor, context);
  copy.prepend(background);

  // Only an `<img>` logo can go in the file.
  const logo = frame.querySelector("img");
  if (logo?.naturalWidth) {
    try {
      const source = await loadImage(logo.currentSrc || logo.src);
      const box = logo.getBoundingClientRect();
      const bounds = svg.getBoundingClientRect();
      const unit = width! / bounds.width;
      // Draw it at its size in the file, so a small SVG logo stays sharp.
      const scale =
        (Math.max(box.width, box.height) * resolution) /
        bounds.width /
        Math.max(source.naturalWidth, source.naturalHeight);
      const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
      image.setAttribute("x", String(left! + (box.left - bounds.left) * unit));
      image.setAttribute("y", String(top! + (box.top - bounds.top) * unit));
      image.setAttribute("width", String(box.width * unit));
      image.setAttribute("height", String(box.height * unit));
      image.setAttribute(
        "href",
        toPng(
          source,
          Math.ceil(source.naturalWidth * scale),
          Math.ceil(source.naturalHeight * scale),
        ),
      );
      copy.append(image);
    } catch {
      // A logo from another site without CORS is left out.
    }
  }

  return new XMLSerializer().serializeToString(copy);
}

export async function downloadQrCode(
  svg: SVGSVGElement,
  { format, filename, resolution }: { format: QrCodeFormat; filename: string; resolution: number },
) {
  const markup = await standalone(svg, resolution);
  const source = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  const link = document.createElement("a");
  link.href = format === "svg" ? source : toPng(await loadImage(source), resolution, resolution);
  link.download = `${filename}.${format}`;
  link.click();
}
