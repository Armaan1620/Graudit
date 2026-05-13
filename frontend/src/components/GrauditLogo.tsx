type GrauditLogoProps = {
  /** Display size in CSS pixels (square). */
  size?: number;
  className?: string;
};

/** User-provided mark; file lives in `public/graudit-logo.png`. */
export function GrauditLogo({ size = 64, className }: GrauditLogoProps) {
  return (
    <img
      src="/graudit-logo.png"
      width={size}
      height={size}
      alt=""
      decoding="async"
      draggable={false}
      className={["aspect-square object-contain", className].filter(Boolean).join(" ")}
      aria-hidden
    />
  );
}

