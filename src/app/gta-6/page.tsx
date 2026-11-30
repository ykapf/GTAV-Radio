import type { Metadata } from "next";
import RadioWheel from "../components/RadioWheel";
import Countdown from "../components/Countdown";
import Footer from "../components/Footer";
import { pageMetadata } from "../lib/og";
import { GTA_VI_MIXES } from "../lib/tracks/gta-6";

export const metadata: Metadata = pageMetadata("GTA VI RADIO", "Listen to all 24 GTA VI radio stations, synced like real radio.");

export default function GtaSix() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-cream">
      <RadioWheel game="gta-6" tracks={{}} mixes={GTA_VI_MIXES} banner={<Countdown />} />
      <Footer />
    </main>
  );
}
