/**
 * SpotlightCard — UI Polish Task (§2)
 * Reusable wrapper adding a cursor-tracking emerald spotlight and tactile
 * border/lift polish to any card.
 *
 *  - Tracks local pointer coords into --mouse-x / --mouse-y CSS vars.
 *  - Renders a subtle 420px radial emerald sheen that fades in on hover.
 *  - Optional micro-elevation (lift) for interactive cards.
 *  - Content sits at relative z-10 so text and buttons stay crisp/clickable.
 *
 * Usage:
 *   <SpotlightCard as="article" lift className="rounded-2xl border ...">…</SpotlightCard>
 */
export default function SpotlightCard({
  as: Tag = "div",
  lift = false,
  className = "",
  children,
  ...rest
}) {
  const handleMouseMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };

  return (
    <Tag
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden transition-[border-color,transform] duration-300 hover:border-emerald-500/40 ${
        lift ? "hover:-translate-y-0.5" : ""
      } ${className}`}
      {...rest}
    >
      {/* Mouse-glide radial emerald sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(16, 185, 129, 0.10), transparent 65%)",
        }}
      />
      {/* Content above the sheen — stays crisp and clickable */}
      <div className="relative z-10">{children}</div>
    </Tag>
  );
}