import { PlusIcon } from "./icons";

/** Native <details>: works without JS, and stays fully visible to search engines. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {f.q}
            <span className="chev grid size-9 shrink-0 place-items-center rounded-full bg-mist transition-transform duration-300 ease-apple">
              <PlusIcon className="size-4" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-base leading-relaxed text-ink-soft sm:text-lg">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
