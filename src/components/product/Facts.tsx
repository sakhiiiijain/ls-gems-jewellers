import type { Product } from "@/data/types";

/** Only what the business has supplied; nothing is inferred. */
export function Facts({ product: p }: { product: Product }) {
  const rows = [["Gold purity", p.purity], ["Net gold weight", p.weight], ["Length", p.length], ["Detailing", p.detailing], ["Reference", p.reference], ["Price", "On request"]].filter((r): r is [string, string] => !!r[1]);
  return (
    <dl className="border-t border-espresso/15">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-6 border-b border-espresso/15 py-3"><dt className="text-charcoal/75">{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}
