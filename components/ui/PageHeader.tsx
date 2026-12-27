import { cn } from "@/lib/cn";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="pt-12 pb-12 sm:pt-16 sm:pb-16">
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-subtle">
          {eyebrow}
        </p>
      ) : null}
      <h1
        className={cn(
          "max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-balance sm:text-6xl",
          eyebrow && "mt-3",
        )}
      >
        {title}
      </h1>
      {description ? (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
          {description}
        </p>
      ) : null}
    </header>
  );
}
