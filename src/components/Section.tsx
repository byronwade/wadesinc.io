import type { ReactNode } from "react";

type SectionProps = {
  index?: string;
  label: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  index,
  label,
  children,
  className = "section",
}: SectionProps) {
  return (
    <section className={className}>
      <div className="page-inner split">
        <header className="rail">
          {index ? <p className="rail-index">{index}</p> : null}
          <h2 className="rail-label">{label}</h2>
        </header>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
