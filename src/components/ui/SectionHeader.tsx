
type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  number?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  number,
}: SectionHeaderProps) {
  return (
    <div className="mb-10">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-cyan-400" />

        <span className="text-[10px] font-semibold tracking-[0.3em] text-cyan-400">
          {eyebrow}
        </span>

        {number && (
          <span className="text-[10px] tracking-widest text-slate-600">
            / {number}
          </span>
        )}
      </div>

      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
        {title}
        <span className="text-cyan-400">.</span>
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}
