/**
 * Concept ▸ AI + human: the Riemann case (#/concept/rh[/<section>]). The architecture of a proof made by people and AI
 * together, and its limits, with the November 2026 Riemann hypothesis claim as the case study: what RH says (a picture),
 * the pipeline (question → curated statement → AI search → machine gates → digestion → understanding), the mirror case
 * of the same day (Masullo's all-human GRH proposal), and where the site stands next to the mainstream view (a timeline).
 * Fast-moving facts are dated (22 November 2026; the shorter rewrite and the state of Masullo's formalization: 27
 * November 2026; Clay Mathematics Institute response and working-guide notes: 30 November 2026; Tao's testimony: 1 December 2026; December digestion papers, reading guides, and mid-December 2026 developments: 19 December 2026). Pictures: RhFigures.tsx.
 */
import { RelatedProblems, RichText, useLang } from "@learnkit/web";
import { lazy, Suspense, useRef, useState, type ReactNode } from "react";
import { CardTabs } from "./CardTabs";
import { BRIDSON, KEATING, MAYNARD, SERFATY, Watch, type Clip } from "./Watch";
import {
  Callout,
  Figure,
  List,
  P,
  Page,
  Section,
  SiteLink,
  Sources,
  Table,
  type L,
  type SectionInfo,
} from "../kit";
import {
  BrokenLink,
  CriticalStrip,
  DigestionLadder,
  MirrorPipelines,
  OneOpenStatement,
  OneStreamEach,
  SpinningPrimes,
  ProofArchitecture,
  RefactorArchitecture,
  ShrinkingProof,
  TwoPositions,
} from "./RhFigures";

const PAGE = "rh";
const AS_OF: [string, string] = [
  "Facts about the claims on this page are as of 22 November 2026, except where dated later: the 76,000-line refactor of the Lean proof and the state of Masullo's formalization are as of 27 November; the Clay Mathematics Institute's response and the working-guide notes are as of 30 November; Terence Tao's congressional testimony is as of 1 December; the December digestion papers, reading guides, and mid-December developments are as of 19 December 2026.",
  "本頁關於這些宣稱的事實，除另標日期者外截至 2026 年 11 月 22 日；7.6 萬行的 Lean 重構版與 Masullo 形式化的現況截至 11 月 27 日；克雷數學研究所的回應與工作指南說明截至 11 月 30 日；陶哲軒的國會證詞截至 12 月 1 日；12 月的消化論文、閱讀指南與 12 月中旬的發展截至 2026 年 12 月 19 日。",
];

const RhMaps = lazy(() => import("./RhMaps"));

const SECTIONS: SectionInfo[] = [
  {
    id: "picture",
    title: [
      "What the Riemann hypothesis says, as a picture",
      "黎曼猜想在說什麼：一張圖",
    ],
  },
  {
    id: "architecture",
    title: [
      "How AI and people prove together: the architecture",
      "AI 與人如何一起證明：整體架構",
    ],
  },
  {
    id: "mirror",
    title: ["The mirror case, the same day", "同一天的鏡像案例"],
  },
  { id: "stand", title: ["Where we stand", "我們的立場"] },
  {
    id: "maps",
    title: ["Two maps: the statement and the proof", "兩張地圖：陳述與證明"],
  },
  {
    id: "more",
    title: ["Further: six views, and the history", "延伸：六種觀點與歷史"],
  },
];

function Sub({ t }: { t: readonly [string, string] }) {
  const { pick } = useLang();
  return (
    <p className="pt-2 text-base font-semibold text-gray-900">{pick(t)}</p>
  );
}

/** The stand section's timeline: who said or found what, in order of the events. */
type Kind = "found" | "leans" | "sceptic" | "slow" | "understand";
const KIND: Record<Kind, { dot: string; chip: string; legend: L }> = {
  found: {
    dot: "bg-teal-600",
    chip: "bg-teal-50 text-teal-800 ring-teal-200",
    legend: ["formalisation found an error", "形式化找到錯誤"],
  },
  leans: {
    dot: "bg-sky-500",
    chip: "bg-sky-50 text-sky-800 ring-sky-200",
    legend: ["leans towards formal checking", "傾向形式檢查"],
  },
  sceptic: {
    dot: "bg-amber-500",
    chip: "bg-amber-50 text-amber-900 ring-amber-200",
    legend: ["sceptical", "持懷疑態度"],
  },
  slow: {
    dot: "bg-violet-500",
    chip: "bg-violet-50 text-violet-800 ring-violet-200",
    legend: [
      "human checking is slow; machines' help is coming",
      "人工檢查很慢；機器的幫助正在到來",
    ],
  },
  understand: {
    dot: "bg-rose-500",
    chip: "bg-rose-50 text-rose-800 ring-rose-200",
    legend: ["checked; understanding is the bottleneck", "已檢查；瓶頸在理解"],
  },
};
/** A freely licensed photo from Wikimedia Commons (public/people/CREDITS.md; Buzzard's is the Views page's). */
interface Photo {
  src: string;
  author: string;
  licence: string;
  licenceUrl: string;
  /** the Commons file page */
  file: string;
}
/** A person shown beside a timeline entry: their photo, or their initials where Commons has no free photo. */
interface Face {
  name: string;
  photo?: Photo;
}
const COMMONS = "https://commons.wikimedia.org/wiki/File:";
const MFO_LICENCE = {
  licence: "CC BY-SA 2.0 de",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/de/deed.en",
};
const FACES = {
  voevodsky: {
    name: "Vladimir Voevodsky",
    photo: {
      src: "people/voevodsky.webp",
      author: "Renate Schmid (MFO)",
      ...MFO_LICENCE,
      file: `${COMMONS}VladimirVoevodsky.jpg`,
    },
  },
  simpson: { name: "Carlos Simpson" },
  gouezel: { name: "Sébastien Gouëzel" },
  shchur: { name: "Vladimir Shchur" },
  buzzard: {
    name: "Kevin Buzzard",
    photo: {
      src: "views/buzzard.webp",
      author: "Paula Buzzard",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      file: `${COMMONS}Kevin_buzzard_in_2007.jpg`,
    },
  },
  harris: { name: "Michael Harris" },
  chambertLoir: { name: "Antoine Chambert-Loir" },
  masullo: { name: "Alessandro Maria Masullo" },
  sernau: { name: "Luke Sernau" },
  serfaty: { name: "Sylvia Serfaty" },
  maynard: { name: "James Maynard" },
  rubinstein: { name: "Michael Rubinstein" },
  banks: { name: "William D. Banks" },
  zhou: { name: "Ziheng Zhou" },
  tao: { name: "Terence Tao" },
  lozanoRobledo: { name: "Álvaro Lozano-Robledo" },
  sutherland: { name: "Andrew Sutherland" },
  vakil: {
    name: "Ravi Vakil",
    photo: {
      src: "people/vakil.webp",
      author: "Renate Schmid (MFO)",
      ...MFO_LICENCE,
      file: `${COMMONS}Ravi_Vakil.jpg`,
    },
  },
  bridson: { name: "Martin Bridson" },
  keating: { name: "Jon Keating" },
} satisfies Record<string, Face>;

