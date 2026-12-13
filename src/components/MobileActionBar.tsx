import { CallButton, WhatsAppButton } from "./ContactButtons";

/** Thumb-zone call/WhatsApp bar: always visible on phones, where most bookings start. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/80 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-2xl sm:hidden">
      <div className="grid grid-cols-2 gap-3">
        <CallButton source="mobile_bar" tone="dark" className="w-full">
          Call now
        </CallButton>
        <WhatsAppButton source="mobile_bar" className="w-full">
          WhatsApp
        </WhatsAppButton>
      </div>
    </div>
  );
}
