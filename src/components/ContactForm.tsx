"use client";
import { useRef, useState } from "react";
import { site } from "@/data/site";
import { whatsapp } from "@/lib/enquiry";

type Errors = Partial<Record<"name" | "phone" | "email" | "message", string>>;

function validate(d: Record<string, string>): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please tell us your name.";
  if (!d.phone.trim() && !d.email.trim()) e.phone = "Leave a phone number or an email so we can reply.";
  else if (d.phone.trim() && !/^\+?[\d\s()-]{8,18}$/.test(d.phone.trim())) e.phone = "This number looks incomplete. Include the full number with its area or country code.";
  if (d.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Check the email address, for example name@example.com.";
  if (d.message.trim().length < 10) e.message = "Add a sentence about what you are looking for.";
  return e;
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);
  const data = () => Object.fromEntries([...new FormData(form.current!)].map(([k, v]) => [k, String(v)]));

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const d = data(), e = validate(d);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { (form.current!.elements.namedItem(first) as HTMLElement).focus(); return; }
    const url = whatsapp([`Hello L.S Gems & Jewellers, my name is ${d.name.trim()}.`, d.interest && `I am interested in: ${d.interest}`, d.message.trim(), d.phone && `Phone: ${d.phone.trim()}`, d.email && `Email: ${d.email.trim()}`].filter(Boolean).join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(url);
  }
  const recheck = () => { if (Object.keys(errors).length) setErrors(validate(data())); };
  const field = (id: keyof Errors, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} className="field" aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-error` : undefined} onChange={recheck} {...props} />
      {errors[id] && <p id={`${id}-error`} className="mt-2 text-[0.98rem] text-burgundy">{errors[id]}</p>}
    </div>
  );

  if (sent)
    return (
      <div role="status" className="border-t border-gold pt-8 [animation:rise_.8s_var(--ease-silk)]">
        <h2 className="title">Your message is ready in WhatsApp.</h2>
        <p className="lede mt-5">Press send there to deliver it. If WhatsApp did not open, use the button below.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href={sent} target="_blank" rel="noopener noreferrer" className="btn btn-solid">Open WhatsApp</a>
          <button type="button" onClick={() => setSent(null)} className="link cursor-pointer">Write another message</button>
        </div>
      </div>
    );
  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-8 sm:grid-cols-2">
      <div className="sm:col-span-2">{field("name", "Your name", { autoComplete: "name" })}</div>
      {field("phone", "Phone", { type: "tel", autoComplete: "tel" })}
      {field("email", "Email", { type: "email", autoComplete: "email" })}
      <div className="sm:col-span-2">
        <label htmlFor="interest">I am looking for</label>
        <select id="interest" name="interest" className="field cursor-pointer" defaultValue="">
          <option value="">Help choosing</option>
          {site.interests.map((i) => <option key={i}>{i}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message">Your message</label>
        <textarea id="message" name="message" rows={4} className="field resize-y" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} onChange={recheck} />
        {errors.message && <p id="message-error" className="mt-2 text-[0.98rem] text-burgundy">{errors.message}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button className="btn btn-solid">Send with WhatsApp</button>
        <p className="text-charcoal/75">Nothing is stored on this website.</p>
      </div>
    </form>
  );
}
