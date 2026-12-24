import type { Picture } from "./types";

/**
 * Editorial stand-ins from Pexels (free licence). They set the mood until L.S Gems
 * has its own campaign photography: replace the file in public/images/editorial,
 * keep the name, and the site updates everywhere.
 */
const e = (file: string, alt: string, focus?: string): Picture => ({ src: `/images/editorial/${file}.jpg`, alt, focus, placeholder: true });

export const editorial = {
  hero: e("bride-kundan", "A bride with closed eyes wearing a kundan choker, chandelier earrings and maang tikka", "50% 40%"),
  brideEmerald: e("bride-emerald", "A bride in a kundan choker with emerald drops and a maang tikka", "50% 25%"),
  brideVermilion: e("bride-vermilion", "A bride in vermilion silk wearing a gold choker, long haar and nath", "50% 30%"),
  brideGolden: e("bride-golden", "A smiling bride wearing a matha patti and layered gold necklaces", "50% 25%"),
  corridor: e("palace-corridor", "A corridor of scalloped arches in a Jaipur palace", "50% 60%"),
  haveli: e("haveli-courtyard", "Carved sandstone galleries around a haveli courtyard in Jaisalmer", "40% 50%"),
  kundanMacro: e("kundan-macro", "Close view of a kundan necklace with green Meenakari florets and ruby drops"),
  bangles: e("bangles-mehndi", "Hands with mehndi and stacked bridal bangles", "50% 40%"),
  setting: e("stone-setting", "A setter working on a ring held in a wooden clamp", "60% 50%"),
  anvil: e("goldsmith-anvil", "A smith’s hands shaping metal beside a small anvil", "60% 40%"),
  leafwork: e("gold-leafwork", "Small gold elements being assembled at a jeweller’s bench", "50% 45%"),
  mehndi: e("mehndi-gold", "Hands covered in mehndi, wearing gold bangles", "70% 50%"),
};
