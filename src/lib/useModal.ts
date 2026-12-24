import { useEffect, useRef } from "react";

/** Modal behaviour: lock page scroll, trap Tab, close on Escape, restore focus. */
export function useModal<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  const onClose = useRef(close);
  useEffect(() => { onClose.current = close; });
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = document.activeElement as HTMLElement | null;
    root.dataset.locked = "1";
    document.body.style.overflow = "hidden";
    const items = () => [...(ref.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex="0"]') ?? [])].filter((el) => el.offsetParent !== null);
    const t = setTimeout(() => items()[0]?.focus({ preventScroll: true }), 40);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose.current();
      if (e.key !== "Tab") return;
      const f = items();
      if (!f.length) return;
      const at = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && at <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (at === -1 || at === f.length - 1)) { e.preventDefault(); f[0].focus(); }
    };
    addEventListener("keydown", key);
    return () => {
      clearTimeout(t); removeEventListener("keydown", key);
      delete root.dataset.locked; document.body.style.overflow = "";
      before?.focus({ preventScroll: true });
    };
  }, [open]);
  return ref;
}
