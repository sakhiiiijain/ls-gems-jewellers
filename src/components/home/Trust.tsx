import Link from "next/link";
import { GoldLine, Lines, Rise } from "@/components/motion";
import { trust } from "@/data/trust";

export function Trust() {
  return (
    <section className="section">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4"><div className="lg:sticky lg:top-32"><Lines className="title" lines={["Trust, stated", "plainly."]} /></div></div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {trust.map((t, i) => (
            <li key={t.title}>
              <GoldLine delay={0.05} />
              <Rise className={`grid gap-x-10 gap-y-3 py-8 sm:grid-cols-[1fr_1.25fr] ${i === trust.length - 1 ? "pb-0" : ""}`}>
                <h3 className="subtitle">{t.title}</h3>
                <div><p>{t.text}</p><Link href={t.href} className="link mt-4 inline-block text-burgundy">{t.link}</Link></div>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
