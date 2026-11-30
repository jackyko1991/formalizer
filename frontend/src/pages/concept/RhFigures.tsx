/**
 * Concept ▸ AI + human: the Riemann case. Pictures first (the Feynman way), from beginner to research:
 *   CriticalStrip      where the zeros live, drawn; and why 12 trillion checked zeros are evidence, not proof
 *   PrimeSpectrum      "the primes are the frequencies of ζ": averaging along a vertical line shows lines at ln(prime powers)
 *   SpinningPrimes     the same idea step by step: one arrow per prime power, the chain, counter-rotation at ln 3
 *                      and at ln 6, then the scan (PrimeSpectrum as its last step)
 *   ProofArchitecture  a stepper: question → curated statement → AI search → machine gates → digestion → understanding,
 *                      with a lane for people and a lane for machines
 *   DigestionLadder    Tao's ranking (20 Nov 2026) of three results by how "digested" they are
 *   MirrorPipelines    the same day: AI writes / machines check / people digest vs a person writes / AI-assisted readers
 *                      look for gaps / Lean could settle the logic
 *   TwoPositions       mainstream practice next to this site's stated position
 *   OneStreamEach      one proof, two languages: each claim of 20 Nov 2026 is a ladder with one rail missing
 *   BrokenLink         Masullo's §1.4.3 as a chain with one link false as printed
 *   ShrinkingProof     the refactor of 25 Nov 2026 to scale: 17.4M → 477k → 113k lines, and its Lib/New split
 *   RefactorArchitecture  the refactor drawn as a software architecture diagram (interface, implementation, library,
 *                      application, spec, kernel as test suite, CI, review), with a definition for each part
 *   OneOpenStatement   Masullo's main line: seven targets on one open statement, proved equivalent to the main claim
 * Labels are [English, Traditional Chinese]. Animation is skipped when the reader prefers reduced motion.
 */
import { RichText, useLang } from "@learnkit/web";
import { useEffect, useMemo, useState } from "react";

type L = readonly [string, string];
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

