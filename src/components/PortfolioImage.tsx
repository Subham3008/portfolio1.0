import { useState, type ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & { label: string };

export function PortfolioImage({ src, alt, label, className, ...props }: Props) {
  const [failed, setFailed] = useState<string>();
  if (!src || src === failed) {
    return (
      <span role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={!alt}
        className={`grid place-items-center bg-[var(--chip)] font-serif text-[var(--muted)] ${className ?? ""}`}>
        {label}
      </span>
    );
  }
  return <img {...props} src={src} alt={alt} className={className} onError={() => setFailed(src)} />;
}
