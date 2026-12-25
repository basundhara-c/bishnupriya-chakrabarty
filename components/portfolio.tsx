"use client";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Menu,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  biography,
  channel,
  concerts,
  name,
  poster,
  quote,
  type Recording,
  recording,
  school,
  teaching,
  tracks,
} from "@/lib/music";
import { Gallery } from "./gallery";
import { Original, Video } from "./player";
import { playDrone } from "./tanpura";
import { Wind } from "./wind";

const nav = [
  ["Home", "home"],
  ["Music", "music"],
  ["The Artist", "artist"],
  ["Performances", "performances"],
  ["Teaching", "teaching"],
];

function Lotus() {
  return <Image src="/lotus.svg" width={64} height={55} unoptimized alt="" />;
}
function PlayMark() {
  return <Play fill="currentColor" size={16} strokeWidth={1.5} />;
}
function Garland() {
  return (
    <span className="garland" aria-hidden="true">
      <Lotus />
    </span>
  );
}

export default function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [all, setAll] = useState(false);
  const [paused, setPaused] = useState(false);
  const [drone, setDrone] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const [song, setSong] = useState<Recording | null>(null);
  const [current, setCurrent] = useState("home");
  const menuButton = useRef<HTMLButtonElement>(null);
  const music = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    function closeMenuOnEscape(e: KeyboardEvent) {
      if (e.key === "Escape" && menuButton.current?.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.current.focus();
      }
    }
    window.addEventListener("keydown", closeMenuOnEscape);
    function update() {
      const position = nav.filter(
        ([, id]) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <
          window.innerHeight * 0.36,
      );
      setCurrent(position.at(-1)?.[1] ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", closeMenuOnEscape);
      stop.current?.();
    };
  }, []);
  function toggle() {
    if (stop.current) {
      stop.current();
      stop.current = null;
    } else stop.current = playDrone();
    setDrone(Boolean(stop.current));
  }
  function listen(t: Recording) {
    if (stop.current) toggle();
    setSong(t);
  }
  function move(offset: number) {
    if (song) listen(tracks[(tracks.indexOf(song) + offset + tracks.length) % tracks.length]);
  }
  const displayed = all
    ? tracks.filter((t) => filter === "All" || t.form.toLowerCase().includes(filter.toLowerCase()))
    : tracks.slice(0, 3);
  return (
    <>
      <a href="#music" className="skip">
        Skip to music
      </a>
      <header>
        <a className="wordmark" href="#home" aria-label={name}>
          <Lotus />
          <span lang="bn">বিষ্ণুপ্রিয়া চক্রবর্তী</span>
        </a>
        <nav id="navigation" data-open={menu}>
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === current ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="tanpura"
            type="button"
            aria-pressed={drone}
            aria-label="Tanpura drone"
            title={drone ? "Stop tanpura" : "Play tanpura"}
            onClick={toggle}
          >
            <span className="equalizer" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            Tanpura <span className="switch" />
          </button>
          <button
            ref={menuButton}
            type="button"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-controls="navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
            className="mobile-menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="home">
        <section className="hero" aria-label="Introduction" data-paused={paused}>
          <Image
            unoptimized
            src="/river.webp"
            alt="Watercolour portrait of Bishnupriya singing beside the river in Kolkata"
            width={1922}
            height={818}
            preload
            className="painting"
          />
          <Wind playing={drone} paused={paused} />
          <div className="petals" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="signature">
            <Garland />
            <h1>
              Bishnupriya
              <br />
              <i>Chakrabarty</i>
            </h1>
            <p>Hindustani Classical Vocalist</p>
            <Button onClick={() => listen(tracks[0])} className="listen">
              <PlayMark /> Listen now
            </Button>
          </div>
          <button
            type="button"
            className="pause"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Resume animation" : "Pause animation"}
          >
            {paused ? (
              <Play size={13} fill="currentColor" />
            ) : (
              <Pause size={13} fill="currentColor" />
            )}
          </button>
        </section>
        <section className="block-section music" ref={music} id="music">
          <div className="section-head">
            <h2>
              {all ? "All" : "Selected"} <em>Recordings</em>
            </h2>
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setFilter("All");
                setAll(!all);
              }}
            >
              {all ? "Show selection" : `View all ${tracks.length}`}
              {all ? <ChevronUp size={17} /> : <ArrowRight size={18} />}
            </button>
          </div>
          {all && (
            <div className="filters">
              {["All", "Recital", "Khayal", "Thumri", "Dadra", "Bhajan", "Stotram", "Vandana"].map(
                (label) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={filter === label}
                    onClick={() => setFilter(label)}
                  >
                    {label}
                  </button>
                ),
              )}
            </div>
          )}
          <div className="records">
            {displayed.map((t) => (
              <article key={t.slug}>
                <button
                  type="button"
                  className="cover"
                  onClick={() => listen(t)}
                  aria-label={`Play ${t.title}`}
                >
                  <Image unoptimized src={poster(t)} width={960} height={540} alt="" />
                  <span className="play">
                    <PlayMark />
                  </span>
                  <span className="duration">{t.duration}</span>
                </button>
                <Link href={`/recordings/${t.slug}`} className="record-label">
                  <div>
                    <h3>{t.title}</h3>
                    <p>
                      {t.form} <b>·</b> {t.setting}
                    </p>
                  </div>
                  <ArrowUpRight size={20} />
                </Link>
              </article>
            ))}
          </div>
          {all && (
            <button
              type="button"
              className="text-link collapse"
              onClick={() => {
                setAll(false);
                music.current?.scrollIntoView();
              }}
            >
              Show selection <ChevronUp size={16} />
            </button>
          )}
        </section>
        <section id="artist">
          <div className="block-section split">
            <figure>
              <Image
                unoptimized
                src="/bishnupriya.webp"
                width={960}
                height={960}
                alt="Bishnupriya Chakrabarty in concert, wearing a blue and gold sari"
              />
              <figcaption>Kolkata, India</figcaption>
            </figure>
            <div>
              <Garland />
              <h2>
                The <em>Artist</em>
              </h2>
              {biography.map((text) => (
                <p key={text} className="prose">
                  {text}
                </p>
              ))}
            </div>
          </div>
          <blockquote>
            “{quote}”
            <cite>
              Bishnupriya Chakrabarty on{" "}
              <button type="button" onClick={() => listen(recording("bol-bandh"))}>
                Bol-Bandh Thumri <PlayMark />
              </button>
            </cite>
          </blockquote>
        </section>
        <section id="performances" className="block-section">
          <h2>
            Selected <em>Performances</em>
          </h2>
          <p className="prose">
            From a home concert in Bengaluru to the conservatory in Rotterdam. Explore six concert
            stills and the performances behind them.
          </p>
          <Gallery listen={listen} />
          <div className="concerts">
            {concerts.map((c) => {
              const body = (
                <>
                  <small>{c.when}</small>
                  <strong>{c.title}</strong>
                  <span>{c.place}</span>
                  <span className="concert-action">
                    {c.url ? (
                      <>
                        Programme <ArrowUpRight size={16} />
                      </>
                    ) : (
                      <>
                        Listen <PlayMark />
                      </>
                    )}
                  </span>
                </>
              );
              return c.url !== undefined ? (
                <a key={c.title} href={c.url} target="_blank" rel="noreferrer">
                  {body}
                </a>
              ) : (
                <button key={c.title} type="button" onClick={() => listen(recording(c.slug))}>
                  {body}
                </button>
              );
            })}
          </div>
          <p className="date-note">Film dates refer to the year the recording was published.</p>
          <details>
            <summary>
              More venues in India <ChevronDown size={17} />
            </summary>
            <p className="prose">
              Bishnupriya’s <a href="https://bishnupriyasangeet.com/">concert archive</a> also lists
              the India Habitat Centre in Delhi, the Gulab Bari Festival in Varanasi, Ranjini Fine
              Arts in Bengaluru, Saptak in Ahmedabad and Vishnupada Mandir in Gaya.
            </p>
          </details>
        </section>
        <section id="teaching">
          <div className="block-section split">
            <div>
              <span className="kicker">Teaching</span>
              <h2>
                Swaraatma <br />
                <em>School of Music</em>
              </h2>
              <p className="prose">{teaching}</p>
              <a href={school} className="text-link" target="_blank" rel="noreferrer">
                Alaap programme <ArrowUpRight size={16} />
              </a>
            </div>
            <button
              type="button"
              className="cover"
              onClick={() => listen(recording("jagaddhatri-stotram"))}
              aria-label="Play Jagaddhatri Stotram"
            >
              <Image
                src={poster(recording("jagaddhatri-stotram"))}
                alt="Bishnupriya and a student performing Jagaddhatri Stotram"
                width={960}
                height={540}
                unoptimized
              />
              <span className="play">
                <PlayMark />
              </span>
            </button>
          </div>
        </section>
      </main>
      <footer>
        <a className="wordmark" href="#home">
          <Lotus />
          {name}
        </a>
        <a className="text-link" href={channel} target="_blank" rel="noreferrer">
          YouTube <ArrowUpRight size={16} />
        </a>
        <a className="text-link" href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
      <Dialog
        open={!!song}
        onOpenChange={(open) => {
          if (!open) setSong(null);
        }}
      >
        {song && (
          <DialogContent className="player">
            <DialogTitle>{song.title}</DialogTitle>
            <DialogDescription>
              {song.form} · {song.setting}
            </DialogDescription>
            <Video song={song} auto />
            <p>{song.credits}</p>
            <div className="controls">
              <Button aria-label="Previous recording" onClick={() => move(-1)}>
                <SkipBack />
              </Button>
              <Button aria-label="Next recording" onClick={() => move(1)}>
                <SkipForward />
              </Button>
              <Link className="text-link" href={`/recordings/${song.slug}`}>
                Details
                <ArrowRight size={16} />
              </Link>
              <Original song={song} />
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
