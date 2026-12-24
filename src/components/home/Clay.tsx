import { ClayRelief } from "@/components/clay/ClayRelief";
import { Lines, Rise } from "@/components/motion";

export function Clay() {
  return (
    <section className="relative h-[104svh] min-h-[42rem] cursor-crosshair overflow-hidden bg-[#f5eee0] md:h-[125vh]">
      <ClayRelief className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,#000_9%,#000_91%,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 top-[15%] mx-auto max-w-[15rem] text-center sm:max-w-md md:top-[17%]">
        <Lines className="title" lines={["First the hand,", "then the gold."]} />
        <Rise delay={0.2}><p className="mt-5">A haar is shaped long before it shines. Touch the clay and lay the leaf yourself.</p></Rise>
      </div>
    </section>
  );
}