function useReducedMotion(): boolean {
  const [reduce] = useState(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
  return reduce;
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  dashed = false,
  cls = "stroke-gray-400",
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
  cls?: string;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (d: number) =>
    `${x2 - 8 * Math.cos(a + d)},${y2 - 8 * Math.sin(a + d)}`;
  return (
    <g className={cls}>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        strokeWidth={1.6}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      <polygon
        points={`${x2},${y2} ${h(0.45)} ${h(-0.45)}`}
        className={cls.replace("stroke-", "fill-")}
      />
    </g>
  );
}

// ------------------------------------------------------------------------------------------------ 1. the critical strip

/** Imaginary parts of the first ten non-trivial zeros (to two decimals). */
const ZEROS = [
  14.13, 21.02, 25.01, 30.42, 32.94, 37.59, 40.92, 43.33, 48.01, 49.77,
];

/** The critical strip with the first zeros appearing on Re(s) = 1/2, and a ruler: how far the zeros have been checked. */
export function CriticalStrip() {
  const { pick } = useLang();
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? ZEROS.length : 0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (reduce) return;
    setShown(0);
    let k = 0;
    const t = window.setInterval(() => {
      k += 1;
      setShown(k);
      if (k >= ZEROS.length) window.clearInterval(t);
    }, 350);
    return () => window.clearInterval(t);
  }, [reduce, run]);
  const X = (re: number) => 30 + (re + 7) * 33;
  const Y = (im: number) => 262 - im * 4.3;
  return (
    <div className="w-full">
      <svg
        viewBox="0 0 700 300"
        className="w-full max-w-[700px]"
        role="img"
        aria-label={pick([
          "The critical strip: the first ten non-trivial zeros all lie on the line Re(s) = 1/2",
          "臨界帶：前十個非平凡零點都落在 Re(s) = 1/2 這條線上",
        ])}
        data-testid="critical-strip"
      >
        {/* axes */}
        <line
          x1={20}
          y1={Y(0)}
          x2={380}
          y2={Y(0)}
          strokeWidth={1.2}
          className="stroke-gray-400"
        />
        <line
          x1={X(0)}
          y1={272}
          x2={X(0)}
          y2={26}
          strokeWidth={1.2}
          className="stroke-gray-400"
        />
        <text x={384} y={Y(0) + 4} fontSize={11} className="fill-gray-500">
          Re
        </text>
        <text
          x={X(0) - 6}
          y={36}
          fontSize={11}
          textAnchor="end"
          className="fill-gray-500"
        >
          Im
        </text>
        {/* the strip and the line */}
        <rect
          x={X(0)}
          y={30}
          width={X(1) - X(0)}
          height={Y(0) - 30}
          className="fill-amber-100/70"
        />
        <line
          x1={X(0.5)}
          y1={30}
          x2={X(0.5)}
          y2={Y(0)}
          strokeWidth={1.4}
          strokeDasharray="4 3"
          className="stroke-rose-500"
        />
        <text x={X(1) + 6} y={44} fontSize={11} className="fill-amber-800">
          {pick(["critical strip", "臨界帶"])}
        </text>
        <text x={X(1) + 6} y={58} fontSize={11} className="fill-amber-800">
          0 &lt; Re(s) &lt; 1
        </text>
        <text
          x={X(0.5)}
          y={21}
          fontSize={11}
          textAnchor="middle"
          className="fill-rose-700"
        >
          Re(s) = ½
        </text>
        {/* ticks */}
        {[0, 1].map((r) => (
          <text
            key={r}
            x={X(r)}
            y={Y(0) + 16}
            fontSize={10}
            textAnchor="middle"
            className="fill-gray-500"
          >
            {r}
          </text>
        ))}
        {/* the pole at s = 1: a cross drawn as two strokes (it sits on the strip's edge) */}
        <path
          d={`M${X(1) - 3.5} ${Y(0) - 12.5} l7 7 m0 -7 l-7 7`}
          strokeWidth={1.4}
          className="fill-none stroke-gray-500"
        />
        <text
          x={X(1) + 8}
          y={Y(0) + 28}
          fontSize={10}
          className="fill-gray-500"
        >
          {pick(["pole at s = 1", "s = 1 是極點"])}
        </text>
        {/* trivial zeros */}
        {[-2, -4, -6].map((r) => (
          <g key={r}>
            <circle cx={X(r)} cy={Y(0)} r={3.5} className="fill-gray-400" />
            <text
              x={X(r)}
              y={Y(0) + 16}
              fontSize={10}
              textAnchor="middle"
              className="fill-gray-500"
            >
              {r}
            </text>
          </g>
        ))}
        <text
          x={X(-4)}
          y={Y(0) + 32}
          fontSize={10}
          textAnchor="middle"
          className="fill-gray-500"
        >
          {pick(["trivial zeros: −2, −4, −6, …", "平凡零點：−2、−4、−6、…"])}
        </text>
        {/* non-trivial zeros */}
        {ZEROS.map((im, k) => (
          <g
            key={im}
            style={{
              opacity: k < shown ? 1 : 0,
              transition: reduce ? undefined : "opacity 300ms",
            }}
          >
            <circle cx={X(0.5)} cy={Y(im)} r={4} className="fill-rose-500" />
            {k === 0 && (
              <text
                x={X(-0.4)}
                y={Y(im) + 4}
                fontSize={10}
                textAnchor="end"
                fontFamily={MONO}
                className="fill-rose-700"
              >
                ½ + 14.13i
              </text>
            )}
          </g>
        ))}
        <text x={40} y={40} fontSize={11} className="fill-gray-600">
          {pick(["the first ten non-trivial zeros", "前十個非平凡零點"])}
        </text>
        <text x={40} y={55} fontSize={10} className="fill-gray-500">
          {pick([
            "(mirrored below the axis, not drawn)",
            "（在實軸下方對稱，未畫出）",
          ])}
        </text>

        {/* the ruler */}
        <line x1={410} y1={20} x2={410} y2={280} className="stroke-gray-200" />
        <text
          x={560}
          y={22}
          fontSize={12}
          textAnchor="middle"
          className="fill-gray-900 font-semibold"
        >
          {pick(["How far has it been checked?", "檢查到多高了？"])}
        </text>
        <defs>
          <linearGradient
            id="rh-fade"
            x1="0"
            y1="1"
            x2="0"
            y2="0"
            className="text-gray-300"
          >
            <stop offset="0" stopColor="currentColor" stopOpacity={1} />
            <stop offset="1" stopColor="currentColor" stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect x={430} y={50} width={30} height={200} fill="url(#rh-fade)" />
        <Arrow x1={445} y1={70} x2={445} y2={40} cls="stroke-gray-400" />
        <rect
          x={430}
          y={250}
          width={30}
          height={12}
          className="fill-teal-600"
        />
        <text x={472} y={56} fontSize={11} className="fill-gray-700">
          {pick(["infinitely many zeros above:", "上面還有無窮多個零點："])}
        </text>
        <text x={472} y={71} fontSize={11} className="fill-gray-700">
          {pick(["no computer reaches the end", "沒有電腦算得到盡頭"])}
        </text>
        <text
          x={472}
          y={236}
          fontSize={11}
          className="fill-teal-800 font-semibold"
        >
          {pick(["checked: every zero up to", "已檢查：高度 3·10¹² 以下"])}
        </text>
        <text
          x={472}
          y={251}
          fontSize={11}
          className="fill-teal-800 font-semibold"
        >
          {pick([
            "height 3·10¹² (Platt–Trudgian)",
            "的所有零點（Platt–Trudgian）",
          ])}
        </text>
        <text x={472} y={266} fontSize={11} className="fill-teal-800">
          {pick(["≈ 12 trillion zeros, all on ½", "≈ 12 兆個零點，全在 ½ 上"])}
        </text>
        <text
          x={560}
          y={290}
          fontSize={10}
          textAnchor="middle"
          className="fill-gray-500"
        >
          {pick([
            "the strip is drawn to scale only up to height 52",
            "左圖只畫到高度 52",
          ])}
        </text>
      </svg>
      {!reduce && (
        <div className="mt-1 flex justify-center">
          <button
            onClick={() => setRun((r) => r + 1)}
            className="rounded-md border border-gray-300 bg-white px-3 py-1 text-xs text-gray-700 hover:bg-gray-100"
          >
            ↻ {pick(["Replay", "重播"])}
          </button>
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ 2. the architecture

type Lane = "people" | "machine";
interface ArchStage {
  title: L;
  boxes: { lane: Lane; t: L; sub: L }[];
  text: L;
  people: L;
  machines: L;
}
const ARCH: ArchStage[] = [
  {
    title: ["1 · The question", "1 · 問題"],
    boxes: [
      {
        lane: "people",
        t: ["The question", "問題"],
        sub: ["Riemann, 1859", "黎曼，1859"],
      },
    ],
    text: [
      "Someone has to decide what is worth proving and why. Riemann's question came out of counting primes; the generalized version (GRH) asks the same of Dirichlet *L*-functions. No machine chose this target.",
      "必須有人決定什麼值得證明、為什麼。黎曼的問題來自計算質數的分布；推廣版（GRH）對 Dirichlet *L* 函數問同樣的事。這個目標不是機器選的。",
    ],
    people: [
      "choose the problem; know why it matters",
      "選題；知道它為什麼重要",
    ],
    machines: ["nothing yet", "還沒有事"],
  },
  {
    title: ["2 · A curated statement", "2 · 審定過的陳述"],
    boxes: [
      {
        lane: "people",
        t: ["Curated statement", "審定過的陳述"],
        sub: ["Challenge.lean", "Challenge.lean"],
      },
    ],
    text: [
      "Before any search, the target is written in Lean by people and reviewed. In the RH re-check repository, `src/Challenge.lean` states five theorems importing only Mathlib (one is `riemannHypothesis`). Reviewers read it line by line: Mathlib's `riemannZeta` has a junk value at the pole $s = 1$, which the statement excludes, and every `1 / 2` compared with `s.re` is real division.",
      "在任何搜尋之前，目標要由人用 Lean 寫好並審查。在 RH 重驗儲存庫裡，`src/Challenge.lean` 陳述了五個只匯入 Mathlib 的定理（其中一個是 `riemannHypothesis`）。審查者逐行閱讀：Mathlib 的 `riemannZeta` 在極點 $s = 1$ 有一個垃圾值，陳述把它排除了；每個和 `s.re` 比較的 `1 / 2` 都是實數除法。",
    ],
    people: [
      "write and read the statement: the one part nothing else checks",
      "寫出並讀懂陳述：沒有任何東西會替你檢查的部分",
    ],
    machines: ["only: does it typecheck?", "只檢查：型別對不對？"],
  },
  {
    title: ["3 · AI search", "3 · AI 搜尋"],
    boxes: [
      {
        lane: "machine",
        t: ["AI search", "AI 搜尋"],
        sub: ["17,374,215 lines", "17,374,215 行"],
      },
    ],
    text: [
      "The model proposes, Lean answers, over and over. What came out is an artefact no person wrote line by line: 175,187 `.lean` files, 17,374,215 lines, about 1.03 GB of source. The model can be wrong a million times; only what Lean accepts survives.",
      "模型提議、Lean 回答，一次又一次。產出的是一個沒有人逐行寫過的成品：175,187 個 `.lean` 檔、17,374,215 行、約 1.03 GB 的原始碼。模型可以錯一百萬次；只有 Lean 接受的部分會留下。",
    ],
    people: [
      "steer, split, restart (how much, the public record does not yet show)",
      "引導、拆解、重來（做了多少，公開紀錄還看不出來）",
    ],
    machines: [
      "generate and test at a scale no team could",
      "以任何團隊都做不到的規模產生與測試",
    ],
  },
  {
    title: ["4 · Machine gates", "4 · 機器關卡"],
    boxes: [
      {
        lane: "people",
        t: ["Q1: right statement?", "Q1：陳述對嗎？"],
        sub: ["human reading", "人來讀"],
      },
      {
        lane: "machine",
        t: ["Q2–Q4", "Q2–Q4"],
        sub: ["build · compare · re-check", "建置 · 比對 · 重驗"],
      },
    ],
    text: [
      "Kevin Buzzard's four questions. **Q1** Does the Lean statement match the informal one? (people). **Q2** Does it compile? (hours, in a sandbox with no network). **Q3** Does it prove *that* statement with only the standard axioms? (`lake comparator` compares the trusted challenge with the untrusted solution). **Q4** Does it exploit a kernel bug? (`--paranoid`: independent kernels, here Lean's and nanoda).",
      "Kevin Buzzard 的四個問題。**Q1** Lean 陳述和非形式陳述一致嗎？（人）。**Q2** 能編譯嗎？（在沒有網路的沙盒裡跑好幾個小時）。**Q3** 它只用標準公理證出 *那個* 陳述嗎？（`lake comparator` 比對受信任的挑戰檔與不受信任的解答）。**Q4** 它有沒有利用核心的 bug？（`--paranoid`：用獨立的核心，這裡是 Lean 的與 nanoda）。",
    ],
    people: [
      "Q1, and choosing what the checks trust",
      "Q1，以及決定檢查要信任什麼",
    ],
    machines: [
      "Q2–Q4: tireless, exact, cheap to repeat",
      "Q2–Q4：不會累、精確、可以便宜地重複",
    ],
  },
  {
    title: ["5 · Digestion", "5 · 消化"],
    boxes: [
      {
        lane: "people",
        t: ["Digestion", "消化"],
        sub: ["fragments · strategy", "拆片段 · 找策略"],
      },
    ],
    text: [
      'A green check says the steps are valid; it does not say *why*. People now break the artefact into pieces, isolate the lemmas that carry the weight, rewrite them shorter, and try to extract a strategy a human can hold. Terence Tao calls the state of this work how "digested" a result is, and expects it to take time.',
      "綠色勾勾說明每一步都成立；它沒有說 *為什麼*。接下來由人把成品拆成片段，找出真正承重的引理，改寫得更短，試著萃取出人能掌握的策略。陶哲軒用一個結果被「消化」的程度來描述這項工作，並預期它需要時間。",
    ],
    people: ["find the ideas; decide what is new", "找出想法；判斷什麼是新的"],
    machines: [
      "help: search, shorten, explain, re-check every rewrite",
      "幫忙：搜尋、縮短、解說，並重驗每一次改寫",
    ],
  },
  {
    title: ["6 · Understanding", "6 · 理解"],
    boxes: [
      {
        lane: "people",
        t: ["Understanding", "理解"],
        sub: ["papers · new tools", "論文 · 新工具"],
      },
    ],
    text: [
      "The goal of mathematics is not a bit that says *true* but understanding that others can use: a written proof, new methods, connections to other problems. Many published results assume RH; a proof that people understand could become a toolkit, not just a verdict.",
      "數學的目的不是一個寫著 *真* 的位元，而是別人能用的理解：寫成文字的證明、新方法、和其他問題的連結。許多已發表的結果以 RH 為前提；一個被人理解的證明可能變成一整套工具，而不只是一個判決。",
    ],
    people: ["explain, teach, build on it", "解說、教學、在它之上繼續建造"],
    machines: ["keep every later step honest", "讓之後的每一步都保持誠實"],
  },
];

/** A box title longer than 15 characters on two lines, split at the space nearest its middle (Chinese stays on one line). */
function archTitleLines(t: string): string[] {
  if (t.length <= 15 || !t.includes(" ")) return [t];
  const mid = t.length / 2;
  let best = -1;
  for (let k = 0; k < t.length; k++)
    if (t[k] === " " && (best < 0 || Math.abs(k - mid) < Math.abs(best - mid)))
      best = k;
  return [t.slice(0, best), t.slice(best + 1)];
}

/** A "a · b · c" subline packed into lines of at most 15 characters, broken at the dots. */
function archSubLines(t: string): string[] {
  const parts = t.split(" · ");
  const out: string[] = [];
  for (const p of parts) {
    const last = out.length ? out[out.length - 1] : null;
    if (last !== null && (last + " · " + p).length <= 15)
      out[out.length - 1] = last + " · " + p;
    else out.push(p);
  }
  return out;
}

/** How AI and people prove together, one stage at a time, with a lane for people and a lane for machines. */
export function ProofArchitecture() {
  const { pick } = useLang();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (i >= ARCH.length - 1) setPlaying(false);
      else setI(i + 1);
    }, 2600);
    return () => window.clearTimeout(t);
  }, [playing, i]);
  const s = ARCH[i];
  const colX = (k: number) => 16 + k * 118;
  const laneY: Record<Lane, number> = { people: 48, machine: 150 };
  // the path the work travels: (column, lane)
  const path: [number, Lane][] = [
    [0, "people"],
    [1, "people"],
    [2, "machine"],
    [3, "machine"],
    [3, "people"],
    [4, "people"],
    [5, "people"],
  ];
  const BOX_H = 66;
  const centre = ([k, lane]: [number, Lane]): [number, number] => [
    colX(k) + 53,
    laneY[lane] + BOX_H / 2,
  ];
  return (
    <div className="w-full" data-testid="proof-architecture">
      <div className="mb-3 flex flex-wrap gap-1">
        {ARCH.map((st, k) => (
          <button
            key={k}
            onClick={() => {
              setPlaying(false);
              setI(k);
            }}
            aria-pressed={k === i}
            className={`rounded-full px-3 py-1 text-xs ${k === i ? "bg-(--lk-accent) text-white" : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-100"}`}
          >
            {pick(st.title)}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 724 236"
        className="w-full max-w-[724px]"
        role="img"
        aria-label={pick(s.title)}
      >
        <rect
          x={4}
          y={36}
          width={716}
          height={84}
          rx={10}
          className="fill-amber-50/60"
        />
        <rect
          x={4}
          y={138}
          width={716}
          height={84}
          rx={10}
          className="fill-violet-50/60"
        />
        <text
          x={12}
          y={30}
          fontSize={11}
          className="fill-amber-800 font-semibold"
        >
          {pick(["People", "人"])}
        </text>
        <text
          x={12}
          y={234}
          fontSize={11}
          className="fill-violet-800 font-semibold"
        >
          {pick(["Machines (AI and checkers)", "機器（AI 與檢查器）"])}
        </text>
        {path.slice(1).map((p, k) => {
          const [x1, y1] = centre(path[k]);
          const [x2, y2] = centre(p);
          const sameCol = path[k][0] === p[0];
          return sameCol ? (
            <Arrow
              key={k}
              x1={x1}
              y1={y1 - BOX_H / 2 - 2}
              x2={x2}
              y2={y2 + BOX_H / 2 + 2}
              cls="stroke-gray-400"
            />
          ) : (
            <Arrow
              key={k}
              x1={x1 + 53}
              y1={y1}
              x2={x2 - 55}
              y2={y2}
              cls="stroke-gray-400"
            />
          );
        })}
        {ARCH.map((st, k) =>
          st.boxes.map((b) => {
            const on = k === i;
            const y = laneY[b.lane];
            const tl = archTitleLines(pick(b.t));
            const sl = archSubLines(pick(b.sub));
            const top =
              y + (BOX_H - (tl.length * 14 + sl.length * 12)) / 2 + 10;
            return (
              <g
                key={`${k}-${b.lane}`}
                style={{
                  opacity: on ? 1 : 0.45,
                  transition: reduce ? undefined : "opacity 300ms",
                }}
              >
                <rect
                  x={colX(k)}
                  y={y}
                  width={106}
                  height={BOX_H}
                  rx={8}
                  strokeWidth={on ? 2.4 : 1.2}
                  className={
                    on
                      ? "fill-white stroke-(--lk-accent)"
                      : b.lane === "people"
                        ? "fill-white stroke-amber-400"
                        : "fill-white stroke-violet-400"
                  }
                />
                {tl.map((line, n) => (
                  <text
                    key={`t${n}`}
                    x={colX(k) + 53}
                    y={top + n * 14}
                    textAnchor="middle"
                    fontSize={11.5}
                    className="fill-gray-900 font-semibold"
                  >
                    {line}
                  </text>
                ))}
                {sl.map((line, n) => (
                  <text
                    key={`s${n}`}
                    x={colX(k) + 53}
                    y={top + tl.length * 14 + 2 + n * 12}
                    textAnchor="middle"
                    fontSize={9.5}
                    fontFamily={MONO}
                    className="fill-gray-600"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          }),
        )}
      </svg>
      <div className="mt-3 space-y-2">
        <p className="text-sm leading-relaxed text-gray-700">
          <RichText text={pick(s.text)} />
        </p>
        <div className="grid gap-2 text-xs sm:grid-cols-2">
          <p className="rounded-md bg-amber-50 px-3 py-2 text-amber-950">
            <span className="font-semibold">{pick(["People: ", "人："])}</span>
            {pick(s.people)}
          </p>
          <p className="rounded-md bg-violet-50 px-3 py-2 text-violet-950">
            <span className="font-semibold">
              {pick(["Machines: ", "機器："])}
            </span>
            {pick(s.machines)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setPlaying(false);
              setI((k) => Math.max(0, k - 1));
            }}
            disabled={i === 0}
            className="rounded-md border border-gray-300 bg-white px-3 py-1 text-xs disabled:opacity-40"
          >
            ◂ {pick(["Back", "上一步"])}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setI((k) => Math.min(ARCH.length - 1, k + 1));
            }}
            disabled={i === ARCH.length - 1}
            className="rounded-md bg-(--lk-accent) px-3 py-1 text-xs font-medium text-white disabled:opacity-40"
            data-testid="arch-next"
          >
            {pick(["Next stage", "下一階段"])} ▸
          </button>
          {!reduce && (
            <button
              onClick={() => {
                if (!playing && i === ARCH.length - 1) setI(0);
                setPlaying((p) => !p);
              }}
              className="rounded-md border border-gray-300 bg-white px-3 py-1 text-xs text-gray-700 hover:bg-gray-100"
            >
              {playing
                ? `❚❚ ${pick(["Pause", "暫停"])}`
                : `▶ ${pick(["Play all", "自動播放"])}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ Tao's ladder

const LADDER: { name: L; lean: L; human: L; digested: number; note: L }[] = [
  {
    name: ["Euler blowup", "Euler 爆破"],
    lean: ["✓ formalized", "✓ 已形式化"],
    human: ["✓ human-readable", "✓ 人可讀"],
    digested: 0.85,
    note: ["most digested", "消化得最多"],
  },
  {
    name: ["Navier–Stokes", "Navier–Stokes"],
    lean: ["✓ formalized", "✓ 已形式化"],
    human: ['"technically" readable', "「技術上」可讀"],
    digested: 0.5,
    note: ["needs a proper write-up", "需要正式的寫作"],
  },
  {
    name: ["GRH (Alpöge)", "GRH（Alpöge）"],
    lean: ["Lean only, enormous", "只有 Lean，極大"],
    human: ["— none yet", "— 還沒有"],
    digested: 0.1,
    note: ["digestion will take time", "消化需要時間"],
  },
];

/** Tao's ranking of three results by how "digested" they are. */
export function DigestionLadder() {
  const { pick } = useLang();
  const rowY = (k: number) => 62 + k * 52;
  return (
    <svg
      viewBox="0 0 660 220"
      className="w-full max-w-[660px]"
      role="img"
      aria-label={pick([
        "Three results ranked by how digested they are",
        "依消化程度排列的三個結果",
      ])}
    >
      {(
        [
          [20, ["Result", "結果"]],
          [190, ["Lean", "Lean"]],
          [320, ["Human-readable proof", "人可讀的證明"]],
          [470, ["How digested", "消化程度"]],
        ] as [number, L][]
      ).map(([x, t]) => (
        <text
          key={x}
          x={x}
          y={30}
          fontSize={11}
          className="fill-gray-500 font-semibold"
        >
          {pick(t)}
        </text>
      ))}
      <line x1={14} y1={38} x2={646} y2={38} className="stroke-gray-200" />
      {LADDER.map((r, k) => (
        <g key={k}>
          <text
            x={20}
            y={rowY(k) + 4}
            fontSize={12.5}
            className="fill-gray-900 font-semibold"
          >
            {pick(r.name)}
          </text>
          <text
            x={190}
            y={rowY(k) + 4}
            fontSize={11}
            className={k < 2 ? "fill-emerald-700" : "fill-violet-700"}
          >
            {pick(r.lean)}
          </text>
          <text
            x={320}
            y={rowY(k) + 4}
            fontSize={11}
            className={k === 0 ? "fill-emerald-700" : "fill-gray-600"}
          >
            {pick(r.human)}
          </text>
          <rect
            x={470}
            y={rowY(k) - 10}
            width={170}
            height={14}
            rx={7}
            className="fill-gray-100"
          />
          <rect
            x={470}
            y={rowY(k) - 10}
            width={170 * r.digested}
            height={14}
            rx={7}
            className="fill-amber-400"
          />
          <text
            x={470}
            y={rowY(k) + 18}
            fontSize={10}
            className="fill-gray-500"
          >
            {pick(r.note)}
          </text>
        </g>
      ))}
      <text
        x={330}
        y={212}
        textAnchor="middle"
        fontSize={10}
        className="fill-gray-500"
      >
        {pick([
          "Order from Tao's post (20 Nov 2026); bar lengths are only a picture of the order, not a measurement.",
          "順序取自陶哲軒的文章（2026 年 11 月 20 日）；長條長度只是示意順序，不是測量值。",
        ])}
      </text>
    </svg>
  );
}

// ------------------------------------------------------------------------------------------------ 3. the mirror case

/** Two pipelines from the same day, mirrored. */
export function MirrorPipelines() {
  const { pick } = useLang();
  const row = (
    y: number,
    boxes: { t: L; sub: L; cls: string; dashed?: boolean }[],
    label: L,
    status: L,
  ) => (
    <g>
      <text
        x={20}
        y={y - 10}
        fontSize={12}
        className="fill-gray-900 font-semibold"
      >
        {pick(label)}
      </text>
      {boxes.map((b, k) => (
        <g key={k}>
          <rect
            x={20 + k * 170}
            y={y}
            width={140}
            height={54}
            rx={9}
            className={b.cls}
            strokeWidth={1.6}
            strokeDasharray={b.dashed ? "5 4" : undefined}
          />
          <text
            x={90 + k * 170}
            y={y + 23}
            textAnchor="middle"
            fontSize={12}
            className="fill-gray-900 font-semibold"
          >
            {pick(b.t)}
          </text>
          <text
            x={90 + k * 170}
            y={y + 41}
            textAnchor="middle"
            fontSize={10}
            className="fill-gray-600"
          >
            {pick(b.sub)}
          </text>
          {k < boxes.length - 1 && (
            <Arrow
              x1={162 + k * 170}
              y1={y + 27}
              x2={188 + k * 170}
              y2={y + 27}
            />
          )}
        </g>
      ))}
      <rect
        x={530}
        y={y + 12}
        width={136}
        height={30}
        rx={15}
        className="fill-white stroke-gray-300"
      />
      <text
        x={598}
        y={y + 31}
        textAnchor="middle"
        fontSize={10.5}
        className="fill-gray-700"
      >
        {pick(status)}
      </text>
    </g>
  );
  const P = "fill-amber-50 stroke-amber-500";
  const A = "fill-violet-50 stroke-violet-400";
  const M = "fill-teal-50 stroke-teal-600";
  return (
    <svg
      viewBox="0 0 680 260"
      className="w-full max-w-[680px]"
      role="img"
      aria-label={pick([
        "Two claimed proofs of GRH on the same day, with the roles of people and AI reversed",
        "同一天的兩個 GRH 證明宣稱，人和 AI 的角色正好相反",
      ])}
    >
      {row(
        36,
        [
          {
            t: ["AI writes", "AI 寫"],
            sub: ["with a mathematician", "與數學家合作"],
            cls: A,
          },
          {
            t: ["Machines check", "機器檢查"],
            sub: ["Lean, independent kernels", "Lean、獨立核心"],
            cls: M,
          },
          {
            t: ["People digest", "人來消化"],
            sub: ["the open part", "尚未完成的部分"],
            cls: P,
            dashed: true,
          },
        ],
        ["Alpöge with Claude: a Lean proof", "Alpöge 與 Claude：Lean 證明"],
        ["Lean: certified 21 Nov", "Lean：11/21 已認證"],
      )}
      <line
        x1={14}
        y1={130}
        x2={666}
        y2={130}
        strokeDasharray="2 4"
        className="stroke-gray-400"
      />
      <text
        x={340}
        y={126}
        textAnchor="middle"
        fontSize={10}
        className="fill-gray-500"
      >
        {pick([
          "mirror · both announced 20 November 2026",
          "鏡像 · 兩者都在 2026 年 11 月 20 日公布",
        ])}
      </text>
      {row(
        170,
        [
          {
            t: ["A person writes", "人寫"],
            sub: ['"all human, with no AI"', "「全部是人，沒有 AI」"],
            cls: P,
          },
          {
            t: ["AI-assisted readers", "借助 AI 的讀者"],
            sub: ["report problems in ~8 h", "約 8 小時內回報問題"],
            cls: A,
          },
          {
            t: ["Lean could settle", "Lean 能判定"],
            sub: ["the logic, if formalized", "邏輯部分，若形式化"],
            cls: M,
            dashed: true,
          },
        ],
        [
          "Masullo: a natural-language proof (Vakil's post)",
          "Masullo：自然語言證明（Vakil 的文章）",
        ],
        ["problems reported", "已有人回報問題"],
      )}
      <text
        x={340}
        y={252}
        textAnchor="middle"
        fontSize={10}
        className="fill-gray-500"
      >
        {pick([
          "dashed = not done yet · as of 22 November 2026",
          "虛線 = 尚未完成 · 截至 2026 年 11 月 22 日",
        ])}
      </text>
    </svg>
  );
}

// ------------------------------------------------------------------------------------------------ 4. where we stand

/** Mainstream practice next to this site's stated position. */
export function TwoPositions() {
  const { pick } = useLang();
  const box = (
    x: number,
    y: number,
    w: number,
    t: L,
    cls: string,
    dashed = false,
  ) => (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={40}
        rx={8}
        className={cls}
        strokeWidth={1.5}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      <text
        x={x + w / 2}
        y={y + 25}
        textAnchor="middle"
        fontSize={11.5}
        className="fill-gray-900"
      >
        {pick(t)}
      </text>
    </g>
  );
  return (
    <svg
      viewBox="0 0 660 270"
      className="w-full max-w-[660px]"
      role="img"
      aria-label={pick(["Two positions", "兩種立場"])}
    >
      <text x={20} y={22} fontSize={12} className="fill-gray-900 font-semibold">
        {pick(["Mainstream practice today", "目前的主流做法"])}
      </text>
      {box(
        20,
        34,
        150,
        ["natural-language proof", "自然語言證明"],
        "fill-amber-50 stroke-amber-500",
      )}
      <Arrow x1={172} y1={54} x2={206} y2={54} />
      {box(
        210,
        34,
        210,
        ["peer review + scrutiny over time", "同儕審查 + 長期檢驗"],
        "fill-white stroke-gray-400",
      )}
      <Arrow x1={422} y1={54} x2={456} y2={54} />
      {box(
        460,
        34,
        180,
        ["accepted", "被接受"],
        "fill-emerald-50 stroke-emerald-500",
      )}
      {box(
        210,
        84,
        210,
        ["Lean proof: welcome, optional", "Lean 證明：歡迎，但非必要"],
        "fill-teal-50 stroke-teal-500",
        true,
      )}
      <line x1={14} y1={146} x2={646} y2={146} className="stroke-gray-200" />
      <text
        x={20}
        y={170}
        fontSize={12}
        className="fill-gray-900 font-semibold"
      >
        {pick([
          "This site's stated position (not a consensus)",
          "本站的立場（不是共識）",
        ])}
      </text>
      {box(
        20,
        182,
        150,
        ["natural-language proof", "自然語言證明"],
        "fill-amber-50 stroke-amber-500",
      )}
      {box(
        20,
        226,
        150,
        ["Lean proof", "Lean 證明"],
        "fill-teal-50 stroke-teal-500",
      )}
      <path
        d="M172 202 C200 202, 200 224, 228 224"
        fill="none"
        strokeWidth={1.6}
        className="stroke-gray-400"
      />
      <path
        d="M172 246 C200 246, 200 224, 228 224"
        fill="none"
        strokeWidth={1.6}
        className="stroke-gray-400"
      />
      <text
        x={232}
        y={229}
        fontSize={16}
        className="fill-gray-700 font-semibold"
      >
        +
      </text>
      <Arrow x1={248} y1={224} x2={300} y2={224} />
      {box(
        304,
        204,
        180,
        ["complete", "完整"],
        "fill-emerald-50 stroke-emerald-500",
      )}
      <text x={500} y={220} fontSize={10.5} className="fill-gray-600">
        {pick(["either one alone:", "只有其中一個："])}
      </text>
      <text x={500} y={236} fontSize={10.5} className="fill-gray-600">
        {pick(["incomplete", "不完整"])}
      </text>
    </svg>
  );
}

// ------------------------------------------------------------------------------------------------ one stream each

/**
 * One proof, two languages, applied to the two claims of 20 Nov 2026: each is a ladder with one rail missing.
 * Alpöge's RH claim has the Lean rail only (certified by the Lean and Mathlib communities, 21 Nov 2026); Masullo's GRH proposal has the natural-language rail only (as of 22 Nov 2026).
 */
export function OneStreamEach() {
  const { pick } = useLang();
  const ladder = (o: {
    title: L;
    nl: L[];
    lean: L[];
    leanSolid: boolean;
    foot: L;
  }) => {
    const rail = (
      x: number,
      solid: boolean,
      label: L,
      lines: L[],
      tone: "amber" | "teal",
    ) => (
      <g>
        <rect
          x={x}
          y={44}
          width={124}
          height={108}
          rx={8}
          strokeWidth={1.5}
          strokeDasharray={solid ? undefined : "5 4"}
          className={
            solid
              ? tone === "amber"
                ? "fill-amber-50 stroke-amber-500"
                : "fill-teal-50 stroke-teal-500"
              : "fill-white stroke-gray-300"
          }
        />
        <text
          x={x + 62}
          y={63}
          textAnchor="middle"
          fontSize={11}
          className={
            solid
              ? "fill-gray-900 font-semibold"
              : "fill-gray-400 font-semibold"
          }
        >
          {pick(label)}
        </text>
        {lines.map((t, k) => (
          <text
            key={k}
            x={x + 62}
            y={92 + k * 18}
            textAnchor="middle"
            fontSize={11}
            className={solid ? "fill-gray-700" : "fill-gray-400"}
          >
            {pick(t)}
          </text>
        ))}
      </g>
    );
    return (
      <svg
        viewBox="0 0 300 186"
        className="w-full max-w-[320px]"
        role="img"
        aria-label={pick(o.title)}
      >
        <text
          x={150}
          y={20}
          textAnchor="middle"
          fontSize={12}
          className="fill-gray-900 font-semibold"
        >
          {pick(o.title)}
        </text>
        {rail(8, !o.leanSolid, ["natural language", "自然語言"], o.nl, "amber")}
        {rail(168, o.leanSolid, ["Lean", "Lean"], o.lean, "teal")}
        {[74, 98, 122, 146].map((y) => (
          <line
            key={y}
            x1={134}
            y1={y - 4}
            x2={166}
            y2={y - 4}
            strokeWidth={1.6}
            strokeDasharray="3 4"
            className="stroke-gray-300"
          />
        ))}
        <text
          x={150}
          y={176}
          textAnchor="middle"
          fontSize={11.5}
          className="fill-gray-700"
        >
          {pick(o.foot)}
        </text>
      </svg>
    );
  };
  return (
    <div
      className="flex w-full flex-wrap justify-center gap-x-6 gap-y-3"
      data-testid="one-stream-each"
    >
      {ladder({
        title: ["Alpöge with Claude: RH", "Alpöge 與 Claude：RH"],
        nl: [["not written yet", "尚未寫出"]],
        lean: [
          ["17,374,215 lines", "17,374,215 行"],
          ["certified by the", "已由 Lean 與"],
          ["Lean + Mathlib", "Mathlib 社群認證"],
          ["communities, 21 Nov", "（2026/11/21）"],
        ],
        leanSolid: true,
        foot: ["the Lean stream only", "只有 Lean 這一條"],
      })}
      {ladder({
        title: ["Masullo: GRH", "Masullo：GRH"],
        nl: [
          ["a proposed proof", "提出的證明"],
          ["problems reported", "已有人回報問題"],
          ["(found with AI)", "（借助 AI 找到）"],
        ],
        lean: [["none", "沒有"]],
        leanSolid: false,
        foot: ["the natural-language stream only", "只有自然語言這一條"],
      })}
    </div>
  );
}

/**
 * Masullo's §1.4.3 as a chain (as described in Baez's summary and the crowdsourced formalization): cutoff
 * approximations → a uniform bound on compact sets → Montel's theorem gives a convergent subsequence → the limit
 * identity the later chapters use. The bound is the link reported false as printed (a counterexample at the trivial
 * character of ℚ, real place), so the links after it lose their support until it is repaired. Status 23 Nov 2026.
 */
export function BrokenLink() {
  const { pick } = useLang();
  const steps: { t: L; s: L; bad?: boolean }[] = [
    { t: ["Approximations", "近似式"], s: ["with a cutoff", "帶截斷"] },
    {
      t: ["Uniform bound", "均勻有界"],
      s: ["on compact sets, §1.4.3", "緊集上，§1.4.3"],
      bad: true,
    },
    {
      t: ["Montel's theorem", "Montel 定理"],
      s: ["a convergent subsequence", "收斂的子序列"],
    },
    { t: ["The limit", "極限式"], s: ["used later on", "後面的章節要用"] },
  ];
  const W = 132;
  const G = 28;
  return (
    <svg
      viewBox="0 0 640 180"
      className="w-full max-w-[640px]"
      role="img"
      aria-label={pick(["The broken link in §1.4.3", "§1.4.3 斷掉的一環"])}
    >
      {steps.map((st, i) => {
        const x = 8 + i * (W + G);
        const after = i > 1;
        return (
          <g key={i}>
            <rect
              x={x}
              y={30}
              width={W}
              height={60}
              rx={10}
              strokeWidth={1.5}
              strokeDasharray={after ? "5 4" : undefined}
              className={
                st.bad
                  ? "fill-red-50 stroke-red-500"
                  : after
                    ? "fill-white stroke-gray-300"
                    : "fill-white stroke-gray-500"
              }
            />
            <text
              x={x + W / 2}
              y={56}
              textAnchor="middle"
              fontSize={13}
              className={
                st.bad
                  ? "fill-red-700 font-semibold"
                  : "fill-gray-900 font-semibold"
              }
            >
              {pick(st.t)}
            </text>
            <text
              x={x + W / 2}
              y={76}
              textAnchor="middle"
              fontSize={11}
              className="fill-gray-500"
            >
              {pick(st.s)}
            </text>
            {i < steps.length - 1 && (
              <g>
                <line
                  x1={x + W + 2}
                  y1={60}
                  x2={x + W + G - 4}
                  y2={60}
                  className={i >= 1 ? "stroke-gray-300" : "stroke-gray-500"}
                  strokeWidth={2}
                  strokeDasharray={i >= 1 ? "4 3" : undefined}
                />
                <path
                  d={`M${x + W + G - 6} 55 L${x + W + G} 60 L${x + W + G - 6} 65 Z`}
                  className={i >= 1 ? "fill-gray-300" : "fill-gray-500"}
                />
              </g>
            )}
          </g>
        );
      })}
      <text
        x={8 + W + G + W / 2}
        y={22}
        textAnchor="middle"
        fontSize={18}
        className="fill-red-500"
      >
        ✕
      </text>
      <text
        x={8 + W + G + W / 2}
        y={112}
        textAnchor="middle"
        fontSize={11}
        className="fill-red-700"
      >
        {pick(["false as printed:", "照原文寫的是錯的："])}
      </text>
      <text
        x={8 + W + G + W / 2}
        y={128}
        textAnchor="middle"
        fontSize={11}
        className="fill-red-700"
      >
        {pick(["trivial character of ℚ", "ℚ 的平凡特徵"])}
      </text>
      <text
        x={8 + 2 * (W + G) + W + G / 2}
        y={112}
        textAnchor="middle"
        fontSize={11}
        className="fill-gray-500"
      >
        {pick(["unsupported until repaired", "修好之前失去支撐"])}
      </text>
      <text
        x={320}
        y={166}
        textAnchor="middle"
        fontSize={11}
        className="fill-gray-600"
      >
        {pick([
          "A gap in the proof as written, not a proof that GRH is false.",
          "這是原文證明的缺口，不是證明 GRH 不成立。",
        ])}
      </text>
    </svg>
  );
}

/**
 * The same five theorems at three sizes, as squares whose areas are to scale (all lines, comments and blanks
 * included): Alpöge's published source (17,374,215 lines, the re-check repository's first commit) and the two editions
 * of lsernau/grh-lean (commit 72fead1, 25 Nov 2026: 477,124 and 112,827 lines, counted with wc). Below, each edition
 * split into `Lib` (background classed as known in the literature) and `New` (the set-up and the argument); the repo
 * calls the split "a working classification". Counted 27 Nov 2026.
 */
export function ShrinkingProof() {
  const { pick } = useLang();
  const sizes: { n: number; t: L; s: L; cls: string; text: string }[] = [
    {
      n: 17_374_215,
      t: ["Published, 20 Nov", "11 月 20 日公開"],
      s: ["17,374,215 lines · 175,187 files", "17,374,215 行 · 175,187 個檔案"],
      cls: "fill-gray-100 stroke-gray-400",
      text: "fill-gray-700",
    },
    {
      n: 477_124,
      t: ["Readable edition, 25 Nov", "可讀版，11 月 25 日"],
      s: ["477,124 lines · 803 files", "477,124 行 · 803 個檔案"],
      cls: "fill-sky-200 stroke-sky-600",
      text: "fill-sky-800",
    },
    {
      n: 112_827,
      t: ["Compact edition, 25 Nov", "精簡版，11 月 25 日"],
      s: ["112,827 lines · 794 files", "112,827 行 · 794 個檔案"],
      cls: "fill-teal-500 stroke-teal-700",
      text: "fill-teal-800",
    },
  ];
  const S = 220; // side of the largest square
  const side = (n: number) => S * Math.sqrt(n / sizes[0].n);
  const split: { t: L; lib: number; neu: number }[] = [
    { t: ["Readable", "可讀版"], lib: 285_088, neu: 191_998 },
    { t: ["Compact", "精簡版"], lib: 77_850, neu: 34_948 },
  ];
  const BAR = 300; // width of the readable edition's bar; the compact one is to the same scale
  const scale = BAR / (split[0].lib + split[0].neu);
  return (
    <svg
      viewBox="0 0 640 400"
      className="w-full max-w-[640px]"
      role="img"
      aria-label={pick([
        "The same five theorems in 17.4 million, 477,000 and 113,000 lines",
        "同樣五條定理：1740 萬行、47.7 萬行、11.3 萬行",
      ])}
    >
      {sizes.map((z, i) => {
        const a = side(z.n);
        return (
          <rect
            key={i}
            x={10}
            y={10 + S - a}
            width={a}
            height={a}
            strokeWidth={1.2}
            className={z.cls}
          />
        );
      })}
      {sizes.map((z, i) => {
        const y = 40 + i * 62;
        return (
          <g key={`l${i}`}>
            <text
              x={260}
              y={y}
              fontSize={13}
              className={`${z.text} font-semibold`}
            >
              {pick(z.t)}
            </text>
            <text x={260} y={y + 17} fontSize={11} className="fill-gray-500">
              {pick(z.s)}
            </text>
          </g>
        );
      })}
      <text x={260} y={222} fontSize={11} className="fill-gray-600">
        {pick([
          "Areas to scale: about 154 times smaller, same five statements.",
          "面積按比例：大約小了 154 倍，五條陳述完全相同。",
        ])}
      </text>
      {split.map((b, i) => {
        const y = 278 + i * 46;
        const wl = b.lib * scale;
        const wn = b.neu * scale;
        const pct = Math.round((100 * b.lib) / (b.lib + b.neu));
        return (
          <g key={`s${i}`}>
            <text
              x={10}
              y={y + 15}
              fontSize={12}
              className="fill-gray-900 font-semibold"
            >
              {pick(b.t)}
            </text>
            <rect
              x={110}
              y={y}
              width={wl}
              height={22}
              className="fill-sky-300"
            />
            <rect
              x={110 + wl}
              y={y}
              width={wn}
              height={22}
              className="fill-amber-400"
            />
            <text
              x={118 + wl + wn}
              y={y + 15}
              fontSize={11}
              className="fill-gray-600"
            >
              {pick([
                `${pct}% Lib · ${100 - pct}% New`,
                `${pct}% Lib · ${100 - pct}% New`,
              ])}
            </text>
          </g>
        );
      })}
      <rect x={110} y={256} width={12} height={12} className="fill-sky-300" />
      <text x={127} y={266} fontSize={11} className="fill-gray-700">
        {pick(["Lib: background classed as known", "Lib：歸為已知的背景結果"])}
      </text>
      <rect x={350} y={256} width={12} height={12} className="fill-amber-400" />
      <text x={367} y={266} fontSize={11} className="fill-gray-700">
        {pick(["New: the set-up and the argument", "New：設定與論證本身"])}
      </text>
      <text x={10} y={388} fontSize={11} className="fill-gray-500">
        {pick([
          "All lines, with comments and blanks; in lines of code, about 300,000 and 76,000.",
          "含註解與空行的總行數；只算程式碼約 30 萬與 7.6 萬行。",
        ])}
      </text>
    </svg>
  );
}

/**
 * Masullo's main line in the crowdsourced formalization, as its README stated it on 26–27 Nov 2026: Chapters 2–7 and
 * 9–13 stated (all but eight theorems proved) → Theorem 12.5.1.1 (the cancellation of the zeros outside the strip,
 * p. 520), the one statement without proof → the seven target theorems. Lean proves that this cancellation, for every
 * width, is equivalent to the main claim (RiemannMasullo.hasSum_exteriorZeros_iff_isEmpty), so the open step is as
 * strong as what it is meant to prove.
 */
export function OneOpenStatement() {
  const { pick } = useLang();
  const boxes: { x: number; w: number; t: L; s: L; open?: boolean }[] = [
    {
      x: 8,
      w: 170,
      t: ["Chapters 2–12", "第 2–12 章"],
      s: ["~13,200 theorems stated", "約 13,200 條定理已陳述"],
    },
    {
      x: 234,
      w: 172,
      t: ["Theorem 12.5.1.1", "定理 12.5.1.1"],
      s: ["zeros outside the strip cancel", "帶外的零點互相抵消"],
      open: true,
    },
    {
      x: 462,
      w: 170,
      t: ["7 target theorems", "7 條目標定理"],
      s: ["Hecke GRH … RH", "Hecke GRH … RH"],
    },
  ];
  return (
    <svg
      viewBox="0 0 640 210"
      className="w-full max-w-[640px]"
      role="img"
      aria-label={pick([
        "All seven targets rest on one open statement, proved equivalent to the main claim",
        "七條目標都靠一條未證的陳述，而它被證明與主要主張等價",
      ])}
    >
      {boxes.map((b, i) => (
        <g key={i}>
          <rect
            x={b.x}
            y={30}
            width={b.w}
            height={62}
            rx={10}
            strokeWidth={1.5}
            strokeDasharray={b.open ? "5 4" : undefined}
            className={
              b.open
                ? "fill-red-50 stroke-red-500"
                : "fill-white stroke-gray-500"
            }
          />
          <text
            x={b.x + b.w / 2}
            y={57}
            textAnchor="middle"
            fontSize={13}
            className={
              b.open
                ? "fill-red-700 font-semibold"
                : "fill-gray-900 font-semibold"
            }
          >
            {pick(b.t)}
          </text>
          <text
            x={b.x + b.w / 2}
            y={77}
            textAnchor="middle"
            fontSize={11}
            className="fill-gray-500"
          >
            {pick(b.s)}
          </text>
        </g>
      ))}
      {[178, 406].map((x, i) => (
        <g key={`a${i}`}>
          <line
            x1={x + 4}
            y1={61}
            x2={x + 50}
            y2={61}
            className="stroke-gray-500"
            strokeWidth={2}
          />
          <path
            d={`M${x + 48} 56 L${x + 55} 61 L${x + 48} 66 Z`}
            className="fill-gray-500"
          />
        </g>
      ))}
      <text
        x={320}
        y={20}
        textAnchor="middle"
        fontSize={11}
        className="fill-red-700"
      >
        {pick(["no proof (p. 520)", "沒有證明（第 520 頁）"])}
      </text>
      {/* the equivalence: from the open box round to the targets' main claim */}
      <path
        d="M320 92 C 320 140, 547 140, 547 92"
        fill="none"
        className="stroke-red-500"
        strokeWidth={1.5}
      />
      <path
        d="M315 99 L320 92 L325 99"
        fill="none"
        className="stroke-red-500"
        strokeWidth={1.5}
      />
      <path
        d="M542 99 L547 92 L552 99"
        fill="none"
        className="stroke-red-500"
        strokeWidth={1.5}
      />
      <text
        x={433}
        y={150}
        textAnchor="middle"
        fontSize={11}
        className="fill-red-700 font-semibold"
      >
        {pick([
          "⇔ proved in Lean: equivalent to the main claim",
          "⇔ 已在 Lean 中證明：與主要主張等價",
        ])}
      </text>
      <text
        x={320}
        y={190}
        textAnchor="middle"
        fontSize={11}
        className="fill-gray-600"
      >
        {pick([
          "The missing step is as strong as what it should prove. As of 27 November 2026.",
          "缺的這一步，和它要證明的結論一樣強。截至 2026 年 11 月 27 日。",
        ])}
      </text>
    </svg>
  );
}

/**
 * The refactor of 25 Nov 2026 as a software architecture diagram, before (Alpöge's published source) and after
 * (lsernau/grh-lean, compact edition): the interface (Statements.lean) is the same on both sides; the implementation
 * shrinks from 17,374,215 lines to 112,827 (all lines), split into a library (Lib, 77,850) and application code (New,
 * 34,948); Challenge.lean is the spec the comparator checks against; Lean's kernel is the test suite under both; CI
 * (Sutherland, Rubinstein) is green and the code review is pending. Hover or tap a part for its software meaning.
 */
type Part =
  "iface" | "before" | "new" | "lib" | "spec" | "kernel" | "ci" | "review";
const PARTS: Record<Part, { t: L; d: L }> = {
  iface: {
    t: ["Interface (API)", "介面（API）"],
    d: [
      "Statements.lean: the five theorem statements, in Mathlib's terms. Word for word the same before and after, so anything that uses the theorems sees no difference.",
      "Statements.lean：五條定理陳述，用 Mathlib 的術語寫成。重構前後一字不差，所以任何使用這些定理的地方都看不出差別。",
    ],
  },
  before: {
    t: ["Implementation, before", "重構前的實作"],
    d: [
      "The proofs as published on 20 November: 17,374,215 lines in 175,187 files, about 7.5 times the size of all of Mathlib.",
      "11 月 20 日公開的證明：175,187 個檔案、17,374,215 行，大約是整個 Mathlib 的 7.5 倍。",
    ],
  },
  new: {
    t: ["Application code: New", "應用程式碼：New"],
    d: [
      "The set-up and the argument: 34,948 lines in 219 files (compact edition). This is where the mathematics specific to this proof lives; the repository says its folder names make no claim of novelty.",
      "設定與論證本身：219 個檔案、34,948 行（精簡版）。這份證明特有的數學都在這裡；儲存庫說資料夾的名字並不宣稱新穎。",
    ],
  },
  lib: {
    t: ["Library: Lib", "函式庫：Lib"],
    d: [
      "Background classed as known in the literature but missing from Mathlib: 77,850 lines in 573 files. It imports nothing from New, so the dependency points one way, as a library's should.",
      "被歸為文獻中已知、但 Mathlib 還沒有的背景結果：573 個檔案、77,850 行。它不匯入 New 的任何東西，所以相依關係只有一個方向，就像函式庫該有的樣子。",
    ],
  },
  spec: {
    t: ["Spec: Challenge.lean", "規格：Challenge.lean"],
    d: [
      "The five theorems again, with `sorry` in place of proofs, like a header file. The tool Comparator checks that the implementation proves exactly this spec.",
      "再寫一次五條定理，用 `sorry` 代替證明，就像標頭檔。Comparator 這個工具檢查實作證明的正是這份規格。",
    ],
  },
  kernel: {
    t: ["Test suite: Lean's kernel", "測試：Lean 的核心"],
    d: [
      "Software tests only sample behaviour; the kernel checks every step. In Lean any proof of a statement is as good as any other, so a refactor that still type-checks against the same statements, on the same three axioms, is correct by construction.",
      "軟體測試只能抽樣檢查行為；核心檢查每一步。在 Lean 裡，一個陳述的任何證明都和其他證明一樣好，所以只要重構後仍對同樣的陳述通過型別檢查、只用同樣三條公理，它就保證正確。",
    ],
  },
  ci: {
    t: ["CI: green", "CI：全綠"],
    d: [
      "Independent runs, 25–26 November. Sutherland (MIT): both editions build in a sandbox and replay through the kernel; the paranoid comparator passes. Rubinstein (Waterloo): six kernels accept the compact edition.",
      "11 月 25–26 日的獨立執行。Sutherland（MIT）：兩個版本都在沙盒中建置並通過核心重播；paranoid 模式的 comparator 通過。Rubinstein（滑鐵盧）：六個核心接受精簡版。",
    ],
  },
  review: {
    t: ["Code review: pending", "程式碼審查：未開始"],
    d: [
      'Green CI does not mean anyone understands the code. The README: "No mathematician has read it through, and no paper comes with it."',
      "CI 全綠不代表有人看懂程式碼。README 說：「還沒有數學家把它從頭讀完，也沒有附帶論文。」",
    ],
  },
};

export function RefactorArchitecture() {
  const { pick } = useLang();
  const [on, setOn] = useState<Part | null>(null);
  const hit = (k: Part) => ({
    onMouseEnter: () => setOn(k),
    onMouseLeave: () => setOn((c) => (c === k ? null : c)),
    onClick: () => setOn((c) => (c === k ? null : k)),
    onFocus: () => setOn(k),
    onBlur: () => setOn((c) => (c === k ? null : c)),
    tabIndex: 0,
    role: "button",
    "aria-label": pick(PARTS[k].t),
    style: { cursor: "pointer", outline: "none" },
  });
  const ring = (k: Part) => (on === k ? 3 : 1.5);
  const box = (
    k: Part,
    x: number,
    y: number,
    w: number,
    h: number,
    fill: string,
    stroke: string,
    lines: L[],
    dashed?: boolean,
  ) => (
    <g {...hit(k)}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        strokeWidth={ring(k)}
        strokeDasharray={dashed ? "5 4" : undefined}
        className={`${fill} ${stroke}`}
      />
      {lines.map((t, i) => (
        <text
          key={i}
          x={x + w / 2}
          y={y + h / 2 + (i - (lines.length - 1) / 2) * 15 + 4}
          textAnchor="middle"
          fontSize={i === 0 ? 12.5 : 11}
          className={i === 0 ? "fill-gray-900 font-semibold" : "fill-gray-600"}
          style={{ pointerEvents: "none" }}
        >
          {pick(t)}
        </text>
      ))}
    </g>
  );
  const BX = 20;
  const AX = 380;
  const W = 240;
  const help = on ? PARTS[on] : null;
  return (
    <div className="space-y-2">
      <svg
        viewBox="0 0 640 470"
        className="w-full max-w-[640px]"
        role="img"
        aria-label={pick([
          "The refactor as a software architecture diagram",
          "把重構畫成軟體架構圖",
        ])}
      >
        <text
          x={BX + W / 2}
          y={18}
          textAnchor="middle"
          fontSize={12}
          className="fill-gray-500 font-semibold"
        >
          {pick(["BEFORE · 20 Nov", "重構前 · 11/20"])}
        </text>
        <text
          x={AX + W / 2}
          y={18}
          textAnchor="middle"
          fontSize={12}
          className="fill-gray-500 font-semibold"
        >
          {pick(["AFTER · 25 Nov (compact)", "重構後 · 11/25（精簡版）"])}
        </text>
        {/* interface, the same on both sides */}
        {box("iface", BX, 30, W, 46, "fill-amber-50", "stroke-amber-500", [
          ["Statements.lean", "Statements.lean"],
          ["interface: 5 statements", "介面：5 條陳述"],
        ])}
        {box("iface", AX, 30, W, 46, "fill-amber-50", "stroke-amber-500", [
          ["Statements.lean", "Statements.lean"],
          ["interface: 5 statements", "介面：5 條陳述"],
        ])}
        <line
          x1={BX + W}
          y1={48}
          x2={AX}
          y2={48}
          className="stroke-amber-500"
          strokeWidth={1.5}
        />
        <line
          x1={BX + W}
          y1={58}
          x2={AX}
          y2={58}
          className="stroke-amber-500"
          strokeWidth={1.5}
        />
        <text
          x={320}
          y={42}
          textAnchor="middle"
          fontSize={11}
          className="fill-amber-700 font-semibold"
        >
          {pick(["unchanged", "不變"])}
        </text>
        {/* the spec, next to the interface on the right */}
        {box(
          "spec",
          AX + 40,
          92,
          W - 80,
          36,
          "fill-white",
          "stroke-gray-400",
          [["Challenge.lean · spec", "Challenge.lean · 規格"]],
          true,
        )}
        {/* implementation before */}
        {box("before", BX, 92, W, 236, "fill-gray-100", "stroke-gray-400", [
          ["Implementation", "實作"],
          ["17,374,215 lines", "17,374,215 行"],
          ["175,187 files", "175,187 個檔案"],
        ])}
        {/* implementation after: application above library */}
        {box("new", AX, 144, W, 56, "fill-amber-100", "stroke-amber-500", [
          ["New · application", "New · 應用程式"],
          ["34,948 lines · 219 files", "34,948 行 · 219 個檔案"],
        ])}
        {box("lib", AX, 222, W, 106, "fill-sky-100", "stroke-sky-500", [
          ["Lib · library", "Lib · 函式庫"],
          ["77,850 lines · 573 files", "77,850 行 · 573 個檔案"],
          ["imports nothing from New", "不匯入 New"],
        ])}
        <line
          x1={AX + W / 2}
          y1={200}
          x2={AX + W / 2}
          y2={216}
          className="stroke-gray-500"
          strokeWidth={1.5}
        />
        <path
          d={`M${AX + W / 2 - 5} 214 L${AX + W / 2} 221 L${AX + W / 2 + 5} 214`}
          fill="none"
          className="stroke-gray-500"
          strokeWidth={1.5}
        />
        <text
          x={AX + W / 2 + 8}
          y={213}
          fontSize={10}
          className="fill-gray-500"
        >
          {pick(["imports", "匯入"])}
        </text>
        {/* the refactor arrow */}
        <line
          x1={BX + W + 6}
          y1={210}
          x2={AX - 10}
          y2={210}
          className="stroke-teal-600"
          strokeWidth={2.5}
        />
        <path
          d={`M${AX - 16} 203 L${AX - 6} 210 L${AX - 16} 217 Z`}
          className="fill-teal-600"
        />
        <text
          x={320}
          y={200}
          textAnchor="middle"
          fontSize={12}
          className="fill-teal-700 font-semibold"
        >
          {pick(["refactor", "重構"])}
        </text>
        <text
          x={320}
          y={230}
          textAnchor="middle"
          fontSize={11}
          className="fill-teal-700"
        >
          {pick(["≈154× fewer lines", "行數少約 154 倍"])}
        </text>
        {/* the kernel underneath both */}
        <g {...hit("kernel")}>
          <rect
            x={BX}
            y={346}
            width={AX + W - BX}
            height={40}
            rx={8}
            strokeWidth={ring("kernel")}
            className="fill-slate-800 stroke-slate-900"
          />
          <text
            x={320}
            y={371}
            textAnchor="middle"
            fontSize={12.5}
            className="fill-white font-semibold"
            style={{ pointerEvents: "none" }}
          >
            {pick([
              "Lean's kernel = the test suite: it checks every step, on both sides",
              "Lean 的核心 = 測試：兩邊的每一步都檢查",
            ])}
          </text>
        </g>
        {/* CI and review, under the after side */}
        <g {...hit("ci")}>
          <rect
            x={BX}
            y={400}
            width={290}
            height={40}
            rx={8}
            strokeWidth={ring("ci")}
            className="fill-emerald-50 stroke-emerald-500"
          />
          <text
            x={BX + 145}
            y={425}
            textAnchor="middle"
            fontSize={12}
            className="fill-emerald-800 font-semibold"
            style={{ pointerEvents: "none" }}
          >
            {pick([
              "✓ CI: Sutherland · Rubinstein",
              "✓ CI：Sutherland · Rubinstein",
            ])}
          </text>
        </g>
        <g {...hit("review")}>
          <rect
            x={330}
            y={400}
            width={290}
            height={40}
            rx={8}
            strokeWidth={ring("review")}
            strokeDasharray="5 4"
            className="fill-white stroke-gray-400"
          />
          <text
            x={475}
            y={425}
            textAnchor="middle"
            fontSize={12}
            className="fill-gray-700 font-semibold"
            style={{ pointerEvents: "none" }}
          >
            {pick([
              "○ code review: no mathematician yet",
              "○ 程式碼審查：還沒有數學家",
            ])}
          </text>
        </g>
        <text
          x={320}
          y={462}
          textAnchor="middle"
          fontSize={10.5}
          className="fill-gray-500"
        >
          {pick([
            "Hover or tap a part for what it means in software.",
            "滑過或點一下各部分，看它在軟體裡是什麼意思。",
          ])}
        </text>
      </svg>
      <div
        className="min-h-[4.5rem] rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700"
        aria-live="polite"
      >
        {help ? (
          <>
            <span className="font-semibold text-gray-900">{pick(help.t)}.</span>{" "}
            <RichText text={pick(help.d)} />
          </>
        ) : (
          <span className="text-gray-500">
            {pick([
              "Same statements on top, a much smaller implementation underneath, and the same kernel checking both.",
              "上面是同樣的陳述，下面是小得多的實作，而同一個核心檢查兩邊。",
            ])}
          </span>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ 1b. primes as frequencies

/**
 * Section 1: "the primes are the frequencies of ζ". Along the vertical line Re s = σ = 3/2,
 * −ζ′/ζ(σ + it) = Σ Λ(n) n^{−σ} e^{−it·ln n}: each integer n spins at its own speed ln n. Averaging
 * e^{iut}·(−ζ′/ζ)(σ + it) over 0 ≤ t ≤ T keeps only the terms whose speed is u, so the average, scanned over u, shows a
 * line at ln n exactly when Λ(n) ≠ 0, that is, when n is a prime power. Computed live from the absolutely convergent
 * series (n ≤ 4000); the longer the average (T), the sharper the lines. The idea follows Meditation Math's explainer
 * (29 Nov 2026); the picture is this site's.
 */
const SPEC_SIGMA = 1.5;
const SPEC_N = 4000;
const SPEC_TERMS: { ln: number; a: number }[] = (() => {
  const lp = new Float64Array(SPEC_N + 1); // Λ(n): ln p if n = p^k, else 0
  const sieve = new Uint8Array(SPEC_N + 1);
  for (let p = 2; p <= SPEC_N; p++) {
    if (sieve[p]) continue;
    for (let m = p * p; m <= SPEC_N; m += p) sieve[m] = 1;
    for (let q = p; q <= SPEC_N; q *= p) lp[q] = Math.log(p);
  }
  const out: { ln: number; a: number }[] = [];
  for (let n = 2; n <= SPEC_N; n++)
    if (lp[n] > 0)
      out.push({ ln: Math.log(n), a: lp[n] * Math.pow(n, -SPEC_SIGMA) });
  return out;
})();
const SPEC_TS = [10, 30, 100, 300] as const;

export function PrimeSpectrum() {
  const { pick } = useLang();
  const [T, setT] = useState<number>(100);
  const U0 = 0.45;
  const U1 = 2.98; // just past ln 19 ≈ 2.944
  const W = 700;
  const H = 250;
  const X = (u: number) => 30 + ((u - U0) / (U1 - U0)) * (W - 50);
  const Y = (v: number) => 190 - (v / 0.27) * 165;
  const steps = 900;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = U0 + ((U1 - U0) * i) / steps;
    let re = 0;
    let im = 0;
    for (const { ln, a } of SPEC_TERMS) {
      const x = T * (u - ln);
      if (Math.abs(x) < 1e-9) {
        re += a;
        continue;
      }
      re += (a * Math.sin(x)) / x;
      im += (a * (1 - Math.cos(x))) / x;
    }
    const v = Math.min(Math.hypot(re, im), 0.27);
    d += `${i ? "L" : "M"}${X(u).toFixed(1)} ${Y(v).toFixed(1)}`;
  }
  const primePowers = [2, 3, 4, 5, 7, 8, 9, 11, 13, 16, 17, 19];
  const composites = [6, 10, 12, 14, 15, 18];
  return (
    <div className="w-full space-y-2" data-testid="prime-spectrum">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-gray-600">
          {pick([
            "Average along the line up to height T =",
            "沿著直線平均到高度 T =",
          ])}
        </span>
        {SPEC_TS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setT(t)}
            aria-pressed={T === t}
            className={`rounded-full px-2.5 py-0.5 ${T === t ? "bg-(--lk-accent) text-white" : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-100"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-[700px]"
        role="img"
        aria-label={pick([
          "Averaging along a vertical line of the complex plane: sharp lines appear at ln n exactly for the prime powers n = 2, 3, 4, 5, 7, 8, 9, 11, 13, 16, 17, 19, and none at 6, 10, 12, …",
          "沿著複平面的一條直線取平均：只有在質數冪 n = 2、3、4、5、7、8、9、11、13、16、17、19 的 ln n 處出現尖銳的譜線，6、10、12…… 處沒有",
        ])}
      >
        <line
          x1={30}
          y1={Y(0)}
          x2={W - 16}
          y2={Y(0)}
          strokeWidth={1.2}
          className="stroke-gray-400"
        />
        <text
          x={W - 16}
          y={Y(0) + 30}
          fontSize={10}
          textAnchor="end"
          className="fill-gray-500"
        >
          {pick([
            "spin speed u (a line here means n = eᵘ)",
            "旋轉速度 u（這裡有線代表 n = eᵘ）",
          ])}
        </text>
        {composites.map((n) => (
          <g key={n}>
            <line
              x1={X(Math.log(n))}
              y1={Y(0)}
              x2={X(Math.log(n))}
              y2={Y(0) + 4}
              className="stroke-gray-300"
            />
            <text
              x={X(Math.log(n))}
              y={Y(0) + 15}
              fontSize={9}
              textAnchor="middle"
              className="fill-gray-400"
            >
              {n}
            </text>
          </g>
        ))}
        {primePowers.map((n) => (
          <g key={n}>
            <line
              x1={X(Math.log(n))}
              y1={Y(0)}
              x2={X(Math.log(n))}
              y2={Y(0) + 5}
              className="stroke-rose-500"
            />
            <text
              x={X(Math.log(n))}
              y={Y(0) + 15}
              fontSize={10}
              textAnchor="middle"
              className="fill-rose-700 font-semibold"
            >
              {n}
            </text>
          </g>
        ))}
        <path
          d={d}
          strokeWidth={1.5}
          className="fill-none stroke-(--lk-accent)"
        />
        <text x={36} y={20} fontSize={11} className="fill-gray-700">
          {pick([
            "how much of the signal spins at speed u",
            "訊號裡有多少以速度 u 旋轉",
          ])}
        </text>
        <text x={36} y={235} fontSize={10} className="fill-gray-500">
          {pick([
            "red: prime powers (2, 3, 2², 5, 7, 2³, 3², …)   grey: mixed composites (6 = 2·3, 10 = 2·5, …)",
            "紅：質數冪（2、3、2²、5、7、2³、3²…）  灰：混合了不同質因數的合數（6 = 2·3、10 = 2·5…）",
          ])}
        </text>
      </svg>
    </div>
  );
}

/**
 * Section 1, second tab: the rotation, step by step, before the spectrum. Each prime power n is an arrow of length
 * Λ(n)·n^{−3/2} turning at speed ln n as t grows (composites like 6 have no arrow: Λ(6) = 0). Added tip to tail they
 * make one point, −ζ′/ζ(3/2 + it), that wanders. Counter-rotate everything at speed u: the arrow whose speed is u stands
 * still and the average of the wandering point over 0…t settles on it; at u = ln 6 nothing stands still and the average
 * settles on 0. The last step is the scan over all u (PrimeSpectrum). The sum and the average use every n ≤ 4000 (the
 * average in closed form); the chain draws every arrow, and the trail is the precomputed path, so both are continuous.
 */
const SPIN_STEPS: { title: L; u: number | null; text: L }[] = [
  {
    title: ["1 · One arrow per integer", "1 · 每個整數一支箭頭"],
    u: 0,
    text: [
      "Each prime power $n$ gets an arrow of length $\\Lambda(n)\\, n^{-3/2}$, and as $t$ grows it turns at its own speed $\\ln n$: 2 slowest, 9 fastest. A mixed composite such as 6 has $\\Lambda(6) = 0$: no arrow at all.",
      "每個質數冪 $n$ 都有一支長度為 $\\Lambda(n)\\, n^{-3/2}$ 的箭頭，隨著 $t$ 變大，以自己的速度 $\\ln n$ 旋轉：2 最慢，9 最快。像 6 這樣混合了不同質因數的合數，$\\Lambda(6) = 0$：根本沒有箭頭。",
    ],
  },
  {
    title: ["2 · Add them up", "2 · 把它們加起來"],
    u: 0,
    text: [
      "Put all the arrows tip to tail: the big ones first, then a tiny tail from the rest. The end of the chain is one complex number, $-\\zeta'/\\zeta(3/2 + it)$, and as $t$ grows it wanders. Nothing in this tangle shows a prime yet.",
      "把所有箭頭頭尾相接：先是幾支大的，接著是其餘箭頭組成的一小段尾巴。鏈的終點是一個複數 $-\\zeta'/\\zeta(3/2 + it)$，隨著 $t$ 變大到處遊走。在這團纏繞裡，還看不出任何質數。",
    ],
  },
  {
    title: ["3 · Counter-rotate at ln 3", "3 · 以 ln 3 反向旋轉"],
    u: Math.log(3),
    text: [
      "Now turn the whole picture backwards at speed $u = \\ln 3$. Arrow 3 stands still; every other arrow still turns, at speed $\\ln n - \\ln 3$. Average the wandering point over time (the red dot): the turning arrows cancel, and the average settles on arrow 3 alone, $\\ln 3 / 3^{3/2} \\approx 0.211$.",
      "現在把整張圖以速度 $u = \\ln 3$ 反向旋轉。箭頭 3 靜止不動；其他箭頭都還在轉，速度是 $\\ln n - \\ln 3$。把遊走的點對時間取平均（紅點）：還在轉的箭頭互相抵消，平均值停在箭頭 3 本身，$\\ln 3 / 3^{3/2} \\approx 0.211$。",
    ],
  },
  {
    title: ["4 · Try ln 6", "4 · 試試 ln 6"],
    u: Math.log(6),
    text: [
      "Counter-rotate at $u = \\ln 6$ instead. There is no arrow 6, so nothing stands still: every arrow keeps turning, and the average settles on 0. The average at speed $\\ln n$ is non-zero exactly when $n$ is a prime power.",
      "改成以 $u = \\ln 6$ 反向旋轉。沒有箭頭 6，所以沒有任何東西靜止：每支箭頭都繼續轉，平均值停在 0。在速度 $\\ln n$ 的平均值不為零，正好就是 $n$ 為質數冪的時候。",
    ],
  },
  {
    title: ["5 · Scan every speed", "5 · 掃過每一個速度"],
    u: null,
    text: [
      "Do step 3 for every speed $u$ at once and plot the size of the average: a line stands at $\\ln n$ for each prime power, and nothing at 6, 10 or 12. Average longer and the lines sharpen.",
      "對每一個速度 $u$ 都做第 3 步，把平均值的大小畫出來：每個質數冪都在 $\\ln n$ 立起一根線，6、10、12 那裡什麼都沒有。平均得越久，線越尖。",
    ],
  },
];
const SPIN_SHOWN = [2, 3, 4, 5, 6, 7, 8, 9];
const SPIN_LAMBDA: Record<number, number> = {
  2: Math.log(2),
  3: Math.log(3),
  4: Math.log(2),
  5: Math.log(5),
  6: 0,
  7: Math.log(7),
  8: Math.log(2),
  9: Math.log(3),
};
const SPIN_RATE = 3; // units of t per second
const SPIN_TMAX = 60;
const SPIN_DT = 0.02; // the path's time step
const SPIN_TRAIL = 15; // how much of the past path is drawn, in units of t

/** How many links of the chain get arrowheads: the prime powers up to 9 (2, 3, 4, 5, 7, 8, 9), the first in SPEC_TERMS. */
const SPIN_HEADS = 7;

/**
 * A vector drawn as a line with a filled triangular head at (x2, y2). The line stops at the head's base, and the head
 * shrinks for a short vector so it never overshoots the tail.
 */
function Vec({
  x1,
  y1,
  x2,
  y2,
  w,
  head,
  stroke,
  fill,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  w: number;
  head: number;
  stroke: string;
  fill: string;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 0.5) return null;
  const h = Math.min(head, len * 0.6);
  const ux = dx / len;
  const uy = dy / len;
  const bx = x2 - ux * h;
  const by = y2 - uy * h;
  const hw = h * 0.5;
  return (
    <>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        strokeWidth={w}
        strokeLinecap="round"
        className={stroke}
      />
      <polygon
        points={`${x2},${y2} ${bx - uy * hw},${by + ux * hw} ${bx + uy * hw},${by - ux * hw}`}
        className={fill}
      />
    </>
  );
}

export function SpinningPrimes() {
  const { pick } = useLang();
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  const [t, setT] = useState(reduce ? SPIN_TMAX : 0);
  const [run, setRun] = useState(0);
  const step = SPIN_STEPS[k];
  // the wandering point's whole path for this speed, sampled finely once, so the trail is one continuous curve
  const path = useMemo(() => {
    if (step.u === null) return [] as [number, number][];
    const uu = step.u;
    const out: [number, number][] = [];
    for (let i = 0; i * SPIN_DT <= SPIN_TMAX; i++) {
      const tt = i * SPIN_DT;
      let x = 0;
      let y = 0;
      for (const { ln, a } of SPEC_TERMS) {
        const ph = (uu - ln) * tt;
        x += a * Math.cos(ph);
        y += a * Math.sin(ph);
      }
      out.push([x, y]);
    }
    return out;
  }, [step.u]);
  useEffect(() => {
    if (reduce || step.u === null) {
      setT(SPIN_TMAX);
      return;
    }
    setT(0);
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const tt = Math.min(((now - start) / 1000) * SPIN_RATE, SPIN_TMAX);
      setT(tt);
      if (tt < SPIN_TMAX) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [k, run, reduce, step.u]);

  const u = step.u ?? 0;
  // the full sum Σ a_n e^{i(u − ln n)t}, and its time average over [0, t] in closed form
  let sx = 0;
  let sy = 0;
  let ax = 0;
  let ay = 0;
  for (const { ln, a } of SPEC_TERMS) {
    const ph = (u - ln) * t;
    sx += a * Math.cos(ph);
    sy += a * Math.sin(ph);
    if (Math.abs(ph) < 1e-9) ax += a;
    else {
      ax += (a * Math.sin(ph)) / ph;
      ay += (a * (1 - Math.cos(ph))) / ph;
    }
  }
  // the last SPIN_TRAIL units of time of the path, ending exactly at the current point
  const iNow = Math.floor(t / SPIN_DT);
  const trail = path.slice(Math.max(0, iNow - SPIN_TRAIL / SPIN_DT), iNow + 1);
  trail.push([sx, sy]);

  const showSum = k >= 1;
  const showAvg = k >= 2;
  const target = k === 2 ? Math.log(3) / Math.pow(3, 1.5) : 0;
  const CX = 470;
  const CY = 150;
  const S = 105;
  const P = (x: number, y: number): [number, number] => [
    CX + x * S,
    CY - y * S,
  ];
  // the chain: every arrow tip to tail, in order of n, so it ends exactly at the sum (the far arrows are a tiny tail)
  const chain: [number, number][] = [[0, 0]];
  let cx = 0;
  let cy = 0;
  for (const { ln, a } of SPEC_TERMS) {
    const ph = (u - ln) * t;
    cx += a * Math.cos(ph);
    cy += a * Math.sin(ph);
    chain.push([cx, cy]);
  }
  const A2 = Math.log(2) * Math.pow(2, -1.5);
  const sign = (v: number) => (v >= 0 ? "+" : "−");
  const btn =
    "rounded-md border border-gray-300 bg-white px-3 py-1 text-xs text-gray-700 hover:bg-gray-100 disabled:opacity-40";
  return (
    <div className="w-full space-y-3" data-testid="spinning-primes">
      <div className="flex flex-wrap gap-1">
        {SPIN_STEPS.map((st, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setK(i)}
            aria-pressed={i === k}
            className={`rounded-full px-3 py-1 text-xs ${i === k ? "bg-(--lk-accent) text-white" : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-100"}`}
          >
            {pick(st.title)}
          </button>
        ))}
      </div>
      {step.u === null ? (
        <PrimeSpectrum />
      ) : (
        <svg
          viewBox="0 0 700 300"
          className="w-full max-w-[700px]"
          role="img"
          aria-label={pick(step.title)}
        >
          {SPIN_SHOWN.map((n, i) => {
            const x = 44 + (i % 4) * 76;
            const y = 62 + Math.floor(i / 4) * 128;
            const lam = SPIN_LAMBDA[n];
            const len = ((lam * Math.pow(n, -1.5)) / A2) * 28;
            const ph = (u - Math.log(n)) * t;
            const still = lam > 0 && Math.abs(u - Math.log(n)) < 1e-9;
            const ex = x + len * Math.cos(ph);
            const ey = y - len * Math.sin(ph);
            return (
              <g key={n}>
                <circle
                  cx={x}
                  cy={y}
                  r={31}
                  strokeWidth={still ? 2.5 : 1}
                  className={`fill-white ${still ? "stroke-rose-500" : "stroke-gray-300"}`}
                />
                {lam > 0 ? (
                  <>
                    <Vec
                      x1={x}
                      y1={y}
                      x2={ex}
                      y2={ey}
                      w={2.2}
                      head={7}
                      stroke={
                        still ? "stroke-rose-600" : "stroke-(--lk-accent)"
                      }
                      fill={still ? "fill-rose-600" : "fill-(--lk-accent)"}
                    />
                  </>
                ) : (
                  <text
                    x={x}
                    y={y + 4}
                    fontSize={10}
                    textAnchor="middle"
                    className="fill-gray-400"
                  >
                    Λ(6) = 0
                  </text>
                )}
                <text
                  x={x}
                  y={y + 46}
                  fontSize={11}
                  textAnchor="middle"
                  className={`font-semibold ${lam > 0 ? "fill-gray-800" : "fill-gray-400"}`}
                >
                  n = {n}
                </text>
                <text
                  x={x}
                  y={y + 59}
                  fontSize={9.5}
                  textAnchor="middle"
                  className="fill-gray-500"
                >
                  {lam > 0
                    ? `${pick(["speed", "速度"])} ${(Math.log(n) - u).toFixed(2)}`
                    : pick(["no arrow", "沒有箭頭"])}
                </text>
              </g>
            );
          })}
          <line
            x1={CX - 135}
            y1={CY}
            x2={CX + 215}
            y2={CY}
            className="stroke-gray-300"
          />
          <line
            x1={CX}
            y1={CY - 112}
            x2={CX}
            y2={CY + 125}
            className="stroke-gray-300"
          />
          <text
            x={CX + 212}
            y={CY - 5}
            fontSize={10}
            textAnchor="end"
            className="fill-gray-400"
          >
            Re
          </text>
          <text x={CX + 5} y={CY - 100} fontSize={10} className="fill-gray-400">
            Im
          </text>
          {showSum && (
            <>
              {trail.length > 1 && (
                <polyline
                  points={trail.map(([x, y]) => P(x, y).join(",")).join(" ")}
                  strokeWidth={1}
                  className="fill-none stroke-gray-300"
                />
              )}
              {/* the big arrows (n ≤ 9) with heads, then the tiny tail as one plain line */}
              {chain.slice(0, SPIN_HEADS).map(([x0, y0], j) => {
                const [x1, y1] = P(x0, y0);
                const [x2, y2] = P(chain[j + 1][0], chain[j + 1][1]);
                return (
                  <Vec
                    key={j}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    w={1.6}
                    head={7}
                    stroke="stroke-(--lk-accent)"
                    fill="fill-(--lk-accent)"
                  />
                );
              })}
              <polyline
                points={chain
                  .slice(SPIN_HEADS)
                  .map(([x, y]) => P(x, y).join(","))
                  .join(" ")}
                strokeWidth={1.2}
                className="fill-none stroke-(--lk-accent)"
              />
              <circle
                cx={P(sx, sy)[0]}
                cy={P(sx, sy)[1]}
                r={4}
                className="fill-(--lk-accent)"
              />
            </>
          )}
          {showAvg && (
            <>
              <path
                d={`M${P(target, 0)[0] - 5} ${CY - 5} l10 10 m0 -10 l-10 10`}
                strokeWidth={1.6}
                className="stroke-gray-700"
              />
              <circle
                cx={P(ax, ay)[0]}
                cy={P(ax, ay)[1]}
                r={5.5}
                className="fill-rose-500"
              />
            </>
          )}
          <text x={CX - 130} y={20} fontSize={11} className="fill-gray-700">
            {showAvg
              ? pick([
                  `t = ${t.toFixed(1)}   red: the average so far   ×: ${k === 2 ? "arrow 3 alone" : "zero"}`,
                  `t = ${t.toFixed(1)}   紅：目前為止的平均   ×：${k === 2 ? "只有箭頭 3" : "零"}`,
                ])
              : showSum
                ? pick([
                    `t = ${t.toFixed(1)}   the chain's end wanders`,
                    `t = ${t.toFixed(1)}   鏈的終點到處遊走`,
                  ])
                : `t = ${t.toFixed(1)}`}
          </text>
          {showAvg && (
            <text
              x={CX - 130}
              y={292}
              fontSize={10.5}
              fontFamily={MONO}
              className="fill-rose-700"
            >
              {`${pick(["average", "平均"])} = ${ax.toFixed(3)} ${sign(ay)} ${Math.abs(ay).toFixed(3)}i   (${pick(["target", "目標"])} ${target.toFixed(3)})`}
            </text>
          )}
        </svg>
      )}
      <p className="text-sm leading-relaxed text-gray-700">
        <RichText text={pick(step.text)} />
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={k === 0}
          onClick={() => setK(k - 1)}
          className={btn}
        >
          ◂ {pick(["Back", "上一步"])}
        </button>
        <button
          type="button"
          disabled={k === SPIN_STEPS.length - 1}
          onClick={() => setK(k + 1)}
          className="rounded-md bg-(--lk-accent) px-3 py-1 text-xs text-white disabled:opacity-40"
        >
          {pick(["Next step", "下一步"])} ▸
        </button>
        {!reduce && step.u !== null && (
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className={btn}
          >
            ↻ {pick(["Replay", "重播"])}
          </button>
        )}
      </div>
    </div>
  );
}
