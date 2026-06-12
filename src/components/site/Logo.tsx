import { Link } from "@tanstack/react-router";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  const main = inverse ? "text-white" : "text-primary";
  const sub = inverse ? "text-white/70" : "text-muted-foreground";
  const mark = inverse ? "bg-white/10 text-white" : "bg-primary text-primary-foreground";
  return (
    <Link to="/" className="flex items-center gap-3 group" aria-label="Joymedray — Home">
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-md ${mark} font-display font-bold text-lg tracking-tight shadow-card`}
      >
        J<span className="text-secondary-light">+</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold text-[1.35rem] tracking-tight ${main}`}>
          JOYMEDRAY
          <span className="ml-1 align-top text-[0.55em] font-semibold text-secondary">LTD</span>
        </span>
        <span className={`mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.22em] ${sub}`}>
          Healthcare Technology
        </span>
      </span>
    </Link>
  );
}
