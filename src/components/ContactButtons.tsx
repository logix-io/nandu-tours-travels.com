"use client";

import { track } from "@vercel/analytics";
import type { ReactNode } from "react";
import { telHref, whatsappHref } from "@/lib/contact";
import { PhoneIcon, WhatsAppIcon } from "./icons";

type Size = "md" | "lg";
const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem] gap-2",
  lg: "h-14 px-7 text-base gap-2.5",
};

export function WhatsAppButton({
  message,
  children = "WhatsApp us",
  size = "md",
  source,
  className = "",
}: {
  message?: string;
  children?: ReactNode;
  size?: Size;
  source: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener"
      onClick={() => track("whatsapp_click", { source })}
      className={`inline-flex items-center justify-center rounded-full bg-whatsapp font-semibold text-white shadow-[0_8px_24px_-8px_rgb(31_168_85/0.6)] transition duration-300 ease-apple hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] ${sizes[size]} ${className}`}
    >
      <WhatsAppIcon className="size-5" />
      {children}
    </a>
  );
}

export function CallButton({
  children = "Call now",
  size = "md",
  source,
  tone = "light",
  className = "",
}: {
  children?: ReactNode;
  size?: Size;
  source: string;
  tone?: "light" | "dark" | "glass";
  className?: string;
}) {
  const tones = {
    light: "bg-white text-navy-900 ring-1 ring-navy-900/10 hover:bg-mist",
    dark: "bg-navy-900 text-white hover:bg-navy-800",
    glass: "bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-xl hover:bg-white/25",
  };
  return (
    <a
      href={telHref}
      onClick={() => track("call_click", { source })}
      className={`inline-flex items-center justify-center rounded-full font-semibold transition duration-300 ease-apple hover:scale-[1.03] active:scale-[0.98] ${tones[tone]} ${sizes[size]} ${className}`}
    >
      <PhoneIcon className="size-5" />
      {children}
    </a>
  );
}
