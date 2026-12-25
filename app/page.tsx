import Portfolio from "@/components/portfolio";
import { tracks } from "@/lib/music";
import { artist, metadataFor, urlFor } from "@/lib/seo";
export const metadata = metadataFor();
export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: artist,
    hasPart: tracks.map((t) => ({ "@type": "WebPage", name: t.title, url: urlFor(t) })),
  };
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(schema).replace(/</g, "\\u003c")}</script>
      <Portfolio />
    </>
  );
}
