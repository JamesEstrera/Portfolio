import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  index: string;
  label: string;
  children: ReactNode;
};

/** Ruled row with a small index/label column, like the reference layout. */
export default function SectionShell({
  id,
  index,
  label,
  children,
}: SectionShellProps) {
  return (
    <section id={id} className="border-b border-ink/15">
      <div className="mx-auto grid max-w-[1500px] md:grid-cols-[110px_minmax(0,1fr)]">
        <div className="flex items-center gap-3 border-b border-ink/15 px-5 py-4 text-[11px] font-semibold tracking-wide md:block md:border-b-0 md:border-r md:px-6 md:py-8">
          <span className="text-signal">{index}</span>
          <span className="md:mt-1 md:block">{label}</span>
        </div>

        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}