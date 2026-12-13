import Link from "next/link";
import { appCabNotice } from "@/data/content";
import { site } from "@/data/site";
import { WhatsAppButton } from "./ContactButtons";
import { ArrowRightIcon, ShieldIcon } from "./icons";

/** The "Ola & Uber can't pick up in Lonavala" highlight. `strip` = full-width band, `card` = inline box. */
export function AppCabBanner({ variant = "strip", source = "appcab_banner" }: { variant?: "strip" | "card"; source?: string }) {
  const body = (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-gold-400">
          <ShieldIcon className="size-6" />
        </span>
        <div>
          <p className="text-lg font-bold tracking-tight text-navy-950 sm:text-xl">{appCabNotice.short}</p>
          <p className="mt-1 text-navy-900/80">
            {appCabNotice.cta}{" "}
            <Link href="/ola-uber-lonavala" className="font-semibold text-navy-900 underline underline-offset-4 hover:no-underline">
              Why?
            </Link>
          </p>
        </div>
      </div>
      <WhatsAppButton
        source={source}
        message={`Hi ${site.shortName}, I need a cab in Lonavala. Pickup: __, Drop: __, Date/time: __, People: __`}
        className="shrink-0 self-start sm:self-auto"
      >
        Book a local cab <ArrowRightIcon className="size-4" />
      </WhatsAppButton>
    </div>
  );

  if (variant === "card") {
    return <aside className="reveal rounded-[28px] bg-gold-100 p-6 ring-1 ring-gold-500/30 sm:p-7">{body}</aside>;
  }
  return (
    <aside className="bg-gold-400">
      <div className="mx-auto max-w-7xl px-5 py-7 lg:px-8">{body}</div>
    </aside>
  );
}
