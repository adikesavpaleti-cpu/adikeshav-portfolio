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
          className="inline-flex items-center rounded-md border border-[#D6B875]/30 bg-[#D6B875]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#F2D89A] tabular-nums"
          aria-hidden="true"
        >
          {index}
        </span>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F1E8] sm:text-4xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">{description}</p>
      ) : null}
    </div>
  );
}
