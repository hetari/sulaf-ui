import { copyFile, mkdir } from "node:fs/promises";

const root = new URL("..", import.meta.url);
const outDir = new URL("./public/fonts/", root);

const fonts = [
  {
    from: new URL("./node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2", root),
    to: new URL("./Geist-Variable.woff2", outDir),
  },
  {
    from: new URL("./node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2", root),
    to: new URL("./GeistMono-Variable.woff2", outDir),
  },
];

await mkdir(outDir, { recursive: true });
await Promise.all(fonts.map(({ from, to }) => copyFile(from, to)));
