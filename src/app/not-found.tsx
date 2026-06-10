import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-6 py-24 sm:py-32">
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
        Signal lost
      </p>
      <h1 className="font-mono text-6xl font-bold tracking-tight text-foreground sm:text-7xl">
        404
      </h1>
      <p className="mt-6 max-w-prose leading-relaxed text-muted">
        This channel doesn&apos;t exist, or it has stopped broadcasting. Check
        the address, or tune back to the main frequency.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
      >
        Back to Channel 47
      </Link>
    </div>
  );
}
