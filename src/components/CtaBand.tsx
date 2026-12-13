import Image from "next/image";
import { site } from "@/data/site";
import { CallButton, WhatsAppButton } from "./ContactButtons";

export function CtaBand({
  title = "Your ride is one message away.",
  lead = "Tell us where, when and how many. We reply with the right vehicle and a clear fare.",
  message,
  source = "cta_band",
}: {
  title?: string;
  lead?: string;
  message?: string;
  source?: string;
}) {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-navy-900 px-6 py-16 text-white sm:px-12 sm:py-20">
        <div className="absolute inset-y-0 right-0 -z-10 w-[52%] max-lg:hidden [mask-image:linear-gradient(to_left,black_55%,transparent)]">
          <Image src="/brand/nandu-cab.webp" alt="" fill sizes="45vw" className="object-cover opacity-90" />
        </div>
        <div className="pointer-events-none absolute -top-40 -left-20 -z-10 size-[480px] rounded-full bg-gold-500/15 blur-[120px]" />
        <div className="max-w-xl">
          <h2 className="reveal text-3xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h2>
          <p className="reveal mt-4 text-lg text-white/70">{lead}</p>
          <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton size="lg" source={source} message={message}>WhatsApp us</WhatsAppButton>
            <CallButton size="lg" tone="glass" source={source}>{site.phoneDisplay}</CallButton>
          </div>
        </div>
      </div>
    </section>
  );
}
