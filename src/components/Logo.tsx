import Image from "next/image";
import Link from "next/link";
import wordmark from "../../public/brand/nandu-wordmark.png";
import wordmarkLight from "../../public/brand/nandu-wordmark-light.png";

/** The Nandu Tours and Travels wordmark (from branding/logo.png). `light` is for dark backgrounds. */
export function Logo({ tone = "dark", className = "h-11 w-auto", preload = false }: {
  tone?: "dark" | "light";
  className?: string;
  preload?: boolean;
}) {
  return (
    <Link href="/" className="shrink-0" aria-label="Nandu Tours and Travels, home">
      <Image
        src={tone === "dark" ? wordmark : wordmarkLight}
        alt="Nandu Tours and Travels logo"
        className={className}
        sizes="200px"
        preload={preload}
      />
    </Link>
  );
}
