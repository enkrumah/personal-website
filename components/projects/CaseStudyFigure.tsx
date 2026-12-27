import Image from "next/image";

export function CaseStudyFigure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  wide?: boolean;
}) {
  return (
    <figure className="mt-10 max-w-4xl">
      <div className="overflow-hidden border border-line bg-[#10151e]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full"
          sizes="(min-width: 896px) 896px, 100vw"
        />
      </div>
      <figcaption className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