const EVENTS: {
  year: string;
  kind: Kind;
  who: L;
  said: L;
  chip: L;
  faces: Face[];
  /** recordings of what is quoted, opened at the moment */
  clips?: Clip[];
}[] = [
  {
    year: "1989",
    kind: "leans",
    faces: [FACES.voevodsky, FACES.simpson],
    who: [
      "**Vladimir Voevodsky** (Fields Medal 2002)",
      "**Vladimir Voevodsky**（2002 年菲爾茲獎）",
    ],
    said: [
      'In 1998 Carlos Simpson posted a preprint showing that the property claimed for the construction in the paper by Kapranov and Voevodsky on ∞-groupoids (1989) cannot hold; his argument applies "in particular … to the realization functor of Kapranov-Voevodsky". It was "a flaw that Voevodsky confirmed fifteen years later"; Voevodsky also found a mistake in a key lemma of his own paper. Voevodsky asked: "Who would ensure that I did not forget something and did not make a mistake, if even the mistakes in much more simple arguments take years to uncover?" He turned to computer-checked foundations.',
      "1998 年，Carlos Simpson 發表一份預印本，證明 Voevodsky 與 Kapranov 關於 ∞-群胚的論文（1989）為其構造所宣稱的性質不可能成立；他的論證「特別適用於 Kapranov-Voevodsky 的實現函子」。這是「Voevodsky 在十五年後確認的錯誤」；Voevodsky 也在自己論文的一個關鍵引理中發現錯誤。Voevodsky 問：「如果連簡單得多的論證中的錯誤都要好幾年才被發現，誰能確保我沒有遺漏、沒有犯錯？」他因此轉向電腦檢查的基礎。",
    ],
    chip: ["towards formal checking", "傾向形式檢查"],
  },
  {
    year: "2013 → 2019",
    kind: "found",
    faces: [FACES.gouezel, FACES.shchur],
    who: ["**Evidence:** the Morse lemma", "**證據：** Morse 引理"],
    said: [
      'Gouëzel and Shchur: "There is a gap in the proof of the main theorem" of a 2013 paper on hyperbolic spaces (an inequality pointing the wrong way), brought to light by the careful checking a formalization needs. They repaired it, the theorem survived, and the result was certified in Isabelle/HOL.',
      "Gouëzel 與 Shchur：一篇 2013 年關於雙曲空間的論文，「其主要定理的證明有一個漏洞」（一個不等式方向反了），是在形式化所需的仔細檢查中發現的。他們修補了它，定理仍然成立，結果並在 Isabelle/HOL 中通過驗證。",
    ],
    chip: ["formalization found a gap", "形式化找到漏洞"],
  },
  {
    year: "2019",
    kind: "leans",
    faces: [FACES.buzzard],
    who: [
      "**Kevin Buzzard** (Imperial College)",
      "**Kevin Buzzard**（帝國理工學院）",
    ],
    said: [
      "In 2019: \"I think there is a non-zero chance that some of our great castles are built on sand ... But I think it's small.\" Kevin Buzzard leads the Lean formalization of Fermat's Last Theorem, and wrote the four questions of the Checkers page.",
      "2019 年：「我認為我們有些宏偉的城堡蓋在沙上的機率不是零……但我認為很小。」Kevin Buzzard 領導費馬最後定理的 Lean 形式化，也寫下檢查器頁面上的四個問題。",
    ],
    chip: ["towards formal checking", "傾向形式檢查"],
  },
  {
    year: "2022",
    kind: "sceptic",
    faces: [FACES.harris],
    who: [
      "**Michael Harris** (Columbia)",
      "**Michael Harris**（哥倫比亞大學）",
    ],
    said: [
      'A number theorist openly sceptical of the push to mechanize mathematics: his newsletter *Silicon Reckoner* asks whose interests drive it, and argues that "the future of mathematics is a political question".',
      "一位公開質疑數學機械化推動的數論學家：他的電子報 *Silicon Reckoner* 追問是誰的利益在推動它，並主張「數學的未來是一個政治問題」。",
    ],
    chip: ["sceptical", "持懷疑態度"],
  },
  {
    year: "2024",
    kind: "found",
    faces: [FACES.chambertLoir],
    who: [
      "**Evidence:** a 1965 lemma (FLT project)",
      "**證據：** 一條 1965 年的引理（FLT 專案）",
    ],
    said: [
      'While formalizing the theory of divided powers in Lean, Antoine Chambert-Loir found that Lemme 8 of Roby\'s 1965 paper "seems to be false". The argument was rescued by an alternative proof from the literature (Berthelot–Ogus), itself in need of fixes.',
      "Antoine Chambert-Loir 在 Lean 中形式化 divided powers 理論時，發現 Roby 1965 年論文的 Lemme 8「看起來是錯的」。論證後來靠文獻中的另一個證明（Berthelot–Ogus）救回，而那個證明本身也需要修正。",
    ],
    chip: ["formalization found an error", "形式化找到錯誤"],
  },
  {
    year: "20 Nov 2026",
    kind: "slow",
    faces: [FACES.masullo, FACES.vakil],
    who: ["**Evidence:** Masullo's GRH", "**證據：** Masullo 的 GRH"],
    said: [
      "Months of expert reading, then problems reported within hours by readers using AI (section 3).",
      "專家讀了好幾個月，接著借助 AI 的讀者在幾小時內回報問題（第 3 節）。",
    ],
    chip: [
      "human checking is slow; machine help is arriving",
      "人工檢查很慢；機器的幫助正在到來",
    ],
  },
  {
    year: "23 Nov 2026",
    kind: "found",
    faces: [FACES.masullo],
    who: [
      "**Evidence:** Masullo's GRH, §1.4.3",
      "**證據：** Masullo 的 GRH，§1.4.3",
    ],
    said: [
      "A crowdsourced Lean formalization of the draft records a uniform bound in §1.4.3, needed for its use of Montel's theorem, as false as printed, with a counterexample (an objection first raised by Jenny Lorraine Nielsen). A gap in the proof as written, not a disproof of GRH; whether the strategy can be repaired is open.",
      "這份草稿的群眾協作 Lean 形式化，把 §1.4.3 中套用 Montel 定理所需的一個均勻界記為「照原文寫的是錯的」，並給出反例（這個反對意見最早由 Jenny Lorraine Nielsen 提出）。這是原文證明的缺口，不是推翻 GRH；這個策略能否修補仍是未知。",
    ],
    chip: ["formalization found an error", "形式化找到錯誤"],
  },
  {
    year: "23 Nov 2026",
    kind: "understand",
    faces: [FACES.keating],
    who: ["**Jon Keating** (Oxford)", "**Jon Keating**（牛津大學）"],
    said: [
      'On Numberphile: says "mathematics is becoming more of a team sport" and calls Alpöge and Claude\'s Chebyshev-style construction with lattices and theta sums "completely in awe and in wonderment". His first reaction is "pure excitement" (he wants to understand and reuse the ideas), yet he also compares AI to the Hubble Space Telescope: machines may see mathematical territory our brains cannot, and "perhaps we just got to trust those machines" (section 2, "How digested is it?").',
      "在 Numberphile：認為「數學正變得越來越像一項團隊運動」，並對 Alpöge 與 Claude 用格與 theta 和升級 Chebyshev 策略的構造感到「完全的敬畏與驚嘆」。他的第一反應是「純粹的興奮」，希望能理解並重用其中的想法；但同時也把 AI 比喻成哈伯太空望遠鏡：機器也許能看見人類大腦看不見的數學世界，「也許我們只能信任這些機器」（第 2 節「消化到什麼程度？」）。（中文為本站翻譯。）",
    ],
    chip: ["understanding is the bottleneck", "瓶頸在理解"],
    clips: [
      {
        label: ["team sport, credit", "團隊運動與功勞"],
        id: KEATING,
        at: 166,
      },
      {
        label: ["in awe and in wonderment", "敬畏與驚嘆"],
        id: KEATING,
        at: 986,
      },
      {
        label: ["the Hubble Space Telescope analogy", "哈伯太空望遠鏡的比喻"],
        id: KEATING,
        at: 1082,
      },
      {
        label: [
          "pure excitement: want to understand",
          "純粹的興奮：想看懂",
        ],
        id: KEATING,
        at: 1548,
      },
    ],
  },
  {
    year: "24 Nov 2026",
    kind: "understand",
    faces: [FACES.serfaty],
    who: [
      "**Sylvia Serfaty** (Sorbonne Université)",
      "**Sylvia Serfaty**（索邦大學）",
    ],
    said: [
      'On France Culture: the Lean was "verified by the Lean community … that is why we are fairly sure it is right", but the proof "is not yet really written in human language". The 250,000-page machine translation is unreadable mush, already cut to a third by people in four days. The fear that ready-made answers kill understanding "does not really hold up": "better results have already been proved thanks to these new results."',
      "在法國文化電台：這份 Lean「經過 Lean 社群驗證……所以我們相當確定它是對的」，但證明「還沒有真正用人的語言寫出來」。那 25 萬頁的機器翻譯是讀不下去的糊，人們四天內已把它縮到三分之一。擔心現成答案會扼殺理解的說法「站不太住」：「已經有人靠這些新結果證出更好的結果。」",
    ],
    chip: ["understanding is the bottleneck", "瓶頸在理解"],
    clips: [
      {
        label: ["verified by the Lean community", "經 Lean 社群驗證"],
        id: SERFATY,
        at: 536,
      },
      {
        label: ["not yet in human language", "還不是人的語言"],
        id: SERFATY,
        at: 386,
      },
      {
        label: ["better results already", "已有更好的結果"],
        id: SERFATY,
        at: 838,
      },
    ],
  },
  {
    year: "25 Nov 2026",
    kind: "slow",
    faces: [FACES.sernau],
    who: [
      "**Evidence:** the same Lean proof, refactored",
      "**證據：** 同一份 Lean 證明，重構過",
    ],
    said: [
      "Luke Sernau, with colleagues at Anthropic and Claude, posted a refactor of Alpöge's proof: the same five theorem statements (the interface unchanged) in about 76,000 lines of code (compact) or 300,000 (readable, with a reading guide), against 17 million. Independent checkers accepted both editions within a day (section 2, \"Version by version\"). Its README: no mathematician has read it through. Machines are now helping with digestion, not only with search.",
      "Luke Sernau 與 Anthropic 的同事、以及 Claude 一起，貼出 Alpöge 證明的重構版：同樣五條定理陳述（介面不變），精簡版約 7.6 萬行程式碼、可讀版約 30 萬行（附閱讀指南），原本是 1700 萬行。一天之內，兩個版本都被獨立的檢查器接受（第 2 節「一版一版來看」）。它的 README 說：還沒有數學家把它從頭讀完。機器現在不只幫忙搜尋，也開始幫忙消化。",
    ],
    chip: [
      "human checking is slow; machine help is arriving",
      "人工檢查很慢；機器的幫助正在到來",
    ],
  },
  {
    year: "25 Nov 2026",
    kind: "found",
    faces: [FACES.masullo],
    who: [
      "**Evidence:** Masullo's GRH, p. 520",
      "**證據：** Masullo 的 GRH，第 520 頁",
    ],
    said: [
      "The crowdsourced formalization reaches the main line: all seven target theorems rest on one statement without proof (Theorem 12.5.1.1, the cancellation of the zeros outside the strip), and Lean proves that this cancellation, for every width, is equivalent to the main claim itself. A contributor proposed recording that the manuscript, as written, does not prove its theorem (section 3). Whether Hecke GRH is true is a separate question.",
      "群眾協作的形式化走到主線：七條目標定理全都靠一條沒有證明的陳述（定理 12.5.1.1，帶外零點互相抵消），而 Lean 證明了：這個抵消（對每個寬度）與主要主張本身等價。一位參與者提議明白記下：照原文寫的手稿沒有證出它的定理（第 3 節）。Hecke GRH 本身是否為真，是另一個問題。",
    ],
    chip: ["formalization found a gap", "形式化找到缺口"],
  },
  {
    year: "27 Nov 2026",
    kind: "understand",
    faces: [FACES.maynard],
    who: [
      "**James Maynard** (Oxford, Fields Medal 2022)",
      "**James Maynard**（牛津大學，2022 年菲爾茲獎）",
    ],
    said: [
      'On Numberphile: "I\'m confident that it\'s been done", and "now the key bottleneck is in human understanding". He found inside it a "remarkably simple" new proof of Deligne\'s theorem, and expects to understand the whole proof in a year or two (section 2, "How digested is it?").',
      "在 Numberphile：「我有信心這已經完成了」，以及「現在關鍵的瓶頸在人的理解」。他在裡面發現一個「出奇簡單」的 Deligne 定理新證明，並預期一兩年內能理解整個證明（第 2 節「消化到什麼程度？」）。",
    ],
    chip: ["understanding is the bottleneck", "瓶頸在理解"],
    clips: [
      {
        label: ["confident it has been done", "有信心已經完成"],
        id: MAYNARD,
        at: 228,
      },
      {
        label: ["the bottleneck is human understanding", "瓶頸在人的理解"],
        id: MAYNARD,
        at: 837,
      },
    ],
  },
  {
    year: "27 Nov 2026",
    kind: "slow",
    faces: [FACES.rubinstein],
    who: [
      "**Evidence:** a 45-page outline for people",
      "**證據：** 一份 45 頁、寫給人看的大綱",
    ],
    said: [
      "Michael Rubinstein (Waterloo) posts an outline of the shortened proof, written with Claude, Codex and Gemini in classical language: the reduction of RH to three theorems of the Lean development is proved in the paper, those three are only outlined (section 2, \"Version by version\"). Digestion has begun, with machines helping on both sides.",
      "Michael Rubinstein（滑鐵盧）貼出縮短版證明的大綱，與 Claude、Codex 和 Gemini 一起用古典語言寫成：從 RH 化約到 Lean 證明裡三條定理的那一段，在文中有證明；那三條定理只勾勒了大概（第 2 節「一版一版來看」）。消化已經開始，而兩邊都有機器在幫忙。",
    ],
    chip: [
      "human checking is slow; machine help is arriving",
      "人工檢查很慢；機器的幫助正在到來",
    ],
  },
  {
    year: "30 Nov 2026",
    kind: "understand",
    faces: [FACES.bridson],
    who: [
      "**Martin Bridson** (Clay Mathematics Institute, Oxford)",
      "**Martin Bridson**（克雷數學研究所所長，牛津大學）",
    ],
    said: [
      'On Numberphile: the Clay Institute has labeled RH (and Navier–Stokes) "active", not settled: "it\'s important that something\'s declared to be solved once and only once". In the age of formalization, "the notion of correctness has been somewhat separated from understanding"; "a Lean certificate is not enough" under rules that require established publication, a two-year wait, and expert acceptance ("secure human knowledge"). Credit, too, will shift from the lone hero to a more diffuse collective effort, including those who make a machine-produced proof understood. Personally, he feels "a gap has opened up … that will never close" between what machines know to be true and what humans understand (section 2, "Version by version").',
      "在 Numberphile：克雷數學研究所已將 RH（與 Navier–Stokes）標為「進行中」（active），而非已解決：「一件事只能、也只該被宣布解決一次，這很重要」。在形式化的時代，「正確性的概念某種程度上已與理解分離」；在要求正式發表、等待兩年並獲專家普遍接受（「穩固的人類知識」）的規則下，「Lean 認證還不夠」。功勞也會從單一英雄轉向更分散的集體努力，包括讓機器產出的證明被數學界看懂的人。就個人感受而言，在機器已知為真與人類真正理解之間，他覺得「一道落差已經打開……而且永遠不會再合上」（第 2 節「一版一版來看」）。（中文為本站翻譯。）",
    ],
    chip: ["understanding is the bottleneck", "瓶頸在理解"],
    clips: [
      {
        label: ["labeled 'active', not settled", "標為「進行中」，尚未定案"],
        id: BRIDSON,
        at: 83,
      },
      {
        label: ["a Lean certificate is not enough", "Lean 認證還不夠"],
        id: BRIDSON,
        at: 209,
      },
      {
        label: ["credit becomes more diffuse", "功勞變得更分散"],
        id: BRIDSON,
        at: 369,
      },
      {
        label: ["a gap that will never close", "永遠不會再合上的落差"],
        id: BRIDSON,
        at: 961,
      },
    ],
  },
  {
    year: "1–8 Dec 2026",
    kind: "slow",
    faces: [FACES.banks, FACES.zhou],
    who: [
      "**Evidence:** the first digestion papers and maps",
      "**證據：** 第一批消化論文與閱讀地圖",
    ],
    said: [
      'Early December brings four complementary efforts to open the proof: Leonidas Askianakis (1 Dec, [arXiv:2612.00887](https://arxiv.org/abs/2612.00887)) traces 58 key inferences and finds all 58 draw on pre-existing documented techniques (48 single prior arguments, 7 combinations of earlier techniques); William D. Banks (5 Dec, [arXiv:2612.09198](https://arxiv.org/abs/2612.09198)) writes an expository account of the reductions, twisted lattices, theta lifts and Theorems A–C; Ziheng Zhou, Demetri Terzopoulos and Ying Nian Wu (8 Dec, [arXiv:2612.13303](https://arxiv.org/abs/2612.13303)) compress the compact Lean proof into 113 Lean-verified theorem units and a 7-box Proof Roadmap; and Bartosz Naskręcki builds [nasqret/riemann-rev](https://github.com/nasqret/riemann-rev), a status dashboard and line-linked reading guide. The community tracker [Do we understand the Riemann Hypothesis proof yet?](https://doweunderstandtheriemannhypothesisproofyet.com/) still answers "No" as of 19 December 2026.',
      "12 月初出現四個互補的拆解與導讀工作：Leonidas Askianakis（12 月 1 日，[arXiv:2612.00887](https://arxiv.org/abs/2612.00887)）追查 58 個關鍵推論，發現全數都建立在既有文獻記錄過的技術上（48 個對應單一既有論證，7 個來自既有技術的組合）；William D. Banks（12 月 5 日，[arXiv:2612.09198](https://arxiv.org/abs/2612.09198)）寫出化約、扭轉格、theta lift 與定理 A–C 的解說論文；Ziheng Zhou、Demetri Terzopoulos 與 Ying Nian Wu（12 月 8 日，[arXiv:2612.13303](https://arxiv.org/abs/2612.13303)）把精簡版 Lean 證明壓縮成 113 個經 Lean 重建驗證的定理單元與一張 7 格路線圖；Bartosz Naskręcki 則建立 [nasqret/riemann-rev](https://github.com/nasqret/riemann-rev) 狀態儀表板與逐行對應的閱讀指南。截至 2026 年 12 月 19 日，社群追蹤站 [Do we understand the Riemann Hypothesis proof yet?](https://doweunderstandtheriemannhypothesisproofyet.com/) 的答案仍是「No」。",
    ],
    chip: [
      "human checking is slow; machine help is arriving",
      "人工檢查很慢；機器的幫助正在到來",
    ],
  },
  {
    year: "14 Dec 2026",
    kind: "understand",
    faces: [FACES.tao],
    who: [
      "**Terence Tao** (UCLA, Fields Medal 2006)",
      "**陶哲軒**（UCLA，2006 年菲爾茲獎）",
    ],
    said: [
      "Following Anthropic's 2 December release of a 5-page AI-generated counterexample (with a ~3,700-line Lean 4 proof in [anthropics/formal-math](https://github.com/anthropics/formal-math)) to the invariant subspace problem on Hilbert spaces, Tao posts a 35-page \"motivated explanation\" ([arXiv:2612.21477](https://arxiv.org/abs/2612.21477)) reconstructing its intuition, strategic choices and \"forks in the road\", four days after the [SAIR Foundation](https://sair.foundation), which he chairs, opens registration for its [Understanding Challenge](https://github.com/SAIRcompetition/understanding-challenge-season1) (10 Dec), rewarding insight and exposition over raw proof generation.",
      "Anthropic 於 12 月 2 日公布一份 5 頁的 AI 生成反例（附約 3,700 行的 Lean 4 證明，收於 [anthropics/formal-math](https://github.com/anthropics/formal-math)），宣稱在希爾伯特空間上對不變子空間問題給出否定解。陶哲軒隨後於 12 月 14 日發表 35 頁的「動機解說」（[arXiv:2612.21477](https://arxiv.org/abs/2612.21477)），重建當中的直覺、策略選擇與「岔路口」；就在四天前（12 月 10 日），由他擔任理事會主席的 [SAIR 基金會](https://sair.foundation)剛開放「[理解挑戰賽](https://github.com/SAIRcompetition/understanding-challenge-season1)」報名，獎勵洞見與解說而非單純的產出證明。",
    ],
    chip: ["understanding is the bottleneck", "瓶頸在理解"],
  },
  {
    year: "16–18 Dec 2026",
    kind: "understand",
    faces: [FACES.lozanoRobledo, FACES.sutherland],
    who: [
      "**Evidence:** 41 statements, obfuscated code, and an open letter",
      "**證據：** 41 條陳述、混淆程式碼與一封公開信",
    ],
    said: [
      "On 7 December Alpöge and an anonymous colleague announce 41 major number-theory statements (including the *abc* conjecture, Vojta's conjecture and the Extended Riemann Hypothesis) proved with Claude, initially posting only statements stubbed with `sorry`, followed by ~14.6 million lines of Lean across 15 projects with module, file and theorem names replaced by random strings. Andrew Sutherland (MIT) de-obfuscates the archive and [independently verifies all 41 published statements](https://math.mit.edu/~drew/alpoge-anon-claude/) across multiple Lean kernels (confirming formal validity, while noting that whether the formal definitions match informal intent is a separate question). On 16 December Álvaro Lozano-Robledo (University of Connecticut) publishes an open letter on [*Proofs and Prompts*](https://proofsandprompts.com/) (signed by hundreds) condemning the obfuscated release and urging mathematicians and the Lean community not to cooperate with obfuscated code. On 18 December Alpöge posts an apology on X citing corporate cryptography safeguards (including holding back a key component, \"The Definition\") and a rushed release, noting that Luke Sernau had produced cleaner Lean code.",
      "12 月 7 日，Alpöge 與一位匿名合作者宣布借助 Claude 證出 41 條重要數論陳述（包括 *abc* 猜想、Vojta 猜想與擴展黎曼猜想），起初只公布填著 `sorry` 的陳述，隨後才提供跨 15 個專案、約 1,460 萬行的 Lean 程式碼，但模組、檔案與定理名稱都被程式換成隨機字串。Andrew Sutherland（MIT）反混淆該封存檔，並在多個 Lean 核心上[獨立驗證全部 41 條已公布陳述](https://math.mit.edu/~drew/alpoge-anon-claude/)（確認形式上有效，但也強調形式定義是否符合非形式本意是另一回事）。12 月 16 日，康乃狄克大學的 Álvaro Lozano-Robledo 在 [*Proofs and Prompts*](https://proofsandprompts.com/) 發表公開信（獲數百人連署），批評這次混淆發布，呼籲數學界與 Lean 社群拒絕配合混淆程式碼。12 月 18 日，Alpöge 在 X 發文致歉，提到公司內部的密碼學安全護欄（包括保留了關鍵組件「The Definition」）與倉促發布，並表示同事 Luke Sernau 已做出更乾淨的 Lean 程式碼。",
    ],
    chip: ["checked; openness still matters", "已檢查；公開透明仍然關鍵"],
  },
];

/**
 * Section 3, third tab: the problems reported in Masullo's draft, checked against the primary sources on 23 November
 * 2026 (Vakil's post and update, Baez's summary, the crowdsourced Lean formalization's README and issues, Naslund's
 * review), and a viral one-paragraph summary of them compared line by line with those sources.
 */
