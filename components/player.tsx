import { ArrowUpRight } from "lucide-react";
import { embed, type Recording, youtube } from "@/lib/music";

export function Video({ song, auto = false }: { song: Recording; auto?: boolean }) {
  return (
    <iframe
      key={song.id}
      className="film"
      src={`${embed(song)}?playsinline=1&autoplay=${auto ? 1 : 0}&rel=0`}
      title={`${song.title} performed by Bishnupriya Chakrabarty`}
      referrerPolicy="strict-origin-when-cross-origin"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
    />
  );
}
export function Original({ song }: { song: Recording }) {
  return (
    <a className="text-link" href={youtube(song)} target="_blank" rel="noreferrer">
      YouTube <ArrowUpRight size={16} />
    </a>
  );
}
