import { Lines, Rise } from "@/components/motion";

export function PageHead({ lines, children, hindi }: { lines: string[]; children?: React.ReactNode; hindi?: string }) {
  return (
    <header className="wrap grid items-end gap-x-10 gap-y-6 pt-36 pb-12 lg:grid-cols-12 lg:pt-48 lg:pb-20">
      <div className="lg:col-span-7">
        {hindi && <p lang="hi" className="mb-3 font-deva text-2xl text-gold-ink">{hindi}</p>}
        <Lines as="h1" className="display" lines={lines} />
      </div>
      {children && <Rise delay={0.2} className="lede lg:col-span-4 lg:col-start-9">{children}</Rise>}
    </header>
  );
}
