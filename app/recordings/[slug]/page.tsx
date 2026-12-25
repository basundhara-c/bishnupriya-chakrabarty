import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Original, Video } from "@/components/player";
import { name, tracks } from "@/lib/music";
import { metadataFor, videoSchema } from "@/lib/seo";

export const generateStaticParams = () => tracks.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
async function resolveSong({ params }: Props) {
  const { slug } = await params;
  return tracks.find((t) => t.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return metadataFor(await resolveSong(props));
}
export default async function RecordingPage(props: Props) {
  const song = await resolveSong(props);
  const next = tracks[(tracks.indexOf(song) + 1) % tracks.length];
  return (
    <main className="single">
      <script type="application/ld+json">
        {JSON.stringify(videoSchema(song)).replace(/</g, "\\u003c")}
      </script>
      <Link href="/" className="wordmark">
        <Image src="/lotus.svg" alt="" width={44} height={38} unoptimized />
        {name}
      </Link>
      <p className="kicker">
        {song.form} · {song.duration}
      </p>
      <h1>{song.title}</h1>
      <p className="prose">{song.setting}</p>
      <Video song={song} />
      <p className="prose">{song.credits}</p>
      <div className="controls">
        <Link href="/#music" className="text-link">
          <ArrowLeft size={17} />
          Music
        </Link>
        <Original song={song} />
        <Link href={`/recordings/${next.slug}`} className="text-link">
          Next recording
          <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
export const dynamicParams = false;
