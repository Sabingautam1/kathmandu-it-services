import { useId } from "react";

/**
 * Kathmandu IT Services logo, redrawn as SVG for the dark theme.
 * Mark: a mountain peak (Kathmandu / Himalaya) inside a circle,
 * with a code chevron ">" cutting into its edge.
 */
export function LogoMark({ size = 40 }) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="logo-mark"
    >
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f80e6" />
          <stop offset="1" stopColor="#0059b8" />
        </linearGradient>
        {/* Cuts a gap out of the circle where the chevron crosses it */}
        <mask id={`m${id}`}>
          <rect width="64" height="64" fill="white" />
          <polyline
            points="44,19 57,32 44,45"
            fill="none"
            stroke="black"
            strokeWidth="11"
            strokeLinejoin="miter"
          />
        </mask>
      </defs>

      <circle cx="27" cy="32" r="25" fill={`url(#g${id})`} mask={`url(#m${id})`} />
      <polyline
        points="15,44 27,17 39,44"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinejoin="miter"
      />
      <polyline
        points="44,19 57,32 44,45"
        fill="none"
        stroke="#00a651"
        strokeWidth="5"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function Logo({ size = 40, onDark = false }) {
  return (
    <span className={`logo${onDark ? " logo-on-dark" : ""}`}>
      <LogoMark size={size} />
      <span className="logo-text">
        <strong>Kathmandu</strong>
        <small>IT Services</small>
      </span>
    </span>
  );
}

export default Logo;
