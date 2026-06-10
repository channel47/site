export function SectionHeading({
  number,
  title,
  id,
}: {
  number: string;
  title: string;
  id?: string;
}) {
  return (
    <h2
      id={id}
      className="mb-6 flex items-baseline gap-3 text-lg font-semibold tracking-tight text-foreground"
    >
      <span
        aria-hidden="true"
        className="font-mono text-xs font-normal tracking-widest text-accent"
      >
        {number} /
      </span>
      {title}
    </h2>
  );
}
