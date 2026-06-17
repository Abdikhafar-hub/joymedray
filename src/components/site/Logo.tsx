import { Link } from "@tanstack/react-router";
import joymedrayLogo from "@/assets/joymedraylogo.png";

export function Logo({ inverse = false, inHeader = false }: { inverse?: boolean; inHeader?: boolean }) {
  if (inHeader) {
    return (
      <Link to="/" className="flex items-center group relative h-10 sm:h-12" aria-label="Joymedray — Home">
        <img
          src={joymedrayLogo}
          alt="Joymedray Ltd"
          className={`absolute left-0 top-1/2 -translate-y-1/2 h-[72px] sm:h-[104px] max-w-none w-auto object-contain transition-all duration-300 ${
            inverse ? "brightness-0 invert opacity-90" : ""
          }`}
        />
        <div className="w-[110px] sm:w-[150px] h-full" />
      </Link>
    );
  }

  return (
    <Link to="/" className="inline-flex items-center group" aria-label="Joymedray — Home">
      <img
        src={joymedrayLogo}
        alt="Joymedray Ltd"
        className={`h-12 sm:h-16 w-auto object-contain transition-all duration-300 ${
          inverse ? "brightness-0 invert opacity-90" : ""
        }`}
      />
    </Link>
  );
}
