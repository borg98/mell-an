import { readFile } from "node:fs/promises";
import { join, normalize, relative, sep } from "node:path";

type InlineSvgProps = {
  src: string;
  alt: string;
  className?: string;
};

function resolvePublicPath(src: string) {
  const relativePath = src.replace(/^\//, "");
  const publicRoot = join(process.cwd(), "public");
  const filePath = normalize(join(publicRoot, relativePath));
  const relativeToPublic = relative(publicRoot, filePath);

  if (
    relativeToPublic.startsWith(`..${sep}`) ||
    relativeToPublic === ".." ||
    relativeToPublic.startsWith("..")
  ) {
    throw new Error(`InlineSvg src must be inside /public: ${src}`);
  }

  return filePath;
}

export async function InlineSvg({ src, alt, className }: InlineSvgProps) {
  const raw = await readFile(resolvePublicPath(src), "utf8");

  const svg = raw
    .replace(/fill="(?!none|currentColor)[^"]+"/gi, 'fill="currentColor"')
    .replace(/stroke="(?!none|currentColor)[^"]+"/gi, 'stroke="currentColor"')
    .replace("<svg ", '<svg class="size-full" ');

  return (
    <div
      className={className}
      role="img"
      aria-label={alt}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
