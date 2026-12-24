/** Points next/image at the files made by scripts/build-images.mjs. */
export default function loader({ src, width }: { src: string; width: number }) {
  return `${src.replace("/images/", "/_img/").replace(/\.\w+$/, "")}-${width}.webp`;
}
