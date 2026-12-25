"use client";
import { ArrowLeft, ArrowRight, Expand, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { poster, type Recording, recording } from "@/lib/music";

const photos = [
  [
    "sarbari-festival",
    "Sarbari Roy Chowdhury Festival",
    "Bishnupriya in a red sari, with tanpura accompaniment",
  ],
  [
    "more-naina",
    "Rotterdam Music Conservatory",
    "Bishnupriya and Heiko Dijker on stage in Rotterdam",
  ],
  ["raag-kedar", "Salt Lake, Kolkata", "Vocal performance with the ensemble at Salt Lake"],
  [
    "raag-shuddha-kalyan",
    "Niranjan Sadan, Jadavpur",
    "Tabla, voice and harmonium at the memorial concert in Jadavpur",
  ],
  [
    "ab-ke-savan",
    "A Bengaluru home concert",
    "Bishnupriya sings into a microphone in a home concert",
  ],
  [
    "raag-bageshree",
    "Dakshini Sangeet Sammelan",
    "A stage framed in flowers at Dakshini Sangeet Sammelan",
  ],
].map(([slug, caption, alt]) => ({ track: recording(slug), caption, alt }));

export function Gallery({ listen }: { listen: (song: Recording) => void }) {
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? null : photos[index];
  const change = (step: number) =>
    setIndex((i) => (i === null ? null : (i + step + photos.length) % photos.length));
  return (
    <>
      <div className="gallery">
        {photos.slice(0, 3).map((p, i) => (
          <button
            type="button"
            key={p.track.id}
            aria-label={`View photograph · ${p.caption}`}
            onClick={() => setIndex(i)}
          >
            <Image unoptimized width={960} height={540} src={poster(p.track)} alt={p.alt} />
            <Expand size={18} />
          </button>
        ))}
      </div>
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setIndex(null);
        }}
      >
        {selected && (
          <DialogContent
            className="player gallery-view"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") change(1);
              if (e.key === "ArrowLeft") change(-1);
            }}
          >
            <DialogTitle>{selected.caption}</DialogTitle>
            <DialogDescription>
              Concert still {Number(index) + 1} of {photos.length}
            </DialogDescription>
            <Image
              unoptimized
              width={960}
              height={540}
              src={poster(selected.track)}
              alt={selected.alt}
            />
            <div className="controls">
              <button type="button" aria-label="Previous photograph" onClick={() => change(-1)}>
                <ArrowLeft />
              </button>
              <button type="button" aria-label="Next photograph" onClick={() => change(1)}>
                <ArrowRight />
              </button>
              <button
                type="button"
                className="watch"
                onClick={() => {
                  setIndex(null);
                  listen(selected.track);
                }}
              >
                Watch performance <Play size={13} fill="currentColor" />
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
