import Link from "next/link";
import { WhatsAppButton } from "@/components/ContactButtons";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="font-script text-6xl text-gold-500">Oops.</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">Wrong turn on the ghat.</h1>
        <p className="mt-4 text-lg text-ink-soft">This page doesn&apos;t exist, but your ride still can.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-11 items-center rounded-full bg-navy-900 px-6 font-semibold text-white hover:bg-navy-800">
            Back home
          </Link>
          <WhatsAppButton source="404">WhatsApp us</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
