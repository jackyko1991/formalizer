/**
 * "▶ Watch" links under a quote: each opens the recording at the moment quoted, so a reader can hear the original
 * (in English or French) for themselves. `at` is the start in seconds.
 */
import { useLang } from "@learnkit/web";

type L = readonly [string, string];
export interface Clip {
  label: L;
  id: string;
  at: number;
}

const stamp = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function Watch({ clips }: { clips: Clip[] }) {
  const { pick } = useLang();
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
      {clips.map((c) => (
        <a
          key={c.id + c.at}
          href={`https://www.youtube.com/watch?v=${c.id}&t=${c.at}s`}
          target="_blank"
          rel="noreferrer"
          className="text-(--lk-accent) hover:underline"
        >
          ▶ {pick(c.label)} ({stamp(c.at)})
        </a>
      ))}
    </p>
  );
}

/** The recordings quoted on the RH and AI-native pages (late November 2026). */
export const MAYNARD = "FMJrEzK1wz4"; // Numberphile, 27 Nov 2026 (English)
export const SERFATY = "OwTbr2XdV28"; // France Culture, 24 Nov 2026 (French)
export const SV101 = "q8RMcxsaMeY"; // Silicon Valley 101, E262, recorded 24 Nov 2026 (Mandarin)
export const BRIDSON = "pPIfPh8VCcI"; // Numberphile, 30 Nov 2026 (English)
export const KEATING = "PjGlt3y-Nco"; // Numberphile, 23 Nov 2026 (English)