function ReadersFound() {
  return (
    <>
      <P
        t={[
          "Within two days, readers had pinned the reported problems to specific pages. Three, as of 23 November 2026, checked against the sources below:",
          "兩天之內，讀者已經把回報的問題定位到具體的頁碼。截至 2026 年 11 月 23 日，對照下方來源核實過的有三個：",
        ]}
      />
      <List
        ordered
        items={[
          [
            "**A uniform bound (§1.4.3, p. 29).** The argument approximates an expression with a cutoff, needs the approximations to be *uniformly bounded on compact sets*, and then uses Montel's theorem to get a convergent subsequence. Jenny Lorraine Nielsen objected that the bound fails, and the crowdsourced Lean formalization of the draft (Ryan McCorvie's project) records it as false as printed, confirmed with a counterexample at the trivial character of ℚ. A Lean refutation of the printed Montel step was proposed there on 23 November (made with Claude Code) and was still under review.",
            "**一個均勻界（§1.4.3，第 29 頁）。** 論證用帶截斷的式子去逼近，需要這些近似式*在緊集上均勻有界*，再用 Montel 定理取出收斂的子序列。Jenny Lorraine Nielsen 指出這個界不成立；這份草稿的群眾協作 Lean 形式化（Ryan McCorvie 的專案）把它記為「照原文寫的是錯的」，並以 ℚ 的平凡特徵給出反例確認。11 月 23 日有人在那裡提交了一個推翻原文 Montel 步驟的 Lean 證明（用 Claude Code 做的），當時仍在審查中。",
          ],
          [
            "**The prime 2 (Theorem 11.3.2.1, pp. 495–496).** Eric Naslund's review, prepared with an OpenAI model starting from two GPT Pro reviews, tests the theorem on a function concentrated near 2: it should give log 2, but the review argues the limit is 0. Two attempted repairs fell short, by its own account.",
            "**質數 2（定理 11.3.2.1，第 495–496 頁）。** Eric Naslund 的審查（以 OpenAI 的模型、從兩份 GPT Pro 審查出發做成）用一個集中在 2 附近的函數測試這條定理：結果應該是 log 2，但審查論證極限是 0。照它自己的說法，兩次修補嘗試都不夠。",
          ],
          [
            '**A functional-analysis step (p. 444).** Checkers say a property of Schauder bases is used for Markushevich bases, where it can fail. John Baez calls the claim "apparently false" there, but adds that the specific bases used might have the bound for other reasons.',
            "**一個泛函分析步驟（第 444 頁）。** 檢查者指出，原本屬於 Schauder 基的性質被拿來用在 Markushevich 基上，而在那裡它可能不成立。John Baez 說這個說法在那裡「看來是錯的」，但也補充：所用的特定基也許因為別的原因仍有那個界。",
          ],
        ]}
      />
      <Figure
        caption={[
          "The first problem as a chain. The bound in §1.4.3 is the red link; Montel's theorem itself is fine, but it needs the bound, so the steps after it (dashed) lose their support until the bound is repaired or replaced. As of 23 November 2026.",
          "把第一個問題畫成一條鏈。§1.4.3 的界是紅色那一環；Montel 定理本身沒問題，但它需要這個界，所以後面的步驟（虛線）在界被修好或換掉之前都失去支撐。截至 2026 年 11 月 23 日。",
        ]}
      >
        <BrokenLink />
      </Figure>
      <Callout
        kind="note"
        title={["Checking a viral summary", "核對一則瘋傳的摘要"]}
      >
        <P
          t={[
            "A one-paragraph summary of this news went round social media on 23 November. Most of it holds up; two phrases go further than the sources:",
            "11 月 23 日，社群媒體上流傳一段關於這件事的摘要。大部分站得住，有兩處說得比來源更多：",
          ]}
        />
        <Table
          head={[
            ["The summary says", "摘要說"],
            ["The sources say", "來源怎麼說"],
          ]}
          rows={[
            [
              [
                "A counterexample to the uniform-boundedness claim, so the Montel step in §1.4.3 fails",
                "均勻有界的主張有反例，所以 §1.4.3 套用 Montel 定理的步驟無效",
              ],
              [
                "**Supported.** False as printed, with a counterexample (the formalization's README).",
                "**有根據。** 照原文寫的是錯的，並有反例（形式化專案的 README）。",
              ],
            ],
            [
              [
                "A core reasoning error, not a typo",
                "是核心推論的錯誤，不是小筆誤",
              ],
              [
                "**Fair.** Baez calls the Montel step one of the two hard parts of the argument.",
                "**合理。** Baez 把 Montel 這一步列為論證中兩個困難的部分之一。",
              ],
            ],
            [
              [
                "So the derivation of GRH does not stand",
                "廣義黎曼猜想的推導因此不成立",
              ],
              [
                '**Goes further.** The proof *as written* has a gap, so it does not establish GRH today. Nothing shows GRH is false, nor that the strategy cannot be repaired; Baez says the objections "may turn out to be fixable or mistaken".',
                "**說過頭了。** 是*照原文寫的*證明有缺口，所以它今天沒有證出 GRH。沒有任何東西顯示 GRH 是錯的，也沒有顯示這個策略修不好；Baez 說這些反對意見「可能最後是可以修補的，或者本身是錯的」。",
              ],
            ],
            [
              [
                "Vakil updated the same day: several mathematicians reported problems with different AI models",
                "Vakil 同一天更新：多位數學家借助不同 AI 模型回報問題",
              ],
              [
                '**Nearly.** About eight hours later he wrote that "several people" reported problems "identified with the assistance of different AI models"; he does not say they were mathematicians.',
                "**大致對。** 大約八小時後他寫道，「好幾個人」回報了「借助不同 AI 模型找到的」問題；他沒有說這些人是數學家。",
              ],
            ],
            [
              [
                "The paper is now under major revision",
                "論文目前正在進行大幅修訂",
              ],
              [
                "**Goes further.** Vakil's own word is \"mid-revision\", and it describes the draft's state when he posted it (Masullo was polishing it with Brian Conrad), not a response to these problems.",
                "**說過頭了。** Vakil 自己用的詞是「修訂到一半」（mid-revision），描述的是他貼出草稿時的狀態（Masullo 正和 Brian Conrad 一起潤飾），不是對這些問題的回應。",
              ],
            ],
          ]}
        />
      </Callout>
      <Sub
        t={[
          "Update, 27 November: the formalization reaches the main step",
          "11 月 27 日更新：形式化走到主要步驟",
        ]}
      />
      <P
        t={[
          "Four days on, the crowdsourced formalization had stated most of the 940-page draft in Lean: about 13,200 theorems by 24 November, and in the chapters the trace formula rests on, all but seven proved by 27 November, from some 2,660 pull requests by about ninety people. Its README now says that Masullo is working with the project to fill in the remaining gaps. Along the way it proved 293 statements of the manuscript false as printed (each kept in Lean with a proof of its negation, next to a corrected statement that is proved), and its errata list about 790 entries. Most problems in the draft's own constructions came with a repair. The one that matters does not:",
          "四天後，群眾協作的形式化已經把這份 940 頁草稿的大部分寫成 Lean：到 11 月 24 日約有 13,200 條定理已陳述；到 11 月 27 日，在跡公式所依賴的那些章節裡，只剩七條沒證，來自約九十人的大約 2,660 個 pull request。它的 README 現在說，Masullo 正和這個專案一起填補剩下的缺口。一路上它證明了手稿中 293 條陳述照原文寫的是錯的（每條都在 Lean 裡留下它的否定的證明，旁邊是證好的修正版），勘誤表約有 790 條。草稿自己的構造裡，大多數問題都找到了修補。最關鍵的那一個沒有：",
        ]}
      />
      <Figure
        caption={[
          "In Lean, all seven target theorems (Hecke GRH and its consequences down to RH) use exactly one statement without proof: Theorem 12.5.1.1 on p. 520, that the zeros outside a strip cancel out of the trace formula. Lean also proves that this cancellation, for every width, is equivalent to the main claim, so nothing weaker can supply it. As of 27 November 2026.",
          "在 Lean 裡，七條目標定理（Hecke GRH 以及一路推到 RH 的推論）只用到一條沒有證明的陳述：第 520 頁的定理 12.5.1.1，也就是帶外的零點會從跡公式中抵消。Lean 也證明了：這個抵消（對每個寬度）與主要主張等價，所以任何更弱的東西都撐不起它。截至 2026 年 11 月 27 日。",
        ]}
      >
        <OneOpenStatement />
      </Figure>
      <P
        t={[
          "Why this is decisive: the explicit formula sees *all* zeros, the trace on p. 520 sees only those inside a strip, so the zeros outside must contribute nothing. If even one zero sat off the critical line, a strip narrow enough would leave it outside, and some test would detect it. So the step can only hold if GRH already holds. On 25 November a contributor proposed that the project record this plainly: \"The manuscript does not prove its stated Hecke GRH theorem; an independent proof of the missing exterior-zero assertion would itself establish Hecke GRH.\" Others backed the wording; as of 27 November it is a proposal on an open issue, not yet the project's stated verdict. The README adds that the draft is unfinished by its author's account: Chapter 13, which should deduce GRH from the trace formula, does not yet state its main theorem.",
          "為什麼這一步是決定性的：顯式公式看得到*所有*零點，第 520 頁的跡只看得到帶內的零點，所以帶外的零點必須貢獻為零。只要有一個零點不在臨界線上，取一條夠窄的帶就會把它留在外面，而某個測試函數就會偵測到它。所以這一步只有在 GRH 已經成立時才可能成立。11 月 25 日，一位參與者提議專案明白記下：「這份手稿沒有證出它所陳述的 Hecke GRH 定理；若能獨立證明缺少的帶外零點斷言，那本身就證明了 Hecke GRH。」其他人支持這個措辭；截至 11 月 27 日，它仍是一個開著的 issue 裡的提議，還不是專案正式的結論。README 也補充：照作者自己的說法，草稿還沒寫完：本該從跡公式推出 GRH 的第 13 章，還沒有寫出它的主定理。",
        ]}
      />
      <P
        t={[
          "So the three problems above were not the end of the story but its beginning: each was local, a step that a repair might replace; the gap on p. 520 is the whole problem in a new form. It is a gap in the argument as written, not a disproof of GRH, and the project keeps it open as a problem for new mathematics.",
          "所以上面那三個問題不是故事的結尾，而是開頭：它們都是局部的，是修補也許能替換掉的一步；第 520 頁的缺口則是整個問題換了一種形式。這是原文論證的缺口，不是推翻 GRH，而專案把它當作留給新數學的問題保持開放。",
        ]}
      />
      <P
        t={[
          "Notice who found the gaps and how: people working with AI models as readers, and a crowd of contributors and their coding agents turning the draft into Lean, where a false bound cannot hide and an equivalence can be proved rather than argued. It is the mirror image of Alpöge's claim, where Lean came first and the reading is still to come.",
          "注意是誰、怎麼找到這些缺口的：把 AI 模型當讀者的人，以及一群協作者和他們的程式代理把草稿翻成 Lean；在 Lean 裡，一個錯的界藏不住，一個等價關係也能被證明，而不只是被論證。這正好是 Alpöge 宣稱的鏡像：那邊是 Lean 先完成，閱讀還在後頭。",
        ]}
      />
    </>
  );
}

/**
 * Section 2, second tab: lsernau/grh-lean (25 Nov 2026) read as a refactor, in software terms: the five statements are
 * the public interface and stay identical, the proofs are the implementation and are rewritten, the kernel is a test
 * suite that checks every case. Sources: the repository's READMEs and guides (commit 72fead1), Sutherland's and
 * Rubinstein's check pages; line counts by wc on 27 Nov 2026.
 */
function RefactorWhat() {
  return (
    <>
      <P
        t={[
          "On 25 November Luke Sernau, with colleagues at Anthropic and Claude, published a **refactor** of the proof ([lsernau/grh-lean](https://github.com/lsernau/grh-lean)): the five theorem statements (RH, and GRH for Dirichlet *L*-functions in four forms) are word for word the same as in the original, and the proofs behind them were rewritten. The README credits the mathematics plainly: \"The proof is Levent Alpöge's, with Claude.\" It keeps that proof's method, but many steps now use other arguments, and parts, mostly background, were ported and rewritten.",
          "11 月 25 日，Luke Sernau 與 Anthropic 的同事、以及 Claude 一起，發布了這份證明的**重構**版（[lsernau/grh-lean](https://github.com/lsernau/grh-lean)）：五條定理陳述（RH，以及 Dirichlet *L* 函數 GRH 的四種形式）與原版一字不差，陳述背後的證明則被整個改寫。README 清楚交代數學是誰的：「證明是 Levent Alpöge 的，與 Claude 一起。」它保留了那份證明的方法，但許多步驟改用別的論證，有些部分（大多是背景知識）是移植過來再改寫的。",
        ]}
      />
      <Figure
        caption={[
          "The size of the implementation before and after the refactor, as squares to scale: 17.4 million lines, then 477,000 (readable edition) and 113,000 (compact edition), behind the same five statements. Below, each edition split into its library (Lib) and its application code (New). Counted from the repository on 27 November 2026.",
          "重構前後實作的大小，用按比例的正方形表示：1740 萬行，然後是 47.7 萬行（可讀版）與 11.3 萬行（精簡版），背後是同樣五條陳述。下方把每個版本拆成函式庫（Lib）與應用程式碼（New）。2026 年 11 月 27 日依儲存庫計算。",
        ]}
      >
        <ShrinkingProof />
      </Figure>
      <P
        t={[
          'Most of the code is library: 60% of the lines in the readable edition, 69% in the compact one. The application code, the argument itself, is about 192,000 lines and 35,000. That split is the first map of where the old mathematics ends and the new begins, but a rough one: the repository calls it "a working classification", says the folder names "make no claim of novelty", and lets `New` also hold known results stated for its data. The readable edition\'s guide gives a reading order, a glossary from Lean names to standard terms, and the architecture: three main theorems (A: short forms, B: enough forms, C: integral forms are long) that a main inequality combines.',
          "大部分程式碼是函式庫：可讀版佔 60% 的行數，精簡版佔 69%。應用程式碼，也就是論證本身，約 19.2 萬行與 3.5 萬行。這個拆分是第一張標出舊數學在哪裡結束、新數學從哪裡開始的地圖，但很粗略：儲存庫自己稱之為「一種工作上的分類」，說資料夾的名字「並不宣稱新穎」，`New` 裡也放了一些針對其資料陳述的已知結果。可讀版的指南給出閱讀順序、從 Lean 名稱到標準術語的詞彙表，以及整體架構：由一條主不等式組合起來的三條主定理（A：短的形式、B：足夠多的形式、C：整的形式是長的）。",
        ]}
      />
      <SiteLink
        to={["concept", "rh", "maps"]}
        label={[
          "Explore its shape as a 3D map (section 5)",
          "用 3D 地圖探索它的形狀（第 5 節）",
        ]}
      />
    </>
  );
}

/** Section 2, the proof's timeline: the status of the published proof as of 22 November 2026. */
function OriginalStatus() {
  return (
    <>
      <P
        t={[
          "Status of the published proof, as of 22 November 2026:",
          "公開的證明的現況，截至 2026 年 11 月 22 日：",
        ]}
      />
      <List
        items={[
          [
            "The re-check repository ([leanprover-community/riemann-hypothesis](https://github.com/leanprover-community/riemann-hypothesis)) keeps the published source exactly as its first commit: 175,187 files, 17,374,215 lines. On 21 November 2026 the Lean and Mathlib communities posted a joint statement: \"We hereby certify that both the statement and the proof of the Riemann Hypothesis are correct.\" Two independent tools (`comparator` and `con-leche --compare`) confirmed that the theorem proved is exactly Mathlib's `RiemannHypothesis`; several proof checkers, including Lean's official kernel, `con-leche` and `con-ron`, accepted the exported proof.",
            "重驗儲存庫（[leanprover-community/riemann-hypothesis](https://github.com/leanprover-community/riemann-hypothesis)）的第一個 commit 原封不動保留公開的原始碼：175,187 個檔案、17,374,215 行。2026 年 11 月 21 日，Lean 與 Mathlib 社群發表聯合聲明：「我們在此認證，黎曼猜想的陳述與證明都是正確的。」兩個獨立工具（`comparator` 與 `con-leche --compare`）確認被證明的定理正是 Mathlib 的 `RiemannHypothesis`；包括 Lean 官方核心、`con-leche` 與 `con-ron` 在內的好幾個證明檢查器，都接受了匯出的證明。",
          ],
          [
            'A static scan finds no `axiom`, `sorry`, `native_decide` or `unsafe` in the text, but it does use metaprogramming that builds declarations directly, where "the kernel is the only check". That is exactly why the independent kernels matter.',
            "靜態掃描在文字裡找不到 `axiom`、`sorry`、`native_decide` 或 `unsafe`，但它用了直接建立宣告的元程式，在那裡「核心是唯一的檢查」。這正是獨立核心之所以重要的原因。",
          ],
          [
            "Andrew Sutherland (MIT) built it independently in a sandbox (all 175,187 modules, zero errors) and posted every checker's time and memory; Lean's own single-threaded kernels, still running on 22 November, finished and accepted the full proof: the default kernel after 48 hours (22 November), the paranoid one after 72 hours (23 November); his page, updated 27 November, says all its checks have finished (section 5 shows the numbers).",
            "Andrew Sutherland（MIT）在沙盒中獨立建置（全部 175,187 個模組，零錯誤），並公布每個檢查器花的時間與記憶體；Lean 自己的單執行緒核心在 11 月 22 日仍在跑，後來都跑完並接受了完整證明：預設核心花了 48 小時（11 月 22 日），paranoid 核心花了 72 小時（11 月 23 日）；他在 11 月 27 日更新的頁面說，所有檢查都已完成（第 5 節列出這些數字）。",
          ],
          [
            'The Lean check is settled; the mathematics is not yet digested. Nobody can yet explain the proof\'s ideas, and acceptance by the wider mathematical community (journals, the Clay Institute, which still listed RH as open on 22 November and labeled it "active" on 30 November) is a separate step. The joint statement ends: "We look forward to all the activity in the mathematical community that will help explain the new ideas in this proof."',
            "Lean 的檢查已經定案；數學還沒被消化。還沒有人能解說這份證明的想法，而更廣泛數學界的接受（期刊，以及在 11 月 22 日仍將 RH 列為未解決、11 月 30 日改標為「進行中」的克雷研究所）是另一個步驟。聯合聲明的結語是：「我們期待數學界接下來的種種活動，幫忙解說這份證明裡的新想法。」",
          ],
        ]}
      />
      <SiteLink
        to={["concept", "checkers"]}
        label={["The checkers and the four questions", "檢查器與四個問題"]}
      />
    </>
  );
}

/** Section 2, the proof's timeline: the checks of the refactored editions, and where review stands. */
function RefactorReview() {
  return (
    <>
      <List
        items={[
          [
            '**Andrew Sutherland (MIT), both editions, 25–26 Nov.** Both build in a sandbox in about 33 minutes on a 16-core, 128 GB machine, and every module replays through Lean\'s kernel. `lake comparator --paranoid` answers "Your solution is okay!" for the compact edition on two machines, and for the readable one on a 1.5 TB machine: its lean4lean kernel peaked at 332 GB there, so the 128 GB run gave no verdict.',
            "**Andrew Sutherland（MIT），兩個版本，11 月 25–26 日。** 兩個版本都在沙盒中建置成功，在 16 核心、128 GB 的機器上約 33 分鐘，每個模組都通過 Lean 核心重播。`lake comparator --paranoid` 對精簡版在兩台機器上、對可讀版在一台 1.5 TB 的機器上都回答「Your solution is okay!」：可讀版的 lean4lean 核心在那裡記憶體峰值達 332 GB，所以 128 GB 那台沒有得出結論。",
          ],
          [
            "**Michael Rubinstein (Waterloo), compact edition, 26 Nov.** All 794 modules build and replay; the comparator confirms the five theorems prove exactly the spec's statements, accepted by six kernels (Lean's default and paranoid kernels, nanoda, lean4lean, con-leche, con-ron), after five hours, run without Comparator's sandbox.",
            "**Michael Rubinstein（滑鐵盧），精簡版，11 月 26 日。** 全部 794 個模組都建置並重播成功；comparator 確認五條定理證的正是規格裡的陳述，被六個核心接受（Lean 的預設與 paranoid 核心、nanoda、lean4lean、con-leche、con-ron），花了五小時，執行時沒有使用 Comparator 的沙盒。",
          ],
        ]}
      />
      <P
        t={[
          "Build performance improved too. The original took about 8 hours and about 100 GB of memory to build, and a single-threaded run of Lean's own kernel took 48 hours to accept it (section 5). The compact edition builds in one to two hours on 12 cores with 24 GB (the README's figure), within reach of a good workstation.",
          "建置效能也改善了。原版建置花了約 8 小時、約 100 GB 記憶體，而 Lean 自己的核心以單執行緒花了 48 小時才接受它（第 5 節）。精簡版在 12 核心、24 GB 上一到兩小時就能建置（README 的數字），一台好的工作站就做得到。",
        ]}
      />
      <Callout
        kind="note"
        title={[
          "CI is green; the code review is still to come",
          "CI 全綠；程式碼審查還沒開始",
        ]}
      >
        <P
          t={[
            'In software, green CI does not mean anyone understands the code; that takes review. The README says where this one stands: "The proof has passed machine checks only, listed in each folder\'s README. No mathematician has read it through, and no paper comes with it." So on Tao\'s ladder above, the refactor makes the proof far easier to enter, but it is not yet a step up the digestion ladder. It does bear out what Alpöge predicted in his note: "My intuition insists it will be massively simplified, likely immediately." The 21 November certification by the Lean and Mathlib communities was for the original; the refactored editions rest on the independent checks above.',
            "在軟體裡，CI 全綠不代表有人看懂了程式碼；那要靠審查。README 說明了這份程式碼的處境：「這個證明只通過了機器檢查，列在每個資料夾的 README 裡。還沒有數學家把它從頭讀完，也沒有附帶論文。」所以在上面陶哲軒的階梯上，這次重構讓證明容易走進去得多，但在消化那把梯子上還沒有往上爬一級。它倒是印證了 Alpöge 在說明裡的預言：「我的直覺堅持它會被大幅簡化，很可能馬上就會。」11 月 21 日 Lean 與 Mathlib 社群的認證針對的是原版；重構後的版本靠的是上面這些獨立檢查。",
          ]}
        />
        <SiteLink
          to={["skills", "verify", "comparator"]}
          label={[
            "Comparator: checking a proof you didn't write",
            "Comparator：檢查不是你寫的證明",
          ]}
        />
      </Callout>
    </>
  );
}

/**
 * "What is a refactor?": a button that opens a dialog (the native <dialog>: Esc closes, focus stays inside) with the
 * definition and the refactor drawn as a software architecture diagram (RefactorArchitecture).
 */
