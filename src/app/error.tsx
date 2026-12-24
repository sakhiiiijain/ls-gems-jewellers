"use client";
import { useEffect } from "react";
import { site, tel } from "@/data/site";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="wrap min-h-[80vh] pt-48 pb-32">
      <h1 className="display">Something slipped.</h1>
      <p className="lede mt-6 max-w-lg">This page did not load properly. Try again, or call us on {site.desks[0].number}.</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"><button type="button" onClick={retry} className="btn btn-solid">Try again</button><a href={tel(site.desks[0].number)} className="link">Call the retail desk</a></div>
    </div>
  );
}
