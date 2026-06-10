import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-2xl flex-col gap-3 px-6 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.author} · {site.shortName}
        </p>
        <ul className="flex items-center gap-5 uppercase tracking-widest">
          <li>
            <a
              href={site.github}
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.email}`}
              className="transition-colors hover:text-foreground"
            >
              Email
            </a>
          </li>
          <li>
            <a
              href={site.repo}
              className="transition-colors hover:text-foreground"
            >
              Source
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
