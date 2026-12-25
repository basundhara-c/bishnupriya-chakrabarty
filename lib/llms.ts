import {
  biography,
  channel,
  concerts,
  name,
  quote,
  recording,
  school,
  teaching,
  tracks,
  youtube,
} from "./music";
import { description, origin, urlFor } from "./seo";

export function guide(full = false) {
  const sections = [
    `# ${name}`,
    `> ${description}`,
    "## Artist",
    `- [Artist profile](${origin}/#artist)\n- [Performances](${origin}/#performances)\n- [Teaching](${origin}/#teaching)\n- [YouTube channel](${channel})`,
    ...(full
      ? [
          ...biography,
          `“${quote}” — ${name} on [Bol-Bandh Thumri](${youtube(recording("bol-bandh"))})`,
        ]
      : []),
    "## Recordings",
    tracks
      .map(
        (t) =>
          `- [${t.title}](${urlFor(t)}): ${t.form}, ${t.duration}. ${t.setting}.` +
          (full ? ` ${t.credits} [Original upload](${youtube(t)}), published ${t.published}.` : ""),
      )
      .join("\n"),
    ...(full
      ? [
          "## Performance archive",
          "Film years are publication dates. Programmes are listings from the presenters or press.",
          concerts
            .map(
              (c) =>
                `- [${c.title}](${c.url !== undefined ? c.url : urlFor(recording(c.slug))}): ${c.when} · ${c.place}`,
            )
            .join("\n"),
          "## Teaching",
          teaching,
          `- [Modern High School for Girls](${school})\n- [Pilu Thumri and training notes](https://www.youtube.com/watch?v=SBEjMi1cR8o)\n- [Artist’s earlier concert archive](https://bishnupriyasangeet.com/)`,
        ]
      : [
          "## Optional",
          `- [Full biography, performance sources and recording credits](${origin}/llms-full.txt)`,
        ]),
  ];
  return new Response(`${sections.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
