import { OG_SIZE, previewImage } from "../lib/og";

export const alt = "GTA VI Radio: all 24 GTA VI radio stations";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return previewImage({
    game: "GTA VI Radio",
    kicker: "Out now",
    tagline: "All 24 stations from the game, synced like real radio.",
    logos: [
      "radio_icons/gta-6/cocoteo-fm.jpg",
      "radio_icons/gta-6/back-country-radio.jpg",
      "radio_icons/gta-6/afrobank-fm.jpg",
      "radio_icons/gta-6/the-chamber-106-6.jpg",
      "radio_icons/gta-6/flash-fm.jpg",
      "radio_icons/gta-6/dirty-south-classics.jpg",
    ],
    roundLogos: true,
  });
}
