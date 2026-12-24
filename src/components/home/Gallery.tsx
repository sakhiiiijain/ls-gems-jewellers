import { Lines, Rise } from "@/components/motion";
import { InstagramIcon } from "@/components/ui/Instagram";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/data/site";

/** The house's own photographs. Swap for live posts once the Instagram API is connected. */
const shots = ["kada-maharani-ruby-kundan-orb-pair-angle", "necklace-rani-haar-gaja", "kada-rajmata-shwet-kamal-orb-pair-72g-detail", "bracelet-royal-lion-tiger-heavy-31g", "necklace-meenakari-dholna-haar", "kada-royal-gokhru-cluster-bead-pair-angle", "necklace-zewar-gulab-choker"];

export function InstagramGallery() {
  return (
    <section className="overflow-hidden pb-[clamp(5rem,11vw,11rem)]">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-10">
        <Lines className="title" lines={["From the showroom"]} />
        <Rise><a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3"><InstagramIcon /><span className="link">@{site.instagram.handle}</span></a></Rise>
      </div>
      <ul className="flex snap-x gap-3 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] sm:gap-5" tabIndex={0} aria-label="Photographs from the showroom">
        {shots.map((s, i) => (
          <li key={s} className={`w-[62vw] shrink-0 snap-center sm:w-[34vw] lg:w-[21vw] ${i % 2 ? "mt-10 lg:mt-20" : ""}`}>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram" className="group relative block aspect-[4/5] overflow-hidden bg-espresso">
              <Photo picture={{ src: `/images/pieces/${s}.jpg`, alt: "" }} sizes="(min-width:64rem) 21vw, (min-width:40rem) 34vw, 62vw" className="transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.06]" />
              <span className="absolute inset-0 grid place-items-center bg-espresso/50 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"><InstagramIcon size={30} /></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