function RefactorExplainer() {
  const { pick } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(false);
  const open = () => {
    setShown(true);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();
  return (
    <>
      <button
        type="button"
        onClick={open}
        className="mt-1.5 mr-3 inline-flex items-center gap-1 rounded-full border border-teal-300 bg-teal-50 px-2.5 py-0.5 text-sm text-teal-800 hover:bg-teal-100"
        data-testid="rh-refactor-open"
      >
        {pick(["What is a refactor?", "什麼是重構？"])}
      </button>
      <dialog
        ref={ref}
        onClose={() => setShown(false)}
        onClick={(e) => e.target === ref.current && close()}
        aria-labelledby="rh-refactor-title"
        className="m-auto max-h-[90vh] w-[min(46rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-gray-900/45"
        data-testid="rh-refactor-dialog"
      >
        {shown && (
          <div className="space-y-4 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <h3
                id="rh-refactor-title"
                className="flex-1 text-xl font-semibold text-gray-900"
              >
                {pick(["What is a refactor?", "什麼是重構？"])}
              </h3>
              <button
                type="button"
                onClick={close}
                className="-mt-1 -mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                aria-label={pick(["Close (Esc)", "關閉（Esc）"])}
              >
                ×
              </button>
            </div>
            <P
              t={[
                "In software, a **refactor** changes the structure of code without changing what it does: the *interface* other code relies on stays fixed, and the *implementation* behind it is rewritten, to be shorter, clearer or faster. Tests then confirm that nothing observable changed.",
                "在軟體裡，**重構**（refactor）是改變程式碼的結構、卻不改變它做的事：別的程式碼所依賴的*介面*固定不動，背後的*實作*被改寫，變得更短、更清楚或更快。接著由測試確認沒有任何看得到的行為改變。",
              ]}
            />
            <P
              t={[
                "A Lean proof is code, so the idea carries over exactly, and more strongly: the five theorem statements are the interface, the proofs are the implementation, and Lean's kernel is a test suite that checks every step, not a sample. Since any proof of a statement is as good as any other, a refactor that still type-checks against the same statements is correct by construction.",
                "Lean 證明就是程式碼，所以這個概念完全適用，而且更強：五條定理陳述是介面，證明是實作，而 Lean 的核心是一套檢查每一步、而不是抽樣的測試。既然一個陳述的任何證明都和其他證明一樣好，只要重構後仍對同樣的陳述通過型別檢查，它就保證正確。",
              ]}
            />
            <RefactorArchitecture />
            <p className="text-xs text-gray-500">
              {pick([
                "Compact edition; the readable one has the same shape at about four times the size. As of 27 November 2026.",
                "精簡版；可讀版形狀相同，大約大四倍。截至 2026 年 11 月 27 日。",
              ])}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}

/**
 * The "next" milestone's details: how long a proof for people is now, and what mathematicians expect (late November
 * 2026). Alpöge's footnote 2 (alpo.ge/remark.pdf); Serfaty on France Culture (24 Nov), quoted in French from the
 * broadcast; Maynard on Numberphile (27 Nov). The Chinese is this site's translation.
 */
function ForPeopleOutlook() {
  const { pick } = useLang();
  return (
    <>
      <List
        items={[
          [
            '**How long would it be in words?** In a footnote to his note, Alpöge says he had Claude write the proof out in natural language and "hit 250,000+ pages"; Claude called it the GRH "book", and its Theorem 1 began by noting that the real numbers are totally ordered. That is a machine translation, not a paper.',
            "**寫成文字會有多長？** Alpöge 在說明的一個註腳裡說，他讓 Claude 把證明寫成自然語言，結果「超過 25 萬頁」；Claude 把它叫做 GRH「之書」，而它的定理 1 一開頭就在說實數是全序的。那是機器翻譯，不是論文。",
          ],
          [
            '**Sylvia Serfaty** (Sorbonne Université), on France Culture, 24 November: the 250,000 pages are « de la bouillie illisible » (unreadable mush), redundant and full of things "at the level of 1 + 1 = 2". Automatic reduction alone gives something "of the order of 1,000 or 2,000 pages"; « cette bouillie … a déjà été réduite au tiers de ça par les gens en 4 jours … ça va finir par tenir dans l\'ordre de centaines, peut-être mille » ("this mush has already been cut to a third by people in four days … it will end up fitting into hundreds of pages, perhaps a thousand"). She did not say which text was cut; the refactor of section 2 is the likeliest candidate.',
            "**Sylvia Serfaty**（索邦大學），11 月 24 日在法國文化電台：那 25 萬頁是 « de la bouillie illisible »（讀不下去的糊），重複又充滿「1 + 1 = 2 等級」的東西。光靠自動化縮減，就能得到「大約一兩千頁」的東西；「這團糊……已經被人在四天內縮到三分之一……最後會縮到幾百頁、也許一千頁」。她沒有說被縮短的是哪一份文本；最可能指的是第 2 節的重構。",
          ],
          [
            '**James Maynard** (Oxford, Fields Medal 2022), on Numberphile, 27 November: the first announcement, with only Lean and a mention of 250,000 pages, made him fear "some completely monstrous machine slop"; he is now "totally convinced that within the not too distant future humans will have a completely well understood proof of the Riemann hypothesis".',
            "**James Maynard**（牛津大學，2022 年菲爾茲獎），11 月 27 日在 Numberphile：最初的公告只有 Lean，加上 25 萬頁的說法，讓他擔心那是「某種完全怪物般的機器垃圾」；現在他「完全相信，在不太遠的將來，人類會有一份被徹底理解的黎曼猜想證明」。",
          ],
          [
            '**Martin Bridson** (Clay Mathematics Institute, Oxford), on Numberphile, 30 November: even as machines verify RH in Lean, "what the machines know to be true will always be ahead of what we collectively as humans know", leaving proving theorems with AI feeling a bit like getting stuck on a crossword puzzle and having to look up a clue.',
            "**Martin Bridson**（克雷數學研究所所長，牛津大學），11 月 30 日在 Numberphile：就算機器在 Lean 裡驗證了 RH，「機器已知為真的東西，永遠會走在人類集體所知之前」，讓借助 AI 證出新定理的感覺，有點像玩填字遊戲卡住時只好去查一個提示的答案。",
          ],
        ]}
      />
      <Watch
        clips={[
          {
            label: ["Serfaty: the 250,000 pages", "Serfaty：25 萬頁"],
            id: SERFATY,
            at: 623,
          },
          {
            label: [
              "Serfaty: a third in four days",
              "Serfaty：四天縮到三分之一",
            ],
            id: SERFATY,
            at: 784,
          },
          {
            label: [
              "Maynard: machine slop, then convinced",
              "Maynard：機器垃圾，然後確信",
            ],
            id: MAYNARD,
            at: 138,
          },
          {
            label: [
              "Bridson: the crossword analogy",
              "Bridson：填字遊戲的比喻",
            ],
            id: BRIDSON,
            at: 1057,
          },
        ]}
      />
      <p className="text-xs text-gray-500">
        <RichText
          text={pick([
            "Quotes are from the recordings; the Chinese is this site's translation. As of 19 December 2026 no complete, fully digested proof written for people has been published, though early expository papers and compressed roadmaps appeared in December.",
            "引文出自錄音；中文為本站翻譯。截至 2026 年 12 月 19 日，還沒有完整、已被徹底消化且寫給人看的證明發表，不過 12 月已出現第一批解說論文與壓縮路線圖。",
          ])}
        />
      </p>
    </>
  );
}

/**
 * Section 2, the 30 Nov 2026 milestone: Clay Mathematics Institute President Martin Bridson on Numberphile
 * ("What next for the Millennium Prizes?", pPIfPh8VCcI, also summarized in AI 101's i4wfB9C9kNM).
 */
function ClayInstitute() {
  const { pick } = useLang();
  return (
    <>
      <List
        items={[
          [
            '**The prize gate (pre-AI rules, still binding).** CMI\'s rules require certainty both that the problem is solved and that it is properly explained, understood, and widely accepted by experts ("secure human knowledge"): established publication, followed by a **two-year wait**, advised by a small committee of respected domain experts convened via the Scientific Advisory Board (following the Poincaré precedent). "Now we\'re living in a different age where the notion of correctness has been somewhat separated from understanding … A Lean certificate is not enough … it doesn\'t have much to say about acceptance and understanding."',
            "**大獎的關卡（AI 時代前的規則，依然適用）。** 克雷研究所的規則要求同時確定題目已被解決，且被妥善解說、理解並獲專家普遍接受（「穩固的人類知識」）：必須正式發表、**等待兩年**，並依 Poincaré 猜想的先例，透過科學顧問委員會召集少數德高望重的領域專家組成小組審查。「我們現在活在一個不同的時代，正確性的概念某種程度上已與理解分離……Lean 認證還不夠……它對接受度與理解並沒有太多可說的。」",
          ],
          [
            '**How credit shifts: from lone hero to collective effort and explainers.** Bridson expects the lone "hero" solver to diminish and credit to become "a more diffuse quantity" across hybrid human–AI teams, explicitly including **who was instrumental in making sure a machine-produced proof is understood by the mathematical community**. Like big science (for instance particle physics, where thousands contribute yet key individuals still earn recognition), credit still matters for careers and prizes, even as it is spread differently.',
            "**功勞如何轉移：從單一英雄轉向集體努力與解說者。** Bridson 預期單打獨鬥的「英雄式」解題者會淡出，功勞會在人機混合團隊間變成「更分散的量」，這明確包含**在讓機器產出的證明被數學界看懂這件事上居功厥偉的人**。就像大科學（例如粒子物理，成千上萬人貢獻，但關鍵人物依然獲得肯定），功勞對職涯與獎項仍然重要，只是分配方式不同了。",
          ],
          [
            "**The one-million-dollar prize and fair attribution.** CMI will not renege on its million-dollar prize promise if a problem is solved (noting the Perelman precedent of honoring the promise thoughtfully even when he declined the money). Where prior human work may have fed into AI-assisted proofs (an issue already raised around Navier–Stokes), CMI commits to looking carefully into how much a claimed solution drew explicitly or implicitly on others' work so contributors are recognized fairly.",
            "**一百萬美元獎金與公平歸屬。** 只要問題確實被解決，克雷研究所不會收回一百萬美元獎金的承諾（並舉 Perelman 拒領獎金後研究所仍妥善處理獎金以履行承諾為先例）。至於先前人類學者的研究可能被納入 AI 協助的證明（Navier–Stokes 已出現這類爭議），研究所承諾會仔細釐清最終宣稱的解法在多大程度上明示或隱含借用了他人成果，公平肯定每個人的貢獻。",
          ],
        ]}
      />
      <Watch
        clips={[
          {
            label: ["'active', not settled", "「進行中」，尚未定案"],
            id: BRIDSON,
            at: 83,
          },
          {
            label: [
              "correctness separated from understanding",
              "正確性與理解分離",
            ],
            id: BRIDSON,
            at: 187,
          },
          {
            label: [
              "credit shifts to teams and explainers",
              "功勞轉向團隊與解說者",
            ],
            id: BRIDSON,
            at: 369,
          },
          {
            label: [
              "the prize promise and Perelman precedent",
              "獎金承諾與 Perelman 先例",
            ],
            id: BRIDSON,
            at: 485,
          },
          {
            label: ["fairness on prior work", "公平肯定前人貢獻"],
            id: BRIDSON,
            at: 1232,
          },
        ]}
      />
      <p className="text-xs text-gray-500">
        <RichText
          text={pick([
            "Quotes are from the Numberphile recording (30 November 2026); the Chinese is this site's translation.",
            "引文出自 Numberphile 訪談錄音（2026 年 11 月 30 日）；中文為本站翻譯。",
          ])}
        />
      </p>
    </>
  );
}

/** One step in the life of the proof. `body` opens on demand; a step with status "next" is drawn dashed. */
type Milestone = {
  id: string;
  date: L;
  title: L;
  summary: L;
  status: "done" | "next";
  body?: ReactNode;
  /** shown next to the details button, e.g. a "what is…?" explainer */
  extra?: ReactNode;
};

/**
 * Section 2: the proof's versions as a timeline, newest work last. Add a milestone here when the proof changes again
 * (a further refactor, a paper, a review). Every milestone starts folded; its details open on demand.
 */
const MILESTONES: Milestone[] = [
  {
    id: "published",
    date: ["20 Nov 2026", "2026/11/20"],
    title: ["Published: 17 million lines of Lean", "公開：1700 萬行 Lean"],
    summary: [
      "Alpöge's note announces RH and GRH for Dirichlet *L*-functions, proved with Claude; the proof is 17,374,215 lines in 175,187 files, and only Lean is published.",
      "Alpöge 的說明宣布，與 Claude 一起證明了 RH 以及 Dirichlet *L* 函數的 GRH；證明有 175,187 個檔案、17,374,215 行，只公開了 Lean。",
    ],
    status: "done",
  },
  {
    id: "certified",
    date: ["21–22 Nov 2026", "2026/11/21–22"],
    title: [
      "Certified by the Lean and Mathlib communities",
      "Lean 與 Mathlib 社群認證",
    ],
    summary: [
      "A community re-check builds it from scratch; independent kernels accept it, and the communities certify the statement and the proof.",
      "社群從頭重驗；獨立的核心接受了它，社群認證了陳述與證明。",
    ],
    status: "done",
    body: <OriginalStatus />,
  },
  {
    id: "kernels",
    date: ["22–23 Nov 2026", "2026/11/22–23"],
    title: ["Lean's own kernels finish: accepted", "Lean 自己的核心跑完：接受"],
    summary: [
      "The slowest checks end. On Andrew Sutherland's run, Lean's default kernel accepts the full proof after 48 hours on one thread (82.6 GiB), its paranoid kernel after 72 hours, and the unmodified Comparator answers \"Your solution is okay!\" after 64 hours. His page, updated 27 November, says all its checks have finished.",
      "最慢的檢查也結束了。在 Andrew Sutherland 的執行中，Lean 的預設核心以單執行緒花了 48 小時（82.6 GiB）接受完整證明，paranoid 核心花了 72 小時，未經修改的 Comparator 在 64 小時後回報「Your solution is okay!」。他在 11 月 27 日更新的頁面說，所有檢查都已完成。",
    ],
    status: "done",
  },
  {
    id: "refactor",
    date: ["25 Nov 2026", "2026/11/25"],
    title: [
      "Refactored: 17 million → 76,000 lines",
      "重構：1700 萬 → 7.6 萬行",
    ],
    summary: [
      "Luke Sernau, with colleagues at Anthropic and Claude, rewrites the implementation behind the same five statements, in a compact and a readable edition.",
      "Luke Sernau 與 Anthropic 的同事、以及 Claude 一起，在同樣五條陳述背後改寫實作，分成精簡版與可讀版。",
    ],
    status: "done",
    body: <RefactorWhat />,
    extra: <RefactorExplainer />,
  },
  {
    id: "ci",
    date: ["25–26 Nov 2026", "2026/11/25–26"],
    title: ["CI green, code review pending", "CI 全綠，程式碼審查未開始"],
    summary: [
      "Independent checkers accept both refactored editions; no mathematician has yet read the proof through.",
      "獨立檢查器接受了兩個重構版本；還沒有數學家把證明從頭讀完。",
    ],
    status: "done",
    body: <RefactorReview />,
  },
  {
    id: "outline",
    date: ["27 Nov 2026", "2026/11/27"],
    title: [
      "A first outline for people (partial)",
      "第一份寫給人看的大綱（部分）",
    ],
    summary: [
      "Michael Rubinstein posts a 45-page outline of the shortened proof (version 1.5), a fifteen-step study guide written with Claude, Codex and Gemini in the language of classical analytic number theory. It reduces RH to a one-sided bound for a sum over the primes inert in an imaginary quadratic field and deduces that bound from three theorems of the Lean development, A, B and C, whose proofs it only outlines: they still rest on the formal proof. A work in progress.",
      "Michael Rubinstein 貼出縮短版證明的 45 頁大綱（1.5 版），一份分成十五步的研讀指南，與 Claude、Codex 和 Gemini 一起寫成，盡量使用古典解析數論的語言。它把 RH 化約成一個對虛二次域中惰性質數求和的單側上界，再從 Lean 證明裡的三條定理 A、B、C 推出這個上界；這三條定理的證明它只勾勒了大概，仍然依賴形式化證明。仍在進行中。",
    ],
    status: "done",
  },
  {
    id: "clay-active",
    date: ["30 Nov 2026", "2026/11/30"],
    title: [
      'Clay Institute: "active", not settled',
      "克雷研究所：「進行中」，尚未定案",
    ],
    summary: [
      'Martin Bridson, President of the Clay Mathematics Institute, says CMI has labeled RH (and Navier–Stokes) "active", not settled. A Lean certificate speaks to correctness, not understanding; the Millennium Prize rules still require established publication, a two-year wait, and wide expert acceptance, and credit itself is shifting toward teams and explainers.',
      "克雷數學研究所所長 Martin Bridson 表示，研究所已將 RH（與 Navier–Stokes）標為「進行中」而非已解決。Lean 認證關乎正確性而非理解；千禧年大獎規則仍要求正式發表、等待兩年並獲專家普遍接受，而功勞分配本身也正轉向團隊與把證明講清楚的人。",
    ],
    status: "done",
    body: <ClayInstitute />,
  },
  {
    id: "digestion-papers",
    date: ["1–8 Dec 2026", "2026/12/1–8"],
    title: [
      "Expository papers, compressed roadmaps and reading guides",
      "解說論文、壓縮路線圖與閱讀指南",
    ],
    summary: [
      "Four complementary efforts begin unpacking the Lean proof: Leonidas Askianakis ([arXiv:2612.00887](https://arxiv.org/abs/2612.00887)) audits 58 key inferences against earlier literature (all 58 draw on pre-existing techniques: 48 single arguments, 7 combinations); William D. Banks ([arXiv:2612.09198](https://arxiv.org/abs/2612.09198)) writes an expository account of the analytic reductions, twisted lattices, theta lifts and Theorems A–C; Ziheng Zhou, Demetri Terzopoulos and Ying Nian Wu ([arXiv:2612.13303](https://arxiv.org/abs/2612.13303)) compress the compact Lean proof (~71,000 lines, ~29,836 declarations) into 113 Lean-verified theorem units and a 7-box Proof Roadmap (catching 32 minor naming/documentation discrepancies); and Bartosz Naskręcki launches [nasqret/riemann-rev](https://github.com/nasqret/riemann-rev), a status dashboard, proof guide and line-linked handout.",
      "四項互補的工作開始拆解這份 Lean 證明：Leonidas Askianakis（[arXiv:2612.00887](https://arxiv.org/abs/2612.00887)）對照既有文獻稽核 58 個關鍵推論（全數出自既有技術：48 個為單一既有論證，7 個為組合）；William D. Banks（[arXiv:2612.09198](https://arxiv.org/abs/2612.09198)）撰寫解析化約、扭轉格、theta lift 與定理 A–C 的解說論文；Ziheng Zhou、Demetri Terzopoulos 與 Ying Nian Wu（[arXiv:2612.13303](https://arxiv.org/abs/2612.13303)）把精簡版 Lean 證明（約 7.1 萬行、約 29,836 個宣告）壓縮為 113 個經 Lean 重建驗證的定理單元與一張 7 格路線圖（同時抓出 32 處輕微的命名／文件落差）；Bartosz Naskręcki 則推出 [nasqret/riemann-rev](https://github.com/nasqret/riemann-rev) 狀態儀表板、證明指南與逐行對應的閱讀講義。",
    ],
    status: "done",
  },
  {
    id: "for-people",
    date: ["Next", "接下來"],
    title: ["A complete proof written for people", "一份完整、寫給人看的證明"],
    summary: [
      'Still to come. Alpöge intends "to write it properly", and despite the December expository papers, compressed roadmaps and reading guides above (and Rubinstein\'s 265-page working guide linked from his page), the community tracker [Do we understand the Riemann Hypothesis proof yet?](https://doweunderstandtheriemannhypothesisproofyet.com/) still answers "No". As of 19 December 2026.',
      "還沒有出現。Alpöge 打算「好好地把它寫出來」；儘管 12 月已出現上述解說論文、壓縮路線圖與閱讀指南（以及 Rubinstein 頁面上連結的 265 頁工作指南），社群追蹤站 [Do we understand the Riemann Hypothesis proof yet?](https://doweunderstandtheriemannhypothesisproofyet.com/) 的答案仍是「No」。截至 2026 年 12 月 19 日。",
    ],
    status: "next",
    body: <ForPeopleOutlook />,
  },
];

function ProofVersions() {
  const { pick } = useLang();
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const toggle = (id: string) =>
    setOpen((o) => {
      const n = new Set(o);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  return (
    <ol className="relative" data-testid="rh-versions">
      {MILESTONES.map((m, i) => {
        const isOpen = open.has(m.id);
        const next = m.status === "next";
        return (
          <li key={m.id} className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
            <div aria-hidden className="relative">
              <span
                className={`absolute left-1/2 w-0.5 -translate-x-1/2 ${next ? "border-l-2 border-dashed border-teal-200 bg-transparent" : "bg-teal-100"} ${i === 0 ? "top-2" : "top-0"} ${i === MILESTONES.length - 1 ? "h-2" : "bottom-0"}`}
              />
              <span
                className={`absolute top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 ${next ? "border-teal-400 bg-white" : "border-white bg-teal-600"}`}
              />
            </div>
            <div className="min-w-0 pb-6">
              <p className="text-xs font-semibold text-(--lk-accent)">
                {pick(m.date)}
              </p>
              <h3
                className={`font-semibold ${next ? "text-gray-500" : "text-gray-900"}`}
              >
                {pick(m.title)}
              </h3>
              <p className={`mt-1 ${next ? "text-gray-500" : ""}`}>
                <RichText text={pick(m.summary)} />
              </p>
              {m.extra}
              {m.body && (
                <button
                  type="button"
                  onClick={() => toggle(m.id)}
                  aria-expanded={isOpen}
                  className="mt-1.5 text-sm text-(--lk-accent) hover:underline"
                >
                  {isOpen
                    ? pick(["Hide the details ▴", "收起細節 ▴"])
                    : pick(["Show the details ▾", "展開細節 ▾"])}
                </button>
              )}
              {m.body && isOpen && (
                <div className="mt-3 space-y-4 rounded-lg border border-gray-200 bg-white p-4">
                  {m.body}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * The two claims of 20 November 2026 in their authors' own words, side by side: Levent Alpöge's statement
 * (alpo.ge/remark.pdf) and Alessandro Maria Masullo's acknowledgements in his draft "The Music of the Primes" (linked
 * from Vakil's post). Quoted exactly in English; the Chinese is this site's translation.
 */
type OwnQuote = { en: string; zh: string; where: L };
type OwnVoice = {
  name: string;
  stream: L;
  url: string;
  doc: L;
  quotes: OwnQuote[];
};
const OWN_WORDS: OwnVoice[] = [
  {
    name: "Levent Alpöge",
    stream: [
      "The Lean stream only: finished by machine, to be written for people",
      "只有 Lean 這條流：機器完成了，還要寫給人看",
    ],
    url: "https://alpo.ge/remark.pdf",
    doc: ["statement, alpo.ge/remark.pdf", "聲明，alpo.ge/remark.pdf"],
    quotes: [
      {
        en: "I had us on the line of combining two quite different ideas present in a toy setting, one of which was already new and shocking … I guided us to the right situation analogous to that toy setting, and then Claude began to leave me in awe.",
        zh: "我讓我們走上把一個玩具情境裡兩個很不一樣的想法結合起來的路，其中一個本身就已經新穎得令人震驚……我把我們帶到與那個玩具情境相應的正確情境，接著 Claude 開始讓我驚嘆。",
        where: ["page 1", "第 1 頁"],
      },
      {
        en: "While its formalization is finished and it is routine to produce a huge, unreadable document containing sufficient detail, in my view of my path I have just taken a step. I intend to do my best to understand and impart understanding of this argument and its certain simplifications, to speak about it, to write it properly.",
        zh: "雖然形式化已經完成，要產出一份細節足夠、篇幅龐大、讀不下去的文件也只是例行公事，但在我看來，在自己的路上我才剛踏出一步。我打算盡力理解這個論證和它必然會有的簡化，也讓別人理解它；去講它，好好地把它寫出來。",
        where: ["page 1", "第 1 頁"],
      },
      {
        en: "It being obviously inappropriate to attempt to post some massive unreadable travesty of “slop”, I decided to only present Lean.",
        zh: "貼出一大份讀不下去、粗製濫造的東西（slop）顯然不妥，所以我決定只公開 Lean。",
        where: ["page 2", "第 2 頁"],
      },
    ],
  },
  {
    name: "Alessandro Maria Masullo",
    stream: [
      "The natural-language stream only: written by hand, not yet checked by machine",
      "只有自然語言這條流：人親手寫成，還沒經過機器檢查",
    ],
    url: "https://math216.wordpress.com/wp-content/uploads/2026/11/the-music-of-the-primes.pdf",
    doc: [
      "draft “The Music of the Primes”, Acknowledgements",
      "草稿《The Music of the Primes》致謝",
    ],
    quotes: [
      {
        en: "This work started off when the author was nearing the end of his first year as a Graduate Student at Stanford under Brian Conrad. It took nearly 12 years to assemble.",
        zh: "這項工作開始於作者在史丹佛跟隨 Brian Conrad、研究生第一年即將結束的時候。它花了將近 12 年才組裝完成。",
        where: ["p. 6 of the PDF", "PDF 第 6 頁"],
      },
      {
        en: "Brian Conrad and I are aware of several glitches here and there that I was in the process of addressing on the way to completing the typewriting. The ideas are however all here, and many of the chapters are already fairly stable.",
        zh: "Brian Conrad 和我知道這裡那裡有幾處小毛病，我正在完成打字稿的路上處理它們。不過想法全都在這裡了，許多章節也已經相當穩定。",
        where: ["p. 6 of the PDF", "PDF 第 6 頁"],
      },
      {
        en: "If any message at all this work is meant to send to the mathematician who feels discouraged by the pace and tone of the current climate, it is this: we are still here. We are very much alive. We are not going anywhere.",
        zh: "如果這份工作要對那些被當前氛圍的步調與語氣弄得灰心的數學家傳達什麼訊息，那就是：我們還在這裡。我們還活得好好的。我們哪裡也不去。",
        where: ["p. 6 of the PDF", "PDF 第 6 頁"],
      },
    ],
  },
];

/** Two columns, one per claim: each author's own words, and the one stream each claim has. */
function InTheirOwnWords() {
  const { pick, lang } = useLang();
  return (
    <div data-testid="rh-own-words">
      <p className="mb-3 text-sm text-gray-600">
        <RichText
          text={pick([
            "The two claims of the same day, each in its author's words, are mirror images: one has a finished Lean proof and owes the argument written for people; the other is a 940-page argument written by hand over twelve years, with known glitches, and no Lean.",
            "同一天的兩份宣稱，用作者自己的話來看，正好互為鏡像：一份有完成的 Lean 證明，還欠著寫給人看的論證；另一份是花了十二年親手寫成的 940 頁論證，作者自己知道有些小毛病，而且沒有 Lean。",
          ])}
        />
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {OWN_WORDS.map((v) => (
          <div key={v.name} className="space-y-3">
            <div>
              <p className="font-semibold text-gray-900">{v.name}</p>
              <p className="text-xs text-(--lk-accent)">{pick(v.stream)}</p>
            </div>
            {v.quotes.map((q) => (
              <blockquote
                key={q.en.slice(0, 24)}
                className="border-l-4 border-teal-200 pl-3 text-[15px] leading-relaxed text-gray-800"
              >
                {lang === "en" ? (
                  <p lang="en">“{q.en}”</p>
                ) : (
                  <>
                    <p>「{q.zh}」</p>
                    <p lang="en" className="mt-1 text-xs text-gray-500">
                      “{q.en}”
                    </p>
                  </>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  — {v.name}, {pick(v.doc)} ({pick(q.where)}){" "}
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-(--lk-accent) hover:underline"
                  >
                    ↗
                  </a>
                </p>
              </blockquote>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-gray-500">
        {pick([
          "Quoted exactly from the documents as published on 20 November 2026 (Alpöge's statement is the file whose checksum the community re-check repository records; Masullo's draft is the one linked from Ravi Vakil's announcement); the Chinese is this site's translation. As of 22 November 2026 Alpöge's Lean proof is certified by the Lean and Mathlib communities (21 November 2026), but neither claim's mathematics is accepted by the wider mathematical community.",
          "一字不改地引自 2026 年 11 月 20 日公開的文件（Alpöge 的聲明即社群複查倉庫記錄了雜湊值的那個檔案；Masullo 的草稿即 Ravi Vakil 公告中連結的那份）；中文為本站翻譯。截至 2026 年 11 月 22 日，Alpöge 的 Lean 證明已由 Lean 與 Mathlib 社群認證（2026 年 11 月 21 日），但兩份宣稱的數學都還沒有被更廣泛的數學界接受。",
        ])}
      </p>
    </div>
  );
}

/** One person beside a timeline entry: a round photo with its credit (author · licence · Commons), or the initials. */
function FaceCard({ f }: { f: Face }) {
  const { pick } = useLang();
  const words = f.name.split(" ");
  const cls = "h-16 w-16 rounded-full";
  return (
    <figure className="w-[6.5rem] text-center" data-testid="rh-face">
      {f.photo ? (
        <img
          src={`${import.meta.env.BASE_URL}${f.photo.src}`}
          alt={f.name}
          width={64}
          height={64}
          loading="lazy"
          className={`${cls} mx-auto bg-gray-200 object-cover`}
        />
      ) : (
        <span
          className={`${cls} mx-auto flex items-center justify-center bg-teal-600 text-base font-semibold text-white`}
          aria-hidden
        >
          {words[0][0] + words[words.length - 1][0]}
        </span>
      )}
      <figcaption className="mt-1 text-[11px] leading-tight">
        <span className="block font-medium text-gray-800">{f.name}</span>
        {f.photo && (
          <span className="mt-0.5 block text-[10px] text-gray-500">
            {pick(["Photo: ", "照片："])}
            <a
              href={f.photo.file}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              {f.photo.author}
            </a>
            {" · "}
            <a
              href={f.photo.licenceUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              {f.photo.licence}
            </a>
            {" · "}
            <a
              href={f.photo.file}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Wikimedia Commons
            </a>
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function Timeline() {
  const { pick } = useLang();
  return (
    <div>
      <ul
        className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600"
        aria-label={pick(["Legend", "圖例"])}
      >
        {(Object.keys(KIND) as Kind[]).map((k) => (
          <li key={k} className="flex items-center gap-1.5">
            <span
              aria-hidden
              className={`h-2.5 w-2.5 rounded-full ${KIND[k].dot}`}
            />
            {pick(KIND[k].legend)}
          </li>
        ))}
      </ul>
      {/* three columns on wide screens: the people | the timeline (line and dot) | year and text; on phones the
          people sit above the text and there is no side line */}
      <ol className="relative" data-testid="rh-timeline">
        {EVENTS.map((e, i) => (
          <li
            key={e.year + e.kind}
            className="grid grid-cols-1 gap-2 sm:grid-cols-[13rem_1.75rem_minmax(0,1fr)] sm:gap-0"
          >
            <div className="flex shrink-0 gap-2 sm:justify-end sm:pr-3 sm:pb-6">
              {e.faces.map((f) => (
                <FaceCard key={f.name} f={f} />
              ))}
            </div>
            <div aria-hidden className="relative hidden sm:block">
              <span
                className={`absolute left-1/2 w-0.5 -translate-x-1/2 bg-teal-100 ${i === 0 ? "top-2" : "top-0"} ${i === EVENTS.length - 1 ? "h-2" : "bottom-0"}`}
              />
              <span
                className={`absolute top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white ${KIND[e.kind].dot}`}
              />
            </div>
            <div className="min-w-0 pb-6">
              <p className="text-xs font-semibold text-(--lk-accent)">
                {e.year}
              </p>
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900">
                  <RichText text={pick(e.who)} />
                </h3>
                <p className="mt-1">
                  <RichText text={pick(e.said)} />
                </p>
                <span
                  className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] ring-1 ${KIND[e.kind].chip}`}
                >
                  {pick(e.chip)}
                </span>
                {e.clips && (
                  <div className="mt-1.5">
                    <Watch clips={e.clips} />
                  </div>
                )}
                {e.kind === "sceptic" && (
                  <span className="ml-3 text-sm">
                    <SiteLink
                      to={["concept", "views", "sceptic"]}
                      label={[
                        "The sceptic's case, point by point",
                        "懷疑者的論點，逐點看",
                      ]}
                    />
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function RhConcept({ section }: { section: string | null }) {
  const { pick } = useLang();
  return (
    <Page
      id={PAGE}
      sections={SECTIONS}
      focus={section}
      title={["AI + human: the Riemann case", "AI + 人：黎曼猜想的案例"]}
      intro={[
        "On 20 November 2026 a claimed proof of the Riemann hypothesis arrived as 17 million lines of Lean, written with an AI. On the same day an all-human proposal for the generalized version was announced, and readers using AI reported problems in it within hours. Together they show how a proof made by people and machines is built, what each side is good for, and what no checker can settle. This page draws the architecture, from a beginner's picture to the research questions. As of 22 November 2026 the Lean proof is " +
          "certified by the Lean and Mathlib communities (21 November 2026), but its mathematics is still being digested; the all-human proposal is not accepted. Since then (as of 27 November) the Lean proof has been refactored into 76,000 lines, and the all-human proposal's main step has been shown in Lean to be as strong as what it sets out to prove. On 30 November the Clay Mathematics Institute's president said it has labeled RH \"active\" rather than settled: a Lean certificate speaks to correctness, but the Millennium Prize still requires established publication, a two-year wait, and expert human understanding. In December the first expository papers, compressed roadmaps and reading guides appeared (though the community tracker still answers \"No\" to whether we understand the proof), while a new wave of AI-assisted Lean proofs (including a 7 December drop of 41 number-theory statements in obfuscated code) sparked a sharp debate over transparency and scientific norms (as of 19 December 2026). This page explains the process, not a verdict on the mathematics.",
        "2026 年 11 月 20 日，一個宣稱的黎曼猜想證明以 1700 萬行 Lean 的形式出現，是與 AI 合作寫成的。同一天，另一份完全由人寫的推廣版證明提案公布，而借助 AI 的讀者在幾小時內就回報了其中的問題。兩件事放在一起，正好說明人與機器合作的證明怎麼搭起來、各自擅長什麼，以及有什麼是任何檢查器都無法判定的。本頁把整個架構畫出來，從初學者看得懂的圖一路到研究層級的問題。截至 2026 年 11 月 22 日，那份 Lean 證明已由 Lean 與 Mathlib 社群認證（2026 年 11 月 21 日），但其中的數學仍在消化中；完全由人寫的提案則尚未被接受。在那之後（截至 11 月 27 日），Lean 證明被重構成 7.6 萬行，而那份完全由人寫的提案，其主要步驟已在 Lean 中被證明和它要證的結論一樣強。11 月 30 日，克雷數學研究所所長表示已將 RH 標為「進行中」而非「已解決」：Lean 認證關乎正確性，但千禧年大獎仍要求正式發表、等待兩年，並獲得專家的理解與接受。到了 12 月，第一批解說論文、壓縮路線圖與閱讀指南陸續出現（不過社群追蹤站對「我們理解這份證明了嗎」仍回答「No」）；同時，新一波 AI 協助的 Lean 證明（包括 12 月 7 日以混淆程式碼丟出的 41 條數論陳述）也點燃了關於透明公開與科學規範的激烈爭論（截至 2026 年 12 月 19 日）。本頁說明的是過程，不是對這些數學的判決。",
      ]}
    >
      {/* ------------------------------------------------------------------------------------------------ 1 */}
      <Section page={PAGE} id="picture" n={1} title={SECTIONS[0].title}>
        <CardTabs
          testid="rh-picture-tabs"
          tabs={[
            {
              id: "zeros",
              label: ["Where the zeros are", "零點在哪裡"],
              body: (
                <>
                  <P
                    t={[
                      "A function has infinitely many zeros in a narrow strip, and the claim is that every one of them sits on the strip's middle line. Watch them appear:",
                      "一個函數在一條窄帶裡有無窮多個零點，而這個猜想說：每一個都剛好落在窄帶的中線上。看它們一個個出現：",
                    ]}
                  />
                  <Figure
                    caption={[
                      "Left: the first ten non-trivial zeros, all on the dashed line. Right: how far computers have checked. Every zero up to height $3 \\cdot 10^{12}$ (about 12 trillion of them) is on the line, and infinitely many lie above.",
                      "左：前十個非平凡零點，全在虛線上。右：電腦檢查到多高。高度 $3 \\cdot 10^{12}$ 以下的每個零點（大約 12 兆個）都在線上，而上面還有無窮多個。",
                    ]}
                  >
                    <CriticalStrip />
                  </Figure>
                  <P
                    t={[
                      "In detail: Riemann's zeta function starts as $\\zeta(s) = 1 + 1/2^s + 1/3^s + \\dots$ and extends to almost every complex number $s$ (all but $s = 1$, a pole). It is zero at $-2, -4, -6, \\dots$ (the *trivial* zeros). All its other zeros lie in the *critical strip* $0 < \\mathrm{Re}(s) < 1$. The **Riemann hypothesis** (RH, 1859) says they all lie exactly on the middle line, $\\mathrm{Re}(s) = 1/2$. Why care? The positions of the zeros control how evenly the prime numbers are spread out; RH is the strongest form of that control.",
                      "細節是這樣：黎曼 zeta 函數一開始是 $\\zeta(s) = 1 + 1/2^s + 1/3^s + \\dots$，可以延拓到幾乎所有複數 $s$（只有 $s = 1$ 是極點）。它在 $-2, -4, -6, \\dots$ 等於零（*平凡* 零點）。其他零點都落在 *臨界帶* $0 < \\mathrm{Re}(s) < 1$ 裡。**黎曼猜想**（RH，1859）說：它們全都剛好落在正中間那條線 $\\mathrm{Re}(s) = 1/2$ 上。為什麼重要？零點的位置控制質數分布得有多均勻；RH 是這種控制最強的形式。",
                    ]}
                  />
                  <Callout
                    kind="warn"
                    title={[
                      "12 trillion zeros are evidence, not proof",
                      "12 兆個零點是證據，不是證明",
                    ]}
                  >
                    <P
                      t={[
                        "Checking is finite; the zeros are infinite. And number theory has famous statements that held for every case anyone computed, yet are false. Littlewood proved in 1914 that $\\pi(x) < \\mathrm{li}(x)$ fails infinitely often, though it holds for every $x$ ever computed. The Mertens conjecture was disproved in 1985 by Odlyzko and te Riele, and still no explicit counterexample is known. Numbers make RH very believable; only a proof makes it a theorem.",
                        "檢查是有限的；零點是無限的。而數論裡有著名的陳述，對每個算過的例子都成立，卻是錯的。Littlewood 在 1914 年證明 $\\pi(x) < \\mathrm{li}(x)$ 會無窮多次不成立，儘管對每個算過的 $x$ 都成立。Mertens 猜想在 1985 年被 Odlyzko 與 te Riele 否證，至今仍找不到一個明確的反例。數據讓 RH 非常可信；只有證明才能讓它成為定理。",
                      ]}
                    />
                  </Callout>
                </>
              ),
            },
            {
              id: "primes",
              label: ["Why ζ knows the primes", "為什麼 ζ 知道質數"],
              body: (
                <>
                  <P
                    t={[
                      "**Why does a function of complex numbers know the primes?** Write $s = \\sigma + it$. Then $n^{-s} = n^{-\\sigma} e^{-it \\ln n}$: as $t$ grows, the term for $n$ is an arrow spinning at its own speed, $\\ln n$, so the imaginary part gives every integer a frequency. Take a close relative of $\\zeta$, its log-derivative $-\\zeta'/\\zeta(s) = \\sum \\Lambda(n)\\, n^{-s}$, whose coefficient $\\Lambda(n)$ is $\\ln p$ when $n$ is a power of a prime $p$ and $0$ otherwise. Walk up the vertical line $\\sigma = 3/2$, counter-rotate at a speed $u$ and average: every arrow still spinning cancels out, and only the one with speed exactly $u$ survives. Step by step:",
                      "**為什麼一個複數的函數會知道質數？** 把 $s$ 寫成 $\\sigma + it$。那麼 $n^{-s} = n^{-\\sigma} e^{-it \\ln n}$：隨著 $t$ 變大，$n$ 這一項是一支以自己的速度 $\\ln n$ 旋轉的箭頭，所以虛部給了每個整數一個頻率。取 $\\zeta$ 的一個近親，它的對數導數 $-\\zeta'/\\zeta(s) = \\sum \\Lambda(n)\\, n^{-s}$，其中係數 $\\Lambda(n)$ 在 $n$ 是質數 $p$ 的冪時等於 $\\ln p$，否則為 $0$。沿著直線 $\\sigma = 3/2$ 往上走，以速度 $u$ 反向旋轉再取平均：還在轉的箭頭都互相抵消，只有速度剛好是 $u$ 的那一支留下來。一步一步看：",
                    ]}
                  />
                  <Figure
                    caption={[
                      "Step through it. Everything is computed live from the series: the arrows, their sum, and the exact average. By the last step, knowing $\\zeta$ along one vertical line is, in effect, owning a table of primes.",
                      "一步一步看。所有東西都直接從級數即時算出：箭頭、它們的和，以及精確的平均值。到最後一步，知道 $\\zeta$ 在一條直線上的值，實際上就等於擁有一張質數表。",
                    ]}
                  >
                    <SpinningPrimes />
                  </Figure>
                  <P
                    t={[
                      "Turn the picture around and the zeros appear. Riemann's explicit formula writes the prime count as a smooth main term plus one wave for each pair of zeros $\\beta \\pm i\\gamma$: the height $\\gamma$ sets the wave's frequency, and the real part $\\beta$ sets how fast its size grows, like $x^{\\beta}$. So **the primes are the frequencies of ζ, and the zeros of ζ are the frequencies of the primes.** RH says every $\\beta$ is $1/2$: no wave grows faster than $\\sqrt{x}$. Since zeros on that line do exist, no smaller error is possible.",
                      "把這張圖反過來看，零點就出現了。黎曼的顯式公式把質數的計數寫成一個平滑的主項，加上每一對零點 $\\beta \\pm i\\gamma$ 各貢獻的一列波：高度 $\\gamma$ 決定波的頻率，實部 $\\beta$ 決定波長大的速度，像 $x^{\\beta}$ 那樣。所以**質數是 ζ 的頻率，而 ζ 的零點是質數的頻率。** RH 說每個 $\\beta$ 都是 $1/2$：沒有一列波長得比 $\\sqrt{x}$ 快。而那條線上確實有零點，所以誤差不可能再更小。",
                    ]}
                  />
                </>
              ),
            },
          ]}
        />
        <Sources
          items={[
            {
              label:
                "Platt & Trudgian, The Riemann hypothesis is true up to 3·10¹² (arXiv 2004.09765)",
              url: "https://arxiv.org/abs/2004.09765",
            },
            {
              label: "Clay Mathematics Institute: the Riemann hypothesis",
              url: "https://www.claymath.org/millennium/riemann-hypothesis/",
            },
            {
              label:
                "Meditation Math, So what is the Riemann hypothesis, and how was it solved? (in Mandarin, YouTube, 29 Nov 2026): the spinning-arrow and zeros-as-waves pictures this section follows",
              url: "https://www.youtube.com/watch?v=oFX1JteHx5E",
            },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 2 */}
      <Section page={PAGE} id="architecture" n={2} title={SECTIONS[1].title}>
        <P
          t={[
            "Three views of the same proof, one per tab: who does what, how far people have digested it, and how it has changed since it was published.",
            "同一份證明的三個角度，一個分頁一個：誰做什麼、人消化到什麼程度，以及它公開以來怎麼變。",
          ]}
        />
        <CardTabs
          testid="rh-architecture-tabs"
          tabs={[
            {
              id: "roles",
              label: ["Who does what", "誰做什麼"],
              body: (
                <>
                  <P
                    t={[
                      "Think of it as an assembly line with two lanes: people at both ends, machines in the middle. Step through it:",
                      "把它想成一條有兩條跑道的生產線：人在兩端，機器在中間。一步一步看：",
                    ]}
                  />
                  <Figure
                    caption={[
                      "The work travels from people to machines and back. The two ends (choosing the question and writing the statement; digesting and explaining) are people's; the middle (search, and three of the four gates) is machines'.",
                      "工作從人流到機器，再流回人。兩端（選題與寫陳述；消化與解說）屬於人；中間（搜尋，以及四道關卡中的三道）屬於機器。",
                    ]}
                  >
                    <ProofArchitecture />
                  </Figure>
                  <P
                    t={[
                      "The case: Levent Alpöge, a mathematician at Anthropic, posted a short note on 20 November 2026 saying that he and Claude had proved RH and GRH for Dirichlet *L*-functions, with the proof in Lean. A community repository re-checked it from scratch, and on 21 November 2026 the Lean and Mathlib communities certified the statement and the proof. Stage by stage, here is who does what:",
                      "案例：Anthropic 的數學家 Levent Alpöge 在 2026 年 11 月 20 日發布一份簡短說明，表示他與 Claude 證明了 RH 以及 Dirichlet *L* 函數的 GRH，證明以 Lean 寫成。社群的一個儲存庫從頭重驗了它，2026 年 11 月 21 日 Lean 與 Mathlib 社群認證了陳述與證明。逐階段來看誰做什麼：",
                    ]}
                  />
                  <Table
                    head={[
                      ["Stage", "階段"],
                      ["Where people are irreplaceable", "人無法取代的地方"],
                      [
                        "Where machines are irreplaceable",
                        "機器無法取代的地方",
                      ],
                    ]}
                    rows={[
                      [
                        ["Statement", "陳述"],
                        [
                          "Deciding that the Lean says what Riemann meant",
                          "判斷 Lean 說的就是黎曼的意思",
                        ],
                        [
                          "Nothing: a typechecker cannot know your intention",
                          "沒有：型別檢查器無法知道你的意圖",
                        ],
                      ],
                      [
                        ["Search", "搜尋"],
                        [
                          "Choosing directions, splitting, knowing when to stop",
                          "選方向、拆問題、知道何時停",
                        ],
                        [
                          "Trying millions of steps; producing an artefact no team could type",
                          "嘗試上百萬步；產出任何團隊都打不完的成品",
                        ],
                      ],
                      [
                        ["Gates", "關卡"],
                        [
                          "Q1, and deciding what the check may trust",
                          "Q1，以及決定檢查可以信任什麼",
                        ],
                        [
                          "Q2–Q4: replaying every step exactly, again and again, on independent kernels",
                          "Q2–Q4：在獨立核心上精確地、一再地重播每一步",
                        ],
                      ],
                      [
                        ["Digestion", "消化"],
                        [
                          "Finding the idea, judging what is new and what it is for",
                          "找出想法，判斷新在哪裡、有什麼用",
                        ],
                        [
                          "Re-checking every shortened or rewritten piece for free",
                          "免費重驗每一段縮短或改寫過的內容",
                        ],
                      ],
                    ]}
                  />
                  <Sources
                    items={[
                      {
                        label: "L. Alpöge, the note (alpo.ge)",
                        url: "https://alpo.ge/remark.pdf",
                      },
                      {
                        label:
                          "leanprover-community/riemann-hypothesis (the re-check)",
                        url: "https://github.com/leanprover-community/riemann-hypothesis",
                      },
                      {
                        label:
                          "Lean and Mathlib communities, joint statement: the Riemann hypothesis (21 Nov 2026)",
                        url: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
                      },
                      {
                        label:
                          "A. Sutherland, an independent build and check of the proof (MIT, updated 22 Nov 2026)",
                        url: "https://math.mit.edu/~drew/grh/",
                      },
                      {
                        label:
                          'K. Buzzard, "...and the proof is checked in Lean" (Xena, 12 Nov 2026)',
                        url: "https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/",
                      },
                      {
                        label:
                          "Scientific American: Anthropic mathematician claims to prove Riemann hypothesis (20 Nov 2026)",
                        url: "https://www.scientificamerican.com/article/anthropic-mathematician-claims-to-prove-riemann-hypothesis-most-famous-problem-in-all-of-math/",
                      },
                    ]}
                  />
                </>
              ),
            },
            {
              id: "digested",
              label: ["How digested is it?", "消化到什麼程度？"],
              body: (
                <>
                  <P
                    t={[
                      "Checked by a machine and understood by people are two different ladders, and a result can be high on one and low on the other.",
                      "被機器檢查與被人理解是兩把不同的梯子，一個結果可能在一把爬得很高，在另一把才剛起步。",
                    ]}
                  />
                  <Figure
                    caption={[
                      "Machine-checked is one axis; digested is another. A result can be far along the first and barely started on the second.",
                      "被機器檢查是一條軸；被消化是另一條。一個結果可能在第一條走得很遠，第二條才剛開始。",
                    ]}
                  >
                    <DigestionLadder />
                  </Figure>
                  <P
                    t={[
                      'On 20 November 2026 Terence Tao listed three new results "in decreasing order of how \\"digested\\" the results currently are": an Euler blowup (a human-readable proof, also formalized in Lean), a Navier–Stokes blowup ("technically human-readable", with a Lean formalization, but needing a proper, professionally written proof), and Alpöge\'s GRH, "an (enormous) Lean-only proof". He gives no verdict on correctness, and expects "the digestion process will take some time".',
                      "陶哲軒在 2026 年 11 月 20 日把三個新結果「依目前被『消化』的程度由高到低」排列：Euler 爆破（有人可讀的證明，也已在 Lean 中形式化）、Navier–Stokes 爆破（「技術上人可讀」，有 Lean 形式化，但還需要一份正式、專業寫成的證明），以及 Alpöge 的 GRH：「一個（巨大的）只有 Lean 的證明」。他沒有對正確性下判斷，並預期「消化的過程需要一些時間」。",
                    ]}
                  />
                  <Sub t={["Since then", "此後"]} />
                  <P
                    t={[
                      '**23 November: a first look at the strategy.** Speaking on Numberphile after talking with Michael Rubinstein, Jon Keating (Oxford) gave an accessible picture of how the Alpöge–Claude proof appears to work. Rather than attacking the zeros directly, it works on the prime-counting side (bounding smoothed sums of the von Mangoldt function $\\Lambda(n)$), using a strategy that goes back to Chebyshev (1850). Chebyshev used the binomial coefficient $\\binom{2n}{n} \\le 4^n$, an integer whose size and prime factors are both tractable, to get within a constant factor of the prime number theorem; Alpöge and Claude replace it with a far more elaborate, optimized construction built from **lattices and theta sums**, tight enough to establish the $x^{1/2+\\varepsilon}$ bound for RH and GRH for Dirichlet *L*-functions (while broader *L*-function conjectures such as the Birch and Swinnerton-Dyer conjecture remain open). Keating calls the construction "completely in awe and in wonderment", and says his first reaction was "pure excitement": "I want to understand the ideas … and whether I can then use those ideas in other things."',
                      "**11 月 23 日：初窺證明策略。** 在與 Michael Rubinstein 交流後，Jon Keating（牛津大學）在 Numberphile 上勾勒出 Alpöge 與 Claude 的證明大致如何運作。它不是直接從零點下手，而是從計算質數那一側切入（為平滑化後的 von Mangoldt 函數 $\\Lambda(n)$ 求和找上界），採用一條可追溯至 Chebyshev（1850）的策略。Chebyshev 利用二項式係數 $\\binom{2n}{n} \\le 4^n$ 這個大小可控制、質因數分解又清楚的整數，逼近到離質數定理只差一個常數倍；Alpöge 與 Claude 則把它換成一套複雜得多、由**格（lattices）與 theta 和（theta sums）**最佳化出來的構造，精準到足以給出 RH 以及 Dirichlet *L* 函數 GRH 所需的 $x^{1/2+\\varepsilon}$ 界（而更廣泛的 *L* 函數猜想，例如 Birch–Swinnerton-Dyer 猜想，仍未解決）。Keating 看著這套構造表示「完全陷入敬畏與驚嘆」，並說自己的第一反應是「純粹的興奮」：「我想理解這些想法……看看能不能把它們用到其他我感興趣的問題上。」（中文為本站翻譯。）",
                    ]}
                  />
                  <Watch
                    clips={[
                      {
                        label: [
                          "Chebyshev's prime-sum idea",
                          "Chebyshev 的質數求和思路",
                        ],
                        id: KEATING,
                        at: 394,
                      },
                      {
                        label: ["lattices and theta sums", "格與 theta 和"],
                        id: KEATING,
                        at: 865,
                      },
                      {
                        label: ["in awe and in wonderment", "敬畏與驚嘆"],
                        id: KEATING,
                        at: 986,
                      },
                      {
                        label: [
                          "pure excitement: want to understand",
                          "純粹的興奮：想看懂",
                        ],
                        id: KEATING,
                        at: 1548,
                      },
                    ]}
                  />
                  <P
                    t={[
                      '**27 November: the first rungs.** The first rungs of digestion have been climbed. James Maynard (Oxford, Fields Medal 2022, a specialist in primes) said on Numberphile on 27 November 2026 that he is "confident that it\'s been done". The proof combines "very deep algebraic and arithmetic ideas" with "very serious analytic ingredients", as he had always expected a proof would. Inside it he found a "remarkably simple", more concrete new proof of Deligne\'s theorem (the Riemann hypothesis part of the Weil conjectures, RH\'s analogue over finite fields), something "various mathematicians had tried quite hard to produce". To him it "seems to be much more on the extraordinary end": "no one was really close to this". He expects to understand the whole proof "maybe in a year\'s time, maybe it\'ll take me two years".',
                      "**11 月 27 日：頭幾階。** 消化的頭幾階已經有人爬上去了。James Maynard（牛津大學，2022 年菲爾茲獎，專研質數）2026 年 11 月 27 日在 Numberphile 上說，他「有信心這已經完成了」。這個證明結合了「非常深的代數與算術想法」和「非常紮實的分析成分」，正如他一直預期的那樣。他在裡面發現一個「出奇簡單」、更具體的 Deligne 定理新證明（Weil 猜想中的黎曼猜想部分，也就是 RH 在有限域上的類比），這是「好幾位數學家都很努力想做出來」的東西。他覺得這「更接近非凡的那一端」：「沒有人真的接近這個」。他預期自己能理解整個證明，「也許一年，也許要兩年」。（中文為本站翻譯。）",
                    ]}
                  />
                  <Watch
                    clips={[
                      {
                        label: ["confident it has been done", "有信心已經完成"],
                        id: MAYNARD,
                        at: 228,
                      },
                      {
                        label: [
                          "the new proof of Deligne's theorem",
                          "Deligne 定理的新證明",
                        ],
                        id: MAYNARD,
                        at: 314,
                      },
                      {
                        label: ["no one was close", "沒有人接近"],
                        id: MAYNARD,
                        at: 384,
                      },
                      {
                        label: ["a year or two", "一兩年"],
                        id: MAYNARD,
                        at: 802,
                      },
                    ]}
                  />
                  <P
                    t={[
                      '**1 December: the ladder before Congress.** On 1 December 2026 Tao testified to the US House Science Committee\'s Subcommittee on Research and Technology. His written testimony names none of the three results, but describes the gap between the two ladders as the problem of the moment: "the answers flood in first, but the understanding of where these answers came from, how they connect with the rest of the subject, and which promising new directions they open up, is now lagging behind significantly." He asks for more people "with the training and talent to explain, audit, and control AI systems". The AI-native mathematics page quotes it at more length.',
                      "**12 月 1 日：這把梯子到了國會。** 2026 年 12 月 1 日，陶哲軒在美國眾議院科學、太空與科技委員會的研究與科技小組委員會作證。他的書面證詞沒有點名這三個結果中的任何一個，卻把兩把梯子之間的落差說成當下的問題：「答案先湧進來，但對這些答案從何而來、如何與這門學科的其他部分相連、又開啟了哪些有希望的新方向的理解，現在明顯落後。」他呼籲培養更多「具備解釋、稽核與控制 AI 系統之訓練與才能」的人。AI 原生數學頁有更完整的引述。",
                    ]}
                  />
                  <P
                    t={[
                      '**1–8 December: the first digestion papers and reading guides.** Four efforts begin turning the formal proof into human-readable structure: **Leonidas Askianakis** (Stanford, 1 Dec, [arXiv:2612.00887](https://arxiv.org/abs/2612.00887)) audits 58 key inferences in the Lean proof and finds all 58 draw on pre-existing documented techniques (48 single prior arguments, 7 combinations of earlier techniques); **William D. Banks** (University of Missouri, 5 Dec, [arXiv:2612.09198](https://arxiv.org/abs/2612.09198)) writes an expository breakdown of the analytic reductions, twisted lattices, theta lifts and Theorems A–C in classical language (verifying the outer setup and assembly by hand while using AI to read the middle layers); **Ziheng Zhou, Demetri Terzopoulos and Ying Nian Wu** (UCLA, 8 Dec, [arXiv:2612.13303](https://arxiv.org/abs/2612.13303)) frame understanding as rate–distortion compression for a mathematics graduate student, compressing the compact Lean proof (~71,000 lines, ~29,836 declarations) into 113 theorem units and a 7-box Proof Roadmap, cross-checked by rebuilding each unit in Lean (catching 32 minor naming and documentation discrepancies); and **Bartosz Naskręcki** (Adam Mickiewicz University, Poznań) builds [nasqret/riemann-rev](https://github.com/nasqret/riemann-rev), an open-source status dashboard, architectural guide (`proof-guide.pdf`) and line-linked reading handout. Tracking all of them, the community site [Do we understand the Riemann Hypothesis proof yet?](https://doweunderstandtheriemannhypothesisproofyet.com/) still answers **No** as of 19 December 2026.',
                      "**12 月 1–8 日：第一批消化論文與閱讀指南。** 四項工作開始把形式化證明轉成人可讀的結構：**Leonidas Askianakis**（史丹佛，12 月 1 日，[arXiv:2612.00887](https://arxiv.org/abs/2612.00887)）稽核了 Lean 證明裡的 58 個關鍵推論，發現全數都運用了既有文獻記錄過的技術（48 個對應單一既有論證，7 個來自既有技術的組合）；**William D. Banks**（密蘇里大學，12 月 5 日，[arXiv:2612.09198](https://arxiv.org/abs/2612.09198)）用古典語言撰寫解析化約、扭轉格、theta lift 與定理 A–C 的解說論文（外層架構與最後組裝由人手驗，中層細節借助 AI 閱讀）；**Ziheng Zhou、Demetri Terzopoulos 與 Ying Nian Wu**（UCLA，12 月 8 日，[arXiv:2612.13303](https://arxiv.org/abs/2612.13303)）把理解視為針對數學研究生的率失真壓縮問題，將精簡版 Lean 證明（約 7.1 萬行、約 29,836 個宣告）壓縮為 113 個定理單元與一張 7 格證明路線圖，並透過在 Lean 中重建每個單元交叉驗證（抓出 32 處輕微的命名與文件落差）；**Bartosz Naskręcki**（波茲南亞當密茨凱維奇大學）則建立 [nasqret/riemann-rev](https://github.com/nasqret/riemann-rev)，提供開源狀態儀表板、架構指南（`proof-guide.pdf`）與逐行對應的閱讀講義。彙整這些進度的社群網站 [Do we understand the Riemann Hypothesis proof yet?](https://doweunderstandtheriemannhypothesisproofyet.com/)，截至 2026 年 12 月 19 日的答案仍是 **No**。",
                    ]}
                  />
                  <P
                    t={[
                      '**10–15 December: digestion as its own craft.** On 10 December the [**SAIR Foundation**](https://sair.foundation) (chaired by Terence Tao) opens registration for Season 1 of its [Understanding Challenge](https://github.com/SAIRcompetition/understanding-challenge-season1) ("Why It\'s True, What Comes Next"), a competition rewarding human exposition, core insight and new questions over raw proof generation, directly addressing "proof indigestion". On 14 December **Terence Tao** posts a 35-page "motivated explanation" ([arXiv:2612.21477](https://arxiv.org/abs/2612.21477)) of Anthropic\'s 2 December release: a 5-page AI-generated counterexample (with a ~3,700-line Lean 4 proof in [anthropics/formal-math](https://github.com/anthropics/formal-math), passing Lean\'s kernel and `nanoda` under standard axioms) to the invariant subspace problem on separable infinite-dimensional complex Hilbert spaces. Tao\'s paper reconstructs the intuition, strategic choices and "forks in the road" omitted from the dense AI proof.',
                      "**12 月 10–15 日：消化成為一門專門工作。** 12 月 10 日，由陶哲軒擔任理事會主席的 [**SAIR 基金會**](https://sair.foundation) 開放第一季「[理解挑戰賽](https://github.com/SAIRcompetition/understanding-challenge-season1)」（Why It's True, What Comes Next）報名：這項比賽獎勵人類的解說、核心洞見與新問題，而非單純的產出證明，直接回應「證明消化不良」。12 月 14 日，**陶哲軒**發表一篇 35 頁的「動機解說」（[arXiv:2612.21477](https://arxiv.org/abs/2612.21477)），解讀 Anthropic 12 月 2 日公布的成果：一份 5 頁的 AI 生成反例（附收於 [anthropics/formal-math](https://github.com/anthropics/formal-math)、約 3,700 行的 Lean 4 證明，在標準公理下通過 Lean 核心與 `nanoda`），對可分無窮維複希爾伯特空間上的不變子空間問題給出否定解。陶哲軒的論文重建了這份密集的 AI 證明所略去的直覺、策略選擇與「岔路口」。",
                    ]}
                  />
                  <Sources
                    items={[
                      {
                        label:
                          "T. Tao, Unforced Euler singularity, unforced Navier–Stokes singularity, and the generalized Riemann hypothesis (20 Nov 2026)",
                        url: "https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/",
                      },
                      {
                        label:
                          'Numberphile, "How did they crack the Riemann Hypothesis?", with Jon Keating (YouTube, 23 Nov 2026)',
                        url: "https://www.youtube.com/watch?v=PjGlt3y-Nco",
                      },
                      {
                        label:
                          'Numberphile, "No-one was close to solving The Riemann Hypothesis", with James Maynard (YouTube, 27 Nov 2026)',
                        url: "https://www.youtube.com/watch?v=FMJrEzK1wz4",
                      },
                      {
                        label:
                          "T. Tao, written testimony to the House Subcommittee on Research and Technology (1 Dec 2026, PDF)",
                        url: "https://republicans-science.house.gov/_cache/files/1/b/1b0cdc7a-f8cc-42d9-86d3-d1f8baab5d6e/036E778520799175D9D726532D2871C0BDEB25B2B1CEC91EA5B9E3A98E4BA74B.dr.-tao-witness-testimony.pdf",
                      },
                      {
                        label:
                          "L. Askianakis, Recombining earlier mathematics in an AI-assisted proof (1 Dec 2026, arXiv:2612.00887)",
                        url: "https://arxiv.org/abs/2612.00887",
                      },
                      {
                        label:
                          "W. D. Banks, The Alpöge–Claude proof of the Riemann hypothesis (5 Dec 2026, arXiv:2612.09198)",
                        url: "https://arxiv.org/abs/2612.09198",
                      },
                      {
                        label:
                          "Z. Zhou, D. Terzopoulos, Y. N. Wu, Compressing Lean Proofs into Faithful and Concise Human Mathematical Language (8 Dec 2026, arXiv:2612.13303)",
                        url: "https://arxiv.org/abs/2612.13303",
                      },
                      {
                        label:
                          "B. Naskręcki, nasqret/riemann-rev: status dashboard, proof guide and reading handout (GitHub)",
                        url: "https://github.com/nasqret/riemann-rev",
                      },
                      {
                        label:
                          "Do we understand the Riemann hypothesis proof yet? (community tracker)",
                        url: "https://doweunderstandtheriemannhypothesisproofyet.com/",
                      },
                      {
                        label:
                          "Anthropic, anthropics/formal-math (isp-hilbert-spaces, 2 Dec 2026, GitHub)",
                        url: "https://github.com/anthropics/formal-math",
                      },
                      {
                        label:
                          "SAIR Foundation, Understanding Challenge Season 1 (10 Dec 2026)",
                        url: "https://sair.foundation",
                      },
                      {
                        label:
                          "SAIR Understanding Challenge Season 1 rules and guidelines (GitHub)",
                        url: "https://github.com/SAIRcompetition/understanding-challenge-season1",
                      },
                      {
                        label:
                          "T. Tao, A motivated explanation of the negative solution to the invariant subspace problem (14 Dec 2026, arXiv:2612.21477)",
                        url: "https://arxiv.org/abs/2612.21477",
                      },
                    ]}
                  />
                </>
              ),
            },
            {
              id: "versions",
              label: ["Version by version", "一版一版來看"],
              body: (
                <>
                  <ProofVersions />
                  <Sources
                    items={[
                      {
                        label:
                          "L. Sernau et al., lsernau/grh-lean: a shorter Lean proof, readable and compact editions (25 Nov 2026)",
                        url: "https://github.com/lsernau/grh-lean",
                      },
                      {
                        label:
                          "A. Sutherland, checks of the shorter proof, both editions (MIT, updated 27 Nov 2026)",
                        url: "https://math.mit.edu/~drew/shortgrh/",
                      },
                      {
                        label:
                          "M. Rubinstein, the Alpöge/Claude proof: checks of the original and of the compact edition (Waterloo)",
                        url: "https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/",
                      },
                      {
                        label:
                          "France Culture, Les mathématiciens de demain seront-ils des pilotes d'IA ?, with Sylvia Serfaty and François Charles (YouTube, 24 Nov 2026)",
                        url: "https://www.youtube.com/watch?v=OwTbr2XdV28",
                      },
                      {
                        label:
                          'Numberphile, "What next for the Millennium Prizes?", with Martin Bridson (YouTube, 30 Nov 2026)',
                        url: "https://www.youtube.com/watch?v=pPIfPh8VCcI",
                      },
                      {
                        label:
                          "AI 101, Clay Mathematics Institute president Martin Bridson on Navier–Stokes, RH and the two-year rule (in Mandarin, with Numberphile excerpts, YouTube)",
                        url: "https://www.youtube.com/watch?v=i4wfB9C9kNM",
                      },
                      {
                        label:
                          "L. Askianakis, Recombining earlier mathematics in an AI-assisted proof (1 Dec 2026, arXiv:2612.00887)",
                        url: "https://arxiv.org/abs/2612.00887",
                      },
                      {
                        label:
                          "W. D. Banks, The Alpöge–Claude proof of the Riemann hypothesis (5 Dec 2026, arXiv:2612.09198)",
                        url: "https://arxiv.org/abs/2612.09198",
                      },
                      {
                        label:
                          "Z. Zhou, D. Terzopoulos, Y. N. Wu, Compressing Lean Proofs into Faithful and Concise Human Mathematical Language (8 Dec 2026, arXiv:2612.13303)",
                        url: "https://arxiv.org/abs/2612.13303",
                      },
                      {
                        label:
                          "B. Naskręcki, nasqret/riemann-rev: status dashboard, proof guide and reading handout (GitHub)",
                        url: "https://github.com/nasqret/riemann-rev",
                      },
                      {
                        label:
                          "Do we understand the Riemann hypothesis proof yet? (community tracker)",
                        url: "https://doweunderstandtheriemannhypothesisproofyet.com/",
                      },
                    ]}
                  />
                </>
              ),
            },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 3 */}
      <Section page={PAGE} id="mirror" n={3} title={SECTIONS[2].title}>
        <CardTabs
          testid="rh-mirror-tabs"
          tabs={[
            {
              id: "mirror",
              label: ["Two claims, one stream each", "兩份宣稱，各只有一條流"],
              body: (
                <>
                  <P
                    t={[
                      "On the same day a second GRH proof was announced, written entirely by a person, and readers using AI found problems in it within hours. Put the two side by side and the roles mirror each other:",
                      "同一天還公布了另一份 GRH 證明，完全由人寫成，而借助 AI 的讀者在幾小時內就找到其中的問題。把兩者並排，角色正好互為鏡像：",
                    ]}
                  />
                  <Figure
                    caption={[
                      "The same two kinds of worker, in opposite roles. Above, the machine writes and checks and people must digest. Below, a person writes, AI helps readers hunt for gaps, and a Lean formalization, if someone made one, would settle the logic (not the statement). Status as of 22 November 2026.",
                      "同樣兩種工作者，角色互換。上面：機器寫、機器檢查，人必須消化。下面：人寫，AI 幫讀者找漏洞；如果有人把它形式化成 Lean，就能判定其中的邏輯（但不是陳述）。狀態截至 2026 年 11 月 22 日。",
                    ]}
                  >
                    <MirrorPipelines />
                  </Figure>
                  <P
                    t={[
                      'The details: Ravi Vakil posted a "hurried announcement": Alessandro Maria Masullo has a proposed proof of GRH. Brian Conrad had been looking closely at it "for months" and it was "so far looking good to him". Vakil stressed: "It is all human, with no AI." About eight hours later he added an update: "Several people have contacted me to report problems in the proposed proof, identified with the assistance of different AI models." He makes "no claim as to the correctness of the proof strategy", and all issues "need to be resolved to the satisfaction of the community".',
                      "細節：Ravi Vakil 發了一篇「匆忙的公告」：Alessandro Maria Masullo 提出了一個 GRH 的證明。Brian Conrad 已經仔細看了「好幾個月」，「到目前為止看起來不錯」。Vakil 強調：「全部是人寫的，沒有 AI。」大約八小時後他補充：「有好幾個人聯絡我，回報了這份證明中的問題，這些問題是借助不同的 AI 模型找到的。」他「不對證明策略的正確性做任何宣稱」，所有問題都「必須解決到讓數學界滿意」。",
                    ]}
                  />
                  <P
                    t={[
                      "Two lessons. First, AI is already useful *as a reader* of human mathematics, not only as a writer: it can point at the step to look at. A pointer is not a verdict, though; whether each reported problem is real is still for experts to judge. Second, each pipeline has an open stage the other one has closed. That asymmetry is the whole argument of section 4.",
                      "兩個教訓。第一，AI 已經能 *當讀者* 幫忙讀人寫的數學，而不只是當作者：它能指出該看哪一步。但指出不等於判決；每個被回報的問題是否真的成立，仍要由專家判斷。第二，每條流程都有一個階段是另一條已經完成、自己卻還開著的。這種不對稱，正是第 4 節的整個論點。",
                    ]}
                  />
                  <Callout
                    kind="note"
                    title={[
                      "One proof, two languages: one stream each",
                      "一個證明，兩種語言：各只有一條",
                    ]}
                  >
                    <P
                      t={[
                        "This site treats a proof as two mirrored streams, a natural-language proof for people and a Lean proof for the machine, linked step by step (a stated position, not a consensus). Seen that way, **as of 22 November 2026** each claim has one stream and is missing the other: Alpöge's is the Lean stream only, 17,374,215 lines, now certified by the Lean and Mathlib communities (21 November 2026), with the natural-language proof still owed; Masullo's is the natural-language stream only, with no Lean. **Update, 27 November:** both missing streams have begun. Alpöge's Lean now also exists as a 76,000-line refactor with a reading guide (section 2, \"Version by version\"), still Lean, not yet a proof for people; Masullo's draft is being formalized by a crowd, which has reached its main step (the third tab).",
                        "本站把一個證明看成兩條互為鏡像的流：寫給人看的自然語言證明，和寫給機器看的 Lean 證明，兩者一步一步相連（這是本站的立場，不是共識）。這樣看，**截至 2026 年 11 月 22 日**，兩個宣稱各只有一條、缺了另一條：Alpöge 的只有 Lean 這一條，17,374,215 行，已由 Lean 與 Mathlib 社群認證（2026 年 11 月 21 日），自然語言證明則還欠著；Masullo 的只有自然語言這一條，沒有 Lean。**11 月 27 日更新：**兩邊缺的那條流都已開始。Alpöge 的 Lean 現在也有一份 7.6 萬行、附閱讀指南的重構版（第 2 節「一版一版來看」），但仍是 Lean，還不是寫給人看的證明；Masullo 的草稿正由一群人形式化，已經走到它的主要步驟（第三個分頁）。",
                      ]}
                    />
                  </Callout>
                  <Figure
                    caption={[
                      "Each claim as a ladder with one rail missing, so every rung is still dashed: no step is yet linked to its partner in the other language. A certified rail is still only one rail. Status as of 22 November 2026.",
                      "把每個宣稱畫成少了一根直桿的梯子，所以每根橫桿都還是虛線：還沒有任何一步連到另一種語言裡的對應步驟。通過認證的直桿，仍然只是一根。狀態截至 2026 年 11 月 22 日。",
                    ]}
                  >
                    <OneStreamEach />
                  </Figure>
                  <P
                    t={[
                      "As of 22 November 2026 the two claims stand asymmetrically: Alpöge's is certified in Lean but still owes an argument written for people, while Masullo's is written for people but must first clear correctness (known glitches, problems reported within hours). If Masullo's gaps are repaired, history may record two independent routes to the same summit, as it did for Newton and Leibniz; until then, only one has passed a check. By 27 November that \"if\" had narrowed: the formalization finds that the draft's main step is as strong as GRH itself (the third tab).",
                      "截至 2026 年 11 月 22 日，兩份宣稱的處境並不對稱：Alpöge 的已在 Lean 中通過認證，但還欠一份寫給人看的論證；Masullo 的是寫給人看的論證，但得先跨過正確性這一關（作者自承有小毛病，公布後數小時內就有讀者回報問題）。如果 Masullo 的缺口能補起來，歷史可能會像記下牛頓與萊布尼茲那樣，記下兩條通往同一座山頂的獨立路線；在那之前，只有一條通過了檢查。到 11 月 27 日，這個「如果」變窄了：形式化發現草稿的主要步驟和 GRH 本身一樣強（第三個分頁）。",
                    ]}
                  />
                  <Callout
                    kind="note"
                    title={[
                      "Two different strategies, and two kinds of gap",
                      "兩種不同的策略，以及兩種不同的缺口",
                    ]}
                  >
                    <P
                      t={[
                        "The two claims of 20 November also follow completely different mathematical routes (Jon Keating on Numberphile, 23 November): Alpöge and Claude upgrade Chebyshev's 19th-century prime-sum method with lattices and theta sums, whereas Masullo builds on a 20th-century geometric tradition: the polynomial/function-field analogue of $\\zeta$ (proved by Weil, Grothendieck, and Deligne, and explored for the integers by Alain Connes and Paul Cohen).",
                        "11 月 20 日的兩份宣稱也走上截然不同的數學路線（Jon Keating，11 月 23 日於 Numberphile）：Alpöge 與 Claude 用格與 theta 和來升級 Chebyshev 十九世紀的質數求和方法；Masullo 則延續二十世紀的幾何傳統：$\\zeta$ 在多項式與函數域上的類比（由 Weil、Grothendieck 與 Deligne 證出，並由 Alain Connes 與 Paul Cohen 嘗試推進到整數）。",
                      ]}
                    />
                    <P
                      t={[
                        "Speaking on 23 November before the p. 520 result, Keating also drew a standard mathematical line on gaps: a small slip in a long manuscript is normal if a professional mathematician can easily repair it, whereas a deep logical gap makes a proof incomplete. The crowdsourced Lean formalization (the third tab) drew that exact boundary: hundreds of local slips were repairable, while Theorem 12.5.1.1 on p. 520 proved equivalent to GRH itself.",
                        "在 11 月 23 日、第 520 頁的結果出來之前，Keating 也畫出了數學界對缺口的慣常界線：長篇手稿裡出現只要專業數學家能輕易修補的小疏漏很正常，但深層的邏輯缺口會讓證明不完整。群眾協作的 Lean 形式化（第三個分頁）正好畫出了這條分界：數百處局部疏漏都能修補，而第 520 頁的定理 12.5.1.1 則被證明等價於 GRH 本身。",
                      ]}
                    />
                    <Watch
                      clips={[
                        {
                          label: [
                            "small slips vs. structural gaps",
                            "小疏漏與結構性缺口",
                          ],
                          id: KEATING,
                          at: 229,
                        },
                        {
                          label: [
                            "Masullo's polynomial-analogue route",
                            "Masullo 的多項式類比路線",
                          ],
                          id: KEATING,
                          at: 1129,
                        },
                      ]}
                    />
                  </Callout>
                  <SiteLink
                    to={["concept", "method", "two-languages"]}
                    label={["One proof, two languages", "一個證明，兩種語言"]}
                  />
                </>
              ),
            },
            {
              id: "words",
              label: ["In their own words", "他們自己的話"],
              body: <InTheirOwnWords />,
            },
            {
              id: "found",
              label: ["What readers found", "讀者找到了什麼"],
              body: <ReadersFound />,
            },
          ]}
        />
        <Sources
          items={[
            {
              label:
                "R. Vakil, Hurried announcement: Alessandro Masullo, GRH (20 Nov 2026)",
              url: "https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/",
            },
            {
              label:
                "J. Baez, Masullo on the Riemann Hypothesis (Azimuth, 22 Nov 2026)",
              url: "https://johncarlosbaez.wordpress.com/2026/11/22/masullo-on-the-riemann-hypothesis/",
            },
            {
              label:
                "R. McCorvie et al., a crowdsourced Lean formalization of Masullo's draft (GitHub)",
              url: "https://github.com/mccorvie/riemann-masullo",
            },
            {
              label:
                'riemann-masullo issue #7673: "The manuscript\'s proof of Hecke GRH is unsuccessful as written" (25 Nov 2026)',
              url: "https://github.com/mccorvie/riemann-masullo/issues/7673",
            },
            {
              label:
                "E. Naslund, A proof review of The Music of the Primes (GitHub)",
              url: "https://github.com/enaslund/rh-verification",
            },
            {
              label:
                'Numberphile, "How did they crack the Riemann Hypothesis?", with Jon Keating (YouTube, 23 Nov 2026)',
              url: "https://www.youtube.com/watch?v=PjGlt3y-Nco",
            },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 4 */}
      <Section page={PAGE} id="stand" n={4} title={SECTIONS[3].title}>
        <P
          t={[
            "Two views of when a result counts as proved: the mainstream one, and this site's stated position, which is not a consensus.",
            "一個結果何時算被證明，有兩種看法：主流的看法，以及本站的立場（不是共識）。",
          ]}
        />
        <Figure
          caption={[
            "Above: how mathematics is accepted today. Below: what this site argues for. The RH claim currently has the lower-left box only; Masullo's proposal has the upper-left box only (as of 22 November 2026).",
            "上：今天數學被接受的方式。下：本站主張的方式。RH 宣稱目前只有左下那一格；Masullo 的提案只有左上那一格（截至 2026 年 11 月 22 日）。",
          ]}
        >
          <TwoPositions />
        </Figure>
        <P
          t={[
            "Most working mathematicians accept a result when a natural-language proof has passed peer review and survived scrutiny over time; a Lean proof is welcome but not required. **This site's stated position** is stronger, and it is a position, not a consensus: today a result needs *both* a natural-language proof and a machine-checked (Lean) proof, and either alone is incomplete. The natural-language proof carries the understanding; the Lean proof carries the certainty about the steps.",
            "多數在職數學家在一個結果的自然語言證明通過同儕審查、並經得起長期檢驗後就接受它；Lean 證明很歡迎，但不是必要的。**本站的立場** 更強，而且這是一個立場，不是共識：今天，一個結果需要 *同時* 有自然語言證明與機器檢查過的（Lean）證明，只有其中一個都不完整。自然語言證明承載理解；Lean 證明承載對每一步的確定性。",
          ]}
        />
        <P
          t={[
            "Who has said or found what, in the order of the events:",
            "誰說過什麼、發現過什麼，依事件的先後排列：",
          ]}
        />
        <Timeline />
        <Callout kind="note" title={["Fair to both sides", "對雙方公平"]}>
          <P
            t={[
              "The mainstream view has a strong record: nearly all of mathematics was established without proof assistants, and the errors above were found and repaired, often by humans. The cases above show that human checking can miss things for years, and that formalization can catch them; they do not show that a natural-language proof is unnecessary. A 17-million-line Lean proof that nobody understands answers the question *is it valid?* and leaves *what does it teach us?* open. That is why this site asks for both.",
              "主流觀點有很好的紀錄：幾乎所有數學都是在沒有證明助理的情況下建立的，上面的錯誤也都被發現並修補，而且常常是由人完成的。上面的案例說明人工檢查可能漏掉問題好幾年，而形式化能抓到它們；它們並沒有說明自然語言證明是不必要的。一份沒有人理解的 1700 萬行 Lean 證明回答了 *它成立嗎？*，卻留下 *它教了我們什麼？* 沒有回答。這就是本站要求兩者都要有的原因。",
            ]}
          />
          <P
            t={[
              'Mathematicians who accept the Lean proof say the same. James Maynard: "now the key bottleneck is in human understanding". A proof with no insight would be like "a message from aliens" with "a zero knowledge proof that it\'s definitely correct": "completely unsatisfying", and "it wouldn\'t really change anything for me".',
              "接受這份 Lean 證明的數學家也這麼說。James Maynard：「現在關鍵的瓶頸在人的理解」。一個沒有洞見的證明，就像「一則外星人傳來的訊息」，附上「一個保證它一定正確的零知識證明」：「完全無法令人滿足」，而且「對我來說什麼都沒有改變」。（中文為本站翻譯。）",
            ]}
          />
          <P
            t={[
              'The prize-awarding institution draws the same line. Martin Bridson (Clay Mathematics Institute): "the notion of correctness has been somewhat separated from understanding … a Lean certificate is not enough": the Millennium Prize rules still require established publication, a two-year wait, and expert understanding.',
              "頒發千禧年大獎的機構也畫出同樣的界線。Martin Bridson（克雷數學研究所所長）：「正確性的概念某種程度上已與理解分離……Lean 認證還不夠」：大獎的規則依然要求正式發表、等待兩年，並獲得專家的理解。（中文為本站翻譯。）",
            ]}
          />
          <P
            t={[
              'Jon Keating (Oxford) adds the counterpoint: while he hopes to understand the ideas, he compares AI to the Hubble Space Telescope: machines may see beyond what our brains can hold directly, so "perhaps we just got to trust those machines."',
              "Jon Keating（牛津大學）補充了另一面的看法：雖然他希望能理解其中的想法，但也把 AI 比作哈伯太空望遠鏡：機器也許能看見人類大腦無法直接掌握的東西，「也許我們只能信任這些機器。」（中文為本站翻譯。）",
            ]}
          />
          <Watch
            clips={[
              {
                label: [
                  "James Maynard on Numberphile",
                  "James Maynard 在 Numberphile",
                ],
                id: MAYNARD,
                at: 837,
              },
              {
                label: [
                  "Martin Bridson on Numberphile",
                  "Martin Bridson 在 Numberphile",
                ],
                id: BRIDSON,
                at: 209,
              },
              {
                label: [
                  "Jon Keating on Numberphile",
                  "Jon Keating 在 Numberphile",
                ],
                id: KEATING,
                at: 1082,
              },
            ]}
          />
        </Callout>
        <Sources
          items={[
            {
              label: "St Andrews MacTutor: Voevodsky obituary (Princeton)",
              url: "https://mathshistory.st-andrews.ac.uk/Obituaries/Voevodsky_Princeton/",
            },
            {
              label:
                "C. Simpson, Homotopy types of strict 3-groupoids (arXiv math/9810059, 9 Oct 1998)",
              url: "https://arxiv.org/abs/math/9810059",
            },
            {
              label:
                "K. Hartnett, Will Computers Redefine the Roots of Math? (Quanta, 19 May 2015)",
              url: "https://www.quantamagazine.org/univalent-foundations-redefines-mathematics-20150519/",
            },
            {
              label:
                "V. Voevodsky, The Origins and Motivations of Univalent Foundations (IAS, 2014)",
              url: "https://www.ias.edu/ideas/2014/voevodsky-origins",
            },
            {
              label:
                "M. Rorvig, Number Theorist Fears All Published Math Is Wrong (Vice, 26 Sep 2019)",
              url: "https://www.vice.com/en/article/number-theorist-fears-all-published-math-is-wrong-actually/",
            },
            {
              label:
                "M. Harris, Silicon Reckoner, one year later (26 Jul 2022)",
              url: "https://siliconreckoner.substack.com/p/silicon-reckoner-one-year-later",
            },
            {
              label:
                "S. Gouëzel, V. Shchur, A corrected quantitative version of the Morse lemma (arXiv 1810.04579)",
              url: "https://arxiv.org/abs/1810.04579",
            },
            {
              label:
                "K. Buzzard, Fermat's Last Theorem — how it's going (Xena, 11 Dec 2024)",
              url: "https://xenaproject.wordpress.com/2024/12/11/fermats-last-theorem-how-its-going/",
            },
            {
              label:
                'Numberphile, "How did they crack the Riemann Hypothesis?", with Jon Keating (YouTube, 23 Nov 2026)',
              url: "https://www.youtube.com/watch?v=PjGlt3y-Nco",
            },
            {
              label:
                'Numberphile, "No-one was close to solving The Riemann Hypothesis", with James Maynard (YouTube, 27 Nov 2026)',
              url: "https://www.youtube.com/watch?v=FMJrEzK1wz4",
            },
            {
              label:
                'Numberphile, "What next for the Millennium Prizes?", with Martin Bridson (YouTube, 30 Nov 2026)',
              url: "https://www.youtube.com/watch?v=pPIfPh8VCcI",
            },
            {
              label:
                "AI 101, Clay Mathematics Institute president Martin Bridson on Navier–Stokes, RH and the two-year rule (in Mandarin, with Numberphile excerpts, YouTube)",
              url: "https://www.youtube.com/watch?v=i4wfB9C9kNM",
            },
            {
              label:
                "T. Tao, A motivated explanation of the negative solution to the invariant subspace problem (14 Dec 2026, arXiv:2612.21477)",
              url: "https://arxiv.org/abs/2612.21477",
            },
            {
              label:
                "A. Sutherland, independent verification of the 41 statements (MIT, Dec 2026)",
              url: "https://math.mit.edu/~drew/alpoge-anon-claude/",
            },
            {
              label:
                "Á. Lozano-Robledo, open letter on Proofs and Prompts (16 Dec 2026)",
              url: "https://proofsandprompts.com/",
            },
            {
              label:
                "Do we understand the Riemann hypothesis proof yet? (community tracker)",
              url: "https://doweunderstandtheriemannhypothesisproofyet.com/",
            },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 5 */}
      {/* the two 3D maps load their data and the 3D library only when the page is opened */}
      <Suspense fallback={null}>
        <RhMaps page={PAGE} n={5} title={SECTIONS[4].title} />
      </Suspense>

      {/* ------------------------------------------------------------------------------------------------ 6 */}
      <Section page={PAGE} id="more" n={6} title={SECTIONS[5].title}>
        {/* the same question on a sister site: Tensorizer's computation of the zeros (learnkit interlinks.ts) */}
        <RelatedProblems site="formalizer" id="concept/rh" />
        <P
          t={[
            '3Blue1Brown asked mathematicians "What if AI solved the Riemann Hypothesis?" (video, 22 November 2026). Their answers range from running the comparator and two or three independent kernels, to wanting a human idea and a picture, to finding inscrutable proofs fascinating. Leo de Moura, the creator of Lean, put the theme of this page in five words: "a proof is not static". The views page groups those answers into six positions.',
            "3Blue1Brown 問數學家：「如果 AI 解決了黎曼猜想呢？」（影片，2026 年 11 月 22 日）。他們的回答從「先跑 comparator，再用兩三個獨立核心」，到「想要一個人的想法、一張圖」，到「覺得難以理解的證明很迷人」都有。Lean 的創造者 Leo de Moura 把本頁的主題濃縮成一句：「證明不是靜止的」。觀點頁把這些回答整理成六種立場。",
          ]}
        />
        <p className="flex flex-wrap gap-4">
          <SiteLink
            to={["concept", "views"]}
            label={["Six views from mathematicians", "數學家的六種觀點"]}
          />
          <SiteLink
            to={["concept", "history", "riemann-2026"]}
            label={[
              "Lean history: the Riemann card",
              "Lean 歷史：黎曼猜想卡片",
            ]}
          />
          <SiteLink
            to={["concept", "provers"]}
            label={["AI provers", "AI 證明器"]}
          />
          <SiteLink
            to={["concept", "ainative"]}
            label={["AI-native mathematics", "AI 原生數學"]}
          />
        </p>
        <p className="text-xs text-gray-500">{pick(AS_OF)}</p>
        <Sources
          items={[
            {
              label:
                '3Blue1Brown, "What if AI solved the Riemann Hypothesis?" (YouTube, 22 Nov 2026)',
              url: "https://www.youtube.com/watch?v=zqzk43bSdDI",
            },
          ]}
        />
      </Section>
    </Page>
  );
}
