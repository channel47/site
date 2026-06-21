"use client";

import Link from "next/link";
import { useCart } from "@/context/cart";
import { formatPrice, type Skill } from "@/data/skills";

export default function SkillCard({ skill }: { skill: Skill }) {
  const { add, has } = useCart();
  const available = skill.status === "available";
  const inCart = has(skill.slug);

  const labTag = `Lab ${String(skill.lab.number).padStart(2, "0")} · ${skill.lab.name}`;

  function onAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    add(skill.slug);
  }

  return (
    <div
      className={`group relative flex flex-col rounded-xl border bg-card p-6 transition-colors duration-200 ${
        available
          ? "border-line hover:border-accent/50 hover:bg-card-hover"
          : "border-line/70 opacity-60"
      }`}
    >
      {/* Full-card click target for available skills */}
      {available && (
        <Link
          href={`/skills/${skill.slug}`}
          className="absolute inset-0 z-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          aria-label={`View ${skill.title}`}
        />
      )}

      {/* Top row: lab tag + status */}
      <div className="relative z-10 mb-5 flex items-center justify-between gap-3 pointer-events-none">
        <span className="badge text-accent/80">{labTag}</span>
        {available ? (
          <span className="badge text-faint">{formatPrice(skill.price)}</span>
        ) : (
          <span className="badge rounded-full border border-line-strong px-2 py-0.5 text-faint">
            Coming soon
          </span>
        )}
      </div>

      {/* Title + description */}
      <div className="relative z-10 flex-1 pointer-events-none">
        <h3 className="text-lg font-semibold tracking-tight text-fg">
          {skill.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {skill.description}
        </p>
      </div>

      {/* Footer: price + add */}
      <div className="relative z-10 mt-6 flex items-center justify-between gap-3">
        {available ? (
          <>
            <span className="font-mono text-sm font-medium text-fg pointer-events-none">
              {formatPrice(skill.price)}
            </span>
            <button
              type="button"
              onClick={onAdd}
              disabled={inCart}
              className="pointer-events-auto rounded-md border border-line-strong px-3.5 py-2 font-mono text-xs font-medium tracking-tight text-fg transition-colors hover:border-accent hover:text-accent disabled:cursor-default disabled:border-accent/40 disabled:text-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              {inCart ? "In cart ✓" : "Add to cart"}
            </button>
          </>
        ) : (
          <span className="font-mono text-xs text-faint pointer-events-none">
            On the roadmap
          </span>
        )}
      </div>
    </div>
  );
}
