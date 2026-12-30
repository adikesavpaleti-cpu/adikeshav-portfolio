interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3">
        <span
          className="inline-flex items-center rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-xs font-medium text-indigo-300 tabular-nums"
          aria-hidden="true"
        >
          {index}
        </span>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-zinc-400">{description}</p>
      ) : null}
    </div>
  );
}
