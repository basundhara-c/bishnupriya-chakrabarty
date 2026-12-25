import type { Metadata } from "next";
import { channel, embed, name, poster, type Recording } from "./music";

export const origin = new URL(
  process.env.SITE_URL ||
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "bishnupriya-chakrabarty.vercel.app"}`,
).origin;
export const urlFor = (t: Recording) => `${origin}/recordings/${t.slug}`;
export const description =
  "Listen to Bishnupriya Chakrabarty, a Hindustani classical vocalist and teacher in Kolkata. Explore her khayal, thumri, dadra and bhajan recordings.";
export const artist = {
  "@type": "Person",
  "@id": `${origin}/#artist`,
  name,
  alternateName: "বিষ্ণুপ্রিয়া চক্রবর্তী",
  url: `${origin}/`,
  image: `${origin}/bishnupriya.webp`,
  jobTitle: "Hindustani classical vocalist and teacher",
  homeLocation: { "@type": "City", name: "Kolkata" },
  sameAs: [channel, "https://bishnupriyasangeet.com/"],
  knowsAbout: ["Khayal", "Thumri", "Dadra", "Bhajan", "Chaiti"],
};
export function metadataFor(t?: Recording): Metadata {
  const title = t ? `${t.title} · ${name}` : `${name} · Hindustani Classical Vocalist`;
  const url = t ? urlFor(t) : `${origin}/`;
  const summary = t ? `${t.form} · ${t.setting}. ${t.credits}` : description;
  const alt = "Bishnupriya Chakrabarty · Hindustani Classical Vocalist";
  const share = { url: `${origin}/og.jpg`, width: 1200, height: 630, type: "image/jpeg", alt };
  const square = {
    url: `${origin}/og-square.jpg`,
    width: 600,
    height: 600,
    type: "image/jpeg",
    alt,
  };
  return {
    title,
    description: summary,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: name,
      locale: "en_IN",
      url,
      title,
      description: summary,
      images: [share, square],
    },
    twitter: { card: "summary_large_image", title, description: summary, images: [share] },
  };
}
export function seconds(t: Recording) {
  return t.duration.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);
}
export function videoSchema(t: Recording) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${t.title} · ${name}`,
    url: urlFor(t),
    description: t.credits,
    thumbnailUrl: origin + poster(t),
    embedUrl: embed(t),
    uploadDate: t.published,
    duration: `PT${seconds(t)}S`,
    actor: artist,
  };
}
