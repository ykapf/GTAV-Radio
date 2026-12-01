import type { Metadata } from "next";
import RadioWheel from "../components/RadioWheel";
import Footer from "../components/Footer";
import { pageMetadata } from "../lib/og";
import { GTA_VI_EVERY_PART, GTA_VI_TALK, GTA_VI_TRACKS } from "../lib/tracks/gta-6";

export const metadata: Metadata = pageMetadata("GTA VI RADIO", "Listen to all 24 GTA VI radio stations, synced like real radio.");

export default function GtaSix() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-cream">
      <RadioWheel game="gta-6" tracks={GTA_VI_TRACKS} talk={GTA_VI_TALK} everyPart={GTA_VI_EVERY_PART} />
      <Footer />
    </main>
  );
}
