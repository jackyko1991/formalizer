/**
 * Concept ▸ AI-native mathematics (#/concept/ainative[/<section>]): the traditional workflow (one mind, paper, referees)
 * beside the AI-native one (the human as architect, AI implementing, the kernel checking, git collaboration across the
 * world), the programming ↔ mathematics analogy as tables, why line-by-line reading has to give way, mathematics
 * engineering as a new branch (with the facilities moved here from the RH maps view), and where this site thinks it
 * leads. Sections 5–7 are this site's position, not a consensus; facts about November 2026 are as on the RH page.
 */
import { useLang } from "@learnkit/web";
import { CardTabs } from "./CardTabs";
import { MAYNARD, SERFATY, SV101, Watch } from "./Watch";
import { Callout, Figure, List, P, Page, Section, SiteLink, Sources, Table, type SectionInfo } from "../kit";
import { DependencyStacks, DivideConquer, InfoDialog, Eras, GitFlow, GoTimeline, OneMind, PaperStacks, ReadingBudget, ReversePath, TasteFunnel, TddCycle, WorkflowSwitch } from "./AiNativeFigures";

const PAGE = "ainative";

const SECTIONS: SectionInfo[] = [
  { id: "traditional", title: ["The traditional workflow: one mind does everything", "傳統工作流：一個腦袋包辦一切"] },
  { id: "architect", title: ["The AI-native workflow: the human as architect", "AI 原生工作流：人是架構師"] },
  { id: "together", title: ["One project, many hands, no borders", "一個專案、許多雙手、沒有國界"] },
  { id: "analogy", title: ["Programming ↔ mathematics: the analogy", "程式 ↔ 數學：一個類比"] },
  { id: "review", title: ["Why line-by-line reading has to give way", "為什麼逐行閱讀必須退場"] },
  { id: "engineering", title: ["Mathematics engineering: a new branch", "數學工程：一個新的分支"] },
  { id: "outlook", title: ["Cheaper mathematics, more mathematics", "更便宜的數學，更多的數學"] },
];

function Links({ items }: { items: { to: [string, string?, string?]; label: [string, string] }[] }) {
  return (
    <p className="flex flex-wrap gap-x-5 gap-y-1">
      {items.map((l) => (
        <SiteLink key={l.to.join("/")} to={l.to} label={l.label} />
      ))}
    </p>
  );
}

export default function AiNativeConcept({ section }: { section: string | null }) {
  const { pick } = useLang();
  return (
    <Page
      id={PAGE}
      sections={SECTIONS}
      focus={section}
      title={["AI-native mathematics", "AI 原生數學"]}
      intro={[
        "For most of its history mathematics was done by one mind, or a few, with paper: understanding, proving, writing and checking all happened in human heads. November 2026 showed another way of working: a 17-million-line Lean proof of the Riemann hypothesis made with Claude, a refactor that cut it about 154-fold in five days, and about ninety people with their coding agents formalizing a 940-page human draft in four days. This page sets the two workflows side by side, borrows software engineering's vocabulary for the new one, and ends with where this site thinks it leads. From section 5 on, it is **this site's position, not a consensus**. One warning up front: an AI agent (such as Claude Code, Codex or Antigravity) is a collaborative tool working in a prepared environment, not a web chatbot to ask one question, and in 2026 it does not solve top-tier problems end to end on its own (section 2).",
        "在大部分的歷史裡，數學由一個人或少數幾個人，用紙筆完成：理解、證明、寫作與檢查，全都發生在人的腦袋裡。2026 年 11 月展示了另一種工作方式：一份與 Claude 合作完成、1700 萬行的黎曼猜想 Lean 證明；一次在五天內把它縮短約 154 倍的重構；以及大約九十個人帶著各自的程式代理，四天內把一份 940 頁的人寫草稿形式化。本頁把兩種工作流並排比較，借用軟體工程的詞彙來描述新的那一種，最後談本站認為它會走向哪裡。從第 5 節起是**本站的立場，不是共識**。先說一句提醒：AI 代理（例如 Claude Code、Codex 或 Antigravity）是在建置好的環境裡工作的協作工具，不是丟一個問題就等答案的網頁聊天機器人；而且在 2026 年，它不會自己從頭到尾解決頂尖難題（第 2 節）。",
      ]}
    >
      {/* ------------------------------------------------------------------------------------------------ 1 */}
      <Section page={PAGE} id="traditional" n={1} title={SECTIONS[0].title}>
        <P
          t={[
            "In the traditional workflow one person, or a small group, does everything: reads until the problem is understood, finds the idea, works out every step, writes the paper, and then waits while referees read it line by line. The check is done by people and is social: a proof is accepted when enough experts have read it and believe it.",
            "在傳統工作流裡，一個人或一個小組包辦一切：讀到把問題弄懂、找到想法、推出每一步、寫成論文，然後等審稿人逐行閱讀。檢查由人來做，而且是社會性的：當夠多的專家讀過並相信它，一個證明才被接受。",
          ]}
        />
        <Figure caption={["The traditional loop. Everything happens inside a few heads; the only output is a paper, and the only check is people reading it.", "傳統的迴圈。一切都在少數幾個腦袋裡發生；唯一的產出是論文，唯一的檢查是人去讀它。"]}>
          <OneMind />
        </Figure>
        <Table
          head={[
            ["Stage", "階段"],
            ["Who", "誰"],
            ["Tools", "工具"],
            ["How long", "多久"],
          ]}
          rows={[
            [["Understand the field", "弄懂這個領域"], ["the mathematician", "數學家"], ["books, papers, talks", "書、論文、演講"], ["years", "數年"]],
            [["Find the idea", "找到想法"], ["the mathematician", "數學家"], ["paper, blackboard, conversation", "紙、黑板、交談"], ["unpredictable", "無法預測"]],
            [["Work out every step", "推出每一步"], ["the mathematician", "數學家"], ["pencil and paper", "紙筆"], ["months to years", "數月到數年"]],
            [["Write it up", "寫成論文"], ["the mathematician", "數學家"], ["LaTeX", "LaTeX"], ["months", "數月"]],
            [["Check it", "檢查"], ["two or three referees", "兩三位審稿人"], ["reading", "閱讀"], ["months to years", "數月到數年"]],
            [["Fix the errors", "修正錯誤"], ["the author, if found", "作者（如果有人發現）"], ["errata, new versions", "勘誤、新版本"], ["sometimes decades", "有時幾十年"]],
          ]}
        />
        <P
          t={[
            "This workflow has given us almost all the mathematics we have, and its great strength is that **understanding comes built in**: whoever wrote the proof had to understand every line. Its weakness is **scale**. Everything has to fit into a few heads, and the check is only as good as the referees' attention. Alessandro Masullo worked on his proposed proof of GRH for nearly twelve years by hand; within four days of its release a crowdsourced Lean formalization had found 292 statements of the 940-page draft false as printed, and a gap in the main step that, as of 27 November 2026, is still open. A flaw in a 1989 paper by Voevodsky and Kapranov was confirmed only about fifteen years later.",
            "這套工作流帶給我們幾乎所有現有的數學，而它最大的優點是**理解是內建的**：寫出證明的人必須理解每一行。它的弱點是**規模**。一切都得裝進少數幾個腦袋，而檢查的品質取決於審稿人的專注程度。Alessandro Masullo 用紙筆花了將近十二年寫他提出的 GRH 證明；公開後四天內，一個群眾協作的 Lean 形式化就在這份 940 頁的草稿裡找出 292 條照原文寫是錯的陳述，以及主要步驟中的一個缺口，截至 2026 年 11 月 27 日仍未補上。Voevodsky 與 Kapranov 1989 年論文裡的一個錯誤，大約十五年後才被確認。",
          ]}
        />
        <Callout kind="note" title={["What computers changed before AI", "AI 之前，電腦改變了什麼"]}>
          <P
            t={[
              "Computers entered mathematics long ago, but at the edges of the same workflow: as calculators (computer algebra, numerical experiments) or as a check at the end. The four colour theorem (Appel and Haken, 1976) leaned on a computer to check cases, and was checked fully in Coq by Georges Gonthier in 2005; Thomas Hales's proof of the Kepler conjecture was finished as a formal proof (Flyspeck) in 2014. In both, people still did the mathematics; the machine came afterwards.",
              "電腦很早就進入數學，但都在同一套工作流的邊緣：當計算器（電腦代數、數值實驗），或在最後做檢查。四色定理（Appel 與 Haken，1976）靠電腦檢查大量情形，2005 年由 Georges Gonthier 在 Coq 中完整檢查；Thomas Hales 的 Kepler 猜想證明在 2014 年完成形式化證明（Flyspeck）。這兩個例子裡，數學仍由人來做，機器是事後才登場。",
            ]}
          />
        </Callout>
        <Links
          items={[
            { to: ["concept", "rh", "mirror"], label: ["The mirror case: Masullo's draft, read with Lean", "鏡像案例：用 Lean 讀 Masullo 的草稿"] },
            { to: ["concept", "views", "two-problems"], label: ["Two different problems: scale and understanding", "兩道不同的題：規模與理解"] },
          ]}
        />
        <Sources
          items={[
            { label: "G. Gonthier, Formal Proof—The Four-Color Theorem (Notices of the AMS, 2008)", url: "https://www.ams.org/notices/200811/tx081101382p.pdf" },
            { label: "T. Hales et al., A formal proof of the Kepler conjecture (arXiv:1501.02155)", url: "https://arxiv.org/abs/1501.02155" },
            { label: "R. McCorvie et al., a crowdsourced Lean formalization of Masullo's draft (GitHub)", url: "https://github.com/mccorvie/riemann-masullo" },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 2 */}
      <Section page={PAGE} id="architect" n={2} title={SECTIONS[1].title}>
        <P
          t={[
            "In the AI-native workflow **the human is the architect**. People choose the problem, fix the statement, sketch the strategy and judge the results; AI agents fill in the plan; the Lean kernel checks every step; many machines do the building. The work is split the way large software is: divide and conquer.",
            "在 AI 原生工作流裡，**人是架構師**。人選題、固定陳述、畫出策略、評判結果；AI 代理把計畫填滿；Lean 核心檢查每一步；許多台機器負責建置。工作的拆法就像大型軟體：分而治之。",
          ]}
        />
        <Callout kind="warn" title={["Read this first: an AI agent is a collaborator, not a web chatbot", "請先讀這段：AI 代理是協作工具，不是網頁聊天機器人"]}>
          <P
            t={[
              "An AI agent (such as Claude Code, Codex or Antigravity) may run on the same core model as a web chatbot (ChatGPT, Gemini or Claude in a browser). What differs is the setting: the agent works *inside a prepared environment*, your project, Lean, Mathlib, the kernel's error messages and other tools, and keeps working for hours. With that setup and tooling built for the field, it does far more than the chatbot. Pasting one question into a web chatbot may well disappoint; an agent is a tool to **collaborate** with, not an oracle to ask. And **in 2026 it does not solve top-tier problems end to end**: experts still choose the problem and the direction, write the statement, and judge the result.",
              "AI 代理（例如 Claude Code、Codex 或 Antigravity）的核心模型，可能和網頁聊天機器人（瀏覽器裡的 ChatGPT、Gemini 或 Claude）相同。差別在於工作的環境：代理在*建置好的環境裡*工作，包括你的專案、Lean、Mathlib、核心的錯誤訊息與其他工具，並且一連工作好幾個小時。有了這樣的環境建置與為該領域打造的工具，它能做的遠多於聊天機器人。把一個問題丟進網頁聊天機器人，很可能令你失望；代理是一個要與它**協作**的工具，不是一個問了就有答案的神諭。而且**在 2026 年，它不會從頭到尾自己解決頂尖難題**：選題與方向、寫陳述、評判結果，仍然要靠專家。",
            ]}
          />
          <P
            t={[
              "**A caveat.** How much the expert's guidance mattered in the Riemann case is disputed. James Maynard credits Alpöge with \"non-trivial input\" but says \"a huge amount of the really deep heavy lifting was done by AI\"; others suspect that hints mostly save cost. **This site's view:** the decisive hints are often ideas carried over from another field, and that is where human instinct still leads (the details below).",
              "**一個保留。** 在黎曼這個案例裡，專家的指引究竟有多重要，仍有爭議。James Maynard 認為 Alpöge 有「不平凡的貢獻」，但「真正深刻的重活，有很大一部分是 AI 做的」；也有人懷疑提示主要只是省下成本。**本站的看法：** 決定性的提示，常常是從另一個領域帶過來的想法，而這正是人的直覺仍然領先的地方（細節見下）。",
            ]}
          />
          <InfoDialog id="agent" label={["Chatbot vs agent, what guidance means, and the dissent", "聊天機器人與代理、什麼是指引，以及反方的看法"]} width="44rem">
          <P
            t={[
              "**Same core, different tool.** A chatbot, such as the web version of ChatGPT, Gemini or Claude, answers a question in a chat window. An agent, such as Claude Code, Codex or Antigravity, may use the same model, but it works *inside a project*: it reads and edits the files, runs Lean, reads the kernel's errors, tries again, and keeps going for hours, often as many copies on many machines. Proofs on the scale of this page come from agents working in a Lean repository under a person's direction, not from pasting a problem into a chat box.",
              "**核心相同，工具不同。** 聊天機器人（例如網頁版的 ChatGPT、Gemini 或 Claude）在對話框裡回答一個問題。代理（例如 Claude Code、Codex 或 Antigravity）可能用的是同一個模型，但它在*專案裡面*工作：讀檔、改檔、執行 Lean、讀核心的錯誤訊息、再試一次，一連做上好幾個小時，常常是許多份同時在許多台機器上跑。本頁這種規模的證明，來自在人的指揮下、於 Lean 儲存庫裡工作的代理，而不是把題目貼進對話框。",
            ]}
          />
          <Table
            head={[
              ["", ""],
              ["Web chatbot (e.g. ChatGPT, Gemini on the web)", "網頁聊天機器人（如網頁版 ChatGPT、Gemini）"],
              ["AI agent", "AI 代理"],
            ]}
            rows={[
              [["The model inside", "裡面的模型"], ["often the same", "常常相同"], ["often the same", "常常相同"]],
              [["The setting", "工作環境"], ["little: the conversation, perhaps a few general tools such as email or maps", "很少：只有對話，或少量通用工具，例如電子郵件、地圖"], ["a prepared environment: the project, Lean, Mathlib, tools, instructions", "建置好的環境：專案、Lean、Mathlib、工具、指示"]],
              [["Where it works", "在哪裡工作"], ["a chat window", "對話框"], ["inside your project: files, terminal, Lean", "在你的專案裡：檔案、終端機、Lean"]],
              [["How long", "做多久"], ["one answer", "一個回答"], ["hours, thousands of steps, many machines", "數小時、成千上萬步、許多台機器"]],
              [["What checks it", "誰來檢查"], ["nothing, unless you do", "沒有，除非你自己查"], ["the Lean kernel, on every attempt", "Lean 核心，每一次嘗試都查"]],
              [["What it needs from you", "需要你提供什麼"], ["a question", "一個問題"], ["a direction, a statement, a plan, and review", "方向、陳述、計畫，以及審查"]],
              [["How to use it", "怎麼用"], ["ask, read the answer", "問問題、讀答案"], ["collaborate: discuss, plan, let it work, review, repeat", "協作：討論、規劃、讓它工作、審查、再來一輪"]],
            ]}
          />
          <P
            t={[
              "**Do not expect top-tier problems to be solved end to end, at least in 2026.** No agent today takes an open problem and returns an accepted solution by itself. In every case on this site, experts chose the problem and the direction. The Riemann proof was guided by a specialist in exactly this field: Levent Alpöge is a number theorist (PhD Princeton 2020 under Manjul Bhargava, Junior Fellow of Harvard's Society of Fellows 2021–25, now a mathematician at Anthropic). In his own words, he \"guided us to the right situation\" before Claude's work began to leave him in awe, and he still calls the finished Lean proof only \"a step\" until the argument is understood and written for people. Masullo's draft was read by people working with AI, not by AI alone.",
              "**別期待頂尖難題能被從頭到尾自動解決，至少在 2026 年不行。** 今天沒有任何代理能接過一道公開難題，自己交回一個被接受的解答。本站的每一個案例裡，選題與方向都是專家定的。黎曼猜想的證明，是由這個領域本身的專家引導的：Levent Alpöge 是數論學家（2020 年普林斯頓大學博士，指導教授 Manjul Bhargava；2021–25 年哈佛學人學會 Junior Fellow；現為 Anthropic 的數學家）。用他自己的話說，是他「把我們帶到正確的情境」，之後 Claude 的工作才開始讓他驚嘆；而且在論證被理解、被寫給人看之前，他仍只把完成的 Lean 證明稱為「一步」。Masullo 的草稿，是由與 AI 一起工作的人讀出問題的，不是 AI 自己。",
            ]}
          />
          <P
            t={[
              "On hard problems an agent still needs **professional guidance**: someone who knows the field well enough to choose a promising direction, write the statement correctly, see when the agent is stuck, circling or proving the wrong thing, and judge what the result means. Without that, an agent can run for days and return nothing, or return a long, fully checked proof of a statement nobody wanted. As in software, agents make skilled people far faster; they do not replace knowing what to build.",
              "面對難題，代理仍然需要**專業的指引**：需要一個夠懂這個領域的人，去選一個有希望的方向、把陳述寫對、看出代理卡住了、在原地打轉，或是證錯了東西，並判斷結果代表什麼。少了這些，代理可能跑上好幾天、什麼都沒交回來；或交回一份又長、又完全通過檢查、卻是沒人想要的陳述的證明。就像軟體一樣，代理讓有能力的人快得多；它不會取代「知道要做什麼」。",
            ]}
          />
          <P
            t={[
              "**How much did the guidance matter? The dissent.** Nobody outside knows exactly how Alpöge and Claude worked: his note says little about it. Fields medallist James Maynard (Numberphile, 27 November 2026): \"Levent had a non-trivial input, but a huge amount of the really deep heavy lifting was done by AI\", and the field has no settled way to disentangle the two, \"if indeed it's possible\". On the Silicon Valley 101 podcast (in Mandarin, 24 November 2026), Shurui Liu (劉抒睿, Stanford) doubted the hints were essential: in two re-runs he described, of a Manin-constant result and of a reproof of the Hartshorne conjecture, agents reached the result without expert hints, only at higher cost (his account, not yet published). Lin Tian (Google DeepMind) compared the human's prompt to the heuristic in a search algorithm, and said that past the first thousand files the human becomes \"more like a cheerleader\" who mainly breaks the agent out of loops. **This site keeps its line**: on hard problems someone must still choose the problem, fix the statement and judge the result, and saving cost matters when one run takes weeks of compute. How the work is shared, and how much a hint changes the outcome rather than the cost, are open questions.",
              "**指引究竟有多重要？反方的看法。** 外人並不確切知道 Alpöge 和 Claude 是怎麼合作的：他的說明對此著墨很少。菲爾茲獎得主 James Maynard（Numberphile，2026 年 11 月 27 日）：「Levent 有不平凡的貢獻，但真正深刻的重活，有很大一部分是 AI 做的」，而這個領域還沒有公認的方法把兩者拆開，「如果真的拆得開的話」。在《矽谷101》播客上（普通話）（2026 年 11 月 24 日），劉抒睿（史丹佛）懷疑提示並非必要：他描述了兩次重跑，一次是 Manin 常數的結果，一次是 Hartshorne 猜想的重新證明，代理在沒有專家提示的情況下也得到了結果，只是成本更高（這是他的說法，尚未發表）。Lin Tian（Google DeepMind）把人的提示比作搜尋演算法裡的啟發函數，並說過了頭一千個檔案之後，人「更像是一個啦啦隊隊員」，主要是把代理從迴圈裡拉出來。**本站維持原本的看法**：面對難題，仍然得有人選題、固定陳述、評判結果；而當一次執行要花上數週的運算時，省下成本本身就很重要。工作怎麼分、一個提示改變的是結果還是成本，仍是開放的問題。",
            ]}
          />
          <Watch
            clips={[
              { label: ["Maynard on credit", "Maynard 談功勞"], id: MAYNARD, at: 524 },
              { label: ["Silicon Valley 101: how Alpöge and Claude worked (Mandarin)", "《矽谷101》：Alpöge 與 Claude 怎麼合作（普通話）"], id: SV101, at: 1781 },
            ]}
          />
          <P
            t={[
              "**More than cost: the jump often comes from another field.** This site's author has seen this in their own imaging work, outside mathematics. Reconstructing 3D volumes from a light-field microscope (the ZEISS Lightfield 4D, 37 views through a lens array) began with Richardson–Lucy deconvolution, a classical iterative method; an agent spent a whole night tuning its optimization, for small gains. The improvement that mattered came from the author's own overnight thinking: treat the reconstruction as a world model, a neural field that represents the volume, as NeRF does in computer graphics, and fit that instead. While the agent tuned, the person rethought the problem. The agent built it quickly once pointed there, and the reconstruction became markedly better. The same pattern shows in smart microscopy. Most microscope control is still deterministic, fixed acquisition sequences that hardly connect to an intelligence layer; the author has started to put a robotics layer (ROS, the Robot Operating System) between the instrument and the agents, so that they can sense and act like a robot rather than replay a script. In both cases the agent did the long, tireless work inside a frame, and a person chose the frame, by carrying it over from another field.",
              "**不只是成本：突破常常來自另一個領域。** 本站作者在自己數學以外的影像研究中就看過這件事。用光場顯微鏡（ZEISS Lightfield 4D，透過透鏡陣列拍下 37 個視角）重建 3D 體積，一開始用的是 Richardson–Lucy 反卷積，一種古典的迭代方法；代理花了一整夜調它的最佳化，進步很小。真正有用的改進，來自作者自己整夜的思考：把重建當成一個世界模型來做，用一個神經場來表示這個體積，就像電腦圖學裡的 NeRF，改去擬合它。代理在調參的時候，人在重新思考問題。一被指到那個方向，代理很快就把它做出來，重建的結果明顯變好。智慧顯微鏡也是同樣的模式。大多數顯微鏡的控制仍然是確定性的、固定的擷取序列，幾乎接不上智能層；作者已經開始在儀器和代理之間加上一層機器人架構（ROS，機器人作業系統），讓代理能像機器人一樣感知、行動，而不只是重播一段腳本。兩個例子裡，都是代理在一個框架裡做漫長而不知疲倦的工作，而由人選擇框架，把它從另一個領域帶過來。",
            ]}
          />
          <P
            t={[
              "**This site's view, at least at the current stage:** human instinct working with AI, not AI alone and not only cheaper runs, is what produces the new advances. The agent searches the space it is given far better than a person; the person's cross-domain sense of which space to search is still the scarce part. Alpöge's own word for his role fits: he \"guided us to the right situation\". And Maynard notices the same shape in the proof itself: deep algebra and serious analysis, brought together.",
              "**本站的看法，至少在現階段：** 帶來新進展的，是人的直覺與 AI 的合作，不是 AI 單獨完成，也不只是更便宜的執行。代理在給定的空間裡搜尋，遠比人厲害；而人跨領域的直覺，知道該去搜尋哪個空間，仍然是稀缺的那一部分。Alpöge 形容自己角色的那句話正好吻合：他「把我們帶到正確的情境」。Maynard 在證明本身也看到同樣的形狀：深刻的代數與紮實的分析，被放在一起。",
            ]}
          />
          <Links
            items={[
              { to: ["concept", "rh", "mirror"], label: ["Alpöge in his own words, on the RH page", "RH 頁上 Alpöge 自己的話"] },
              { to: ["agents", "skills"], label: ["Set up an agent for Lean", "為 Lean 設定代理"] },
            ]}
          />
          <Sources
            items={[
              { label: "Mathematics Genealogy Project: Levent Alpöge (Ph.D. Princeton 2020, advisor Manjul Bhargava)", url: "https://mathgenealogy.com/id.php?id=264243" },
              { label: "Harvard Mathematics: Levent Alpöge, Junior Fellow", url: "https://www.math.harvard.edu/people/alpoge-levent" },
              { label: 'Numberphile, "No-one was close to solving The Riemann Hypothesis", with James Maynard (YouTube, 27 Nov 2026)', url: "https://www.youtube.com/watch?v=FMJrEzK1wz4" },
              { label: "Silicon Valley 101, E262: behind Claude's proof of the Riemann hypothesis (podcast in Mandarin, recorded 24 Nov 2026)", url: "https://www.youtube.com/watch?v=q8RMcxsaMeY" },
            ]}
          />
          </InfoDialog>
        </Callout>
        <CardTabs
          testid="architect-tabs"
          tabs={[
            {
              id: "workflow",
              label: ["Two workflows", "兩種工作流"],
              body: (
                <>
        <Figure caption={["The same eight stages, two workflows: traditional above, AI-native below. Tap a stage to compare. Only the first and last stay with people alone.", "同樣八個階段，兩種工作流：上面是傳統，下面是 AI 原生。點一個階段比較看看。只有第一個與最後一個仍完全屬於人。"]}>
          <WorkflowSwitch />
        </Figure>
                </>
              ),
            },
            {
              id: "divide",
              label: ["Divide and conquer", "分而治之"],
              body: (
                <>
        <Figure caption={["Divide and conquer in seven steps, across three levels of abstraction. Solid outline: the theorem; dashed: a lemma. The outline's colour tells the state.", "分而治之的七個步驟，跨越三個抽象層次。實線外框是定理，虛線是引理；外框的顏色表示狀態。"]}>
          <DivideConquer />
        </Figure>
                </>
              ),
            },
            {
              id: "roles",
              label: ["Who leads what", "誰主導什麼"],
              body: (
                <>
        <Table
          head={[
            ["Part of the work", "工作的部分"],
            ["Who leads", "由誰主導"],
            ["What it means", "意思是"],
          ]}
          rows={[
            [["Direction", "方向"], ["people", "人"], ["Which problem, which approach, which analogy is worth trying.", "哪個問題、哪種方法、哪個類比值得一試。"]],
            [["The statement", "陳述"], ["people, with AI", "人，AI 協助"], ["Written in Lean before the proof, reviewed until it says what is meant: the spec.", "在證明之前用 Lean 寫好，審到它說的就是本意：這就是規格。"]],
            [["Implementation", "實作"], ["AI agents", "AI 代理"], ["Filling `sorry`s: thousands of small proofs, tried and retried.", "填 `sorry`：成千上萬個小證明，試了再試。"]],
            [["Divide and conquer", "分而治之"], ["people and AI", "人與 AI"], ["A blueprint of lemmas, so many hands can work at once.", "一張引理藍圖，讓很多雙手可以同時工作。"]],
            [["Large-scale compute", "大規模運算"], ["machines", "機器"], ["Search and builds spread over many machines; the original RH build needed a large server.", "搜尋與建置分散到許多台機器上；RH 原版的建置需要一台大型伺服器。"]],
            [["Checking", "檢查"], ["the kernel", "核心"], ["Every step, on every change; independent kernels for a second opinion.", "每次改動、每一步；獨立核心提供第二意見。"]],
            [["Refactoring", "重構"], ["AI, reviewed by people", "AI，由人審查"], ["The same statements, a shorter and clearer proof.", "陳述不變，證明更短、更清楚。"]],
            [["Understanding and writing", "理解與寫作"], ["people, with AI", "人，AI 協助"], ["Maps, reading guides and the paper for people, linked to the Lean.", "地圖、閱讀指南、寫給人看的論文，都與 Lean 對應。"]],
          ]}
        />
        <P
          t={[
            "The RH proof ran this way, version by version: published on 20 November 2026, certified by the Lean and Mathlib communities on 21–22 November, refactored from 17.4 million lines to 477,124 (readable) and 112,827 (compact) on 25 November, accepted by independent checkers on 25–26 November. The step still missing is the last one: a proof written for people.",
            "RH 的證明就是這樣一版一版走過來的：2026 年 11 月 20 日公開；11 月 21–22 日由 Lean 與 Mathlib 社群認證；11 月 25 日從 1740 萬行重構成 477,124 行（可讀版）與 112,827 行（精簡版）；11 月 25–26 日被獨立檢查器接受。還缺的是最後一步：寫給人看的證明。",
          ]}
        />
                </>
              ),
            },
            {
              id: "reverse",
              label: ["Reverse mathematics", "反推數學"],
              body: (
                <>
          <P
            t={[
              "A refactor shortens the *implementation* of a proof. A second way to simplify goes deeper, into the mathematics. Ordinary mathematics goes forward, from axioms to theorems. **Reverse mathematics**, begun by Harvey Friedman in 1975 and developed by Stephen Simpson and others, goes backward: given a theorem, which axioms does it really need? Its striking finding is that many theorems of ordinary mathematics are, over a weak base system, *equivalent* to one of a handful of axiom systems, the \"Big Five\": RCA₀, WKL₀, ACA₀, ATR₀ and Π¹₁-CA₀.",
              "重構縮短的是證明的*實作*。還有一種更深的簡化，深入到數學本身。平常的數學是正向的，從公理走到定理。**反推數學**（reverse mathematics）由 Harvey Friedman 在 1975 年開創、Stephen Simpson 等人發展，方向相反：給定一條定理，它真正需要哪些公理？它最驚人的發現是：許多日常數學的定理，在一個很弱的基礎系統之上，都*等價*於少數幾個公理系統之一，也就是「五大系統」：RCA₀、WKL₀、ACA₀、ATR₀ 與 Π¹₁-CA₀。",
            ]}
          />
          <Figure caption={["One proof graph, four readings. Arrows run from what is used to what it proves; walking backwards, from the theorem to what it rests on. Solid amber: axioms; dashed: lemmas; indigo: the theorem; teal: a new concept.", "同一張證明圖，四種讀法。箭頭從被用到的指向它證出的；反向走時，從定理指向它所依賴的。琥珀色實線：公理；虛線：引理；靛藍：定理；青綠：新概念。"]}>
            <ReversePath />
          </Figure>
          <P
            t={[
              "By hand, each such equivalence is a research paper. With a formal proof, the first half is mechanical: Lean knows every dependency, so a machine can trace what a proof rests on, try to remove assumptions one by one, and search for equivalences. Run at scale, that turns a long path into the shortest principle that does the job, and the patterns it finds again and again are candidates for **a new abstraction, or a new axiom** worth adopting. November 2026 gave a small instance: the crowdsourced formalization of Masullo's draft proved in Lean that its one unproved step (Theorem 12.5.1.1) is equivalent to the main claim itself, which shows exactly where the whole weight rests.",
              "用手做，每一個這樣的等價都是一篇研究論文。有了形式化證明，前一半就變成機械性的：Lean 知道每一個依賴，所以機器可以追出一個證明依賴什麼、一條條試著拿掉假設、並搜尋等價關係。大規模地跑，就能把一條長路換成能完成工作的最短原理；而它一再找到的模式，就是**新抽象、甚至新公理**的候選。2026 年 11 月有一個小小的實例：Masullo 草稿的群眾協作形式化在 Lean 中證明，草稿唯一沒證出的那一步（定理 12.5.1.1）與主要宣稱本身等價，正好顯示整個重量壓在哪裡。",
            ]}
          />
          <P
            t={[
              "**This site's view:** the refactor shortens the code; reverse analysis and abstraction shorten the mathematics. Machines make both cheap enough to run on every large proof.",
              "**本站的看法：** 重構縮短程式碼；反推分析與抽象縮短數學。機器讓這兩件事便宜到可以用在每一份大型證明上。",
            ]}
          />
          <Links
            items={[
              { to: ["concept", "limits", "axioms"], label: ["Axioms: what every proof takes on trust", "公理：每個證明都得信任的東西"] },
              { to: ["concept", "rh", "mirror"], label: ["The Masullo equivalence, on the RH page", "RH 頁上的 Masullo 等價"] },
            ]}
          />
          <Sources
            items={[
              { label: "Stanford Encyclopedia of Philosophy, Reverse Mathematics (2024)", url: "https://plato.stanford.edu/entries/reverse-mathematics/" },
              { label: "S. G. Simpson, Subsystems of Second Order Arithmetic (2nd ed., Cambridge, 2009)", url: "https://doi.org/10.1017/CBO9780511581007" },
              { label: "riemann-masullo issue #7673 (25 Nov 2026)", url: "https://github.com/mccorvie/riemann-masullo/issues/7673" },
            ]}
          />
                </>
              ),
            },
          ]}
        />
        <Links
          items={[
            { to: ["concept", "rh", "architecture"], label: ["The RH proof, version by version (RH page, section 2, third tab)", "RH 證明，一版一版來看（RH 頁第 2 節，第三個分頁）"] },
            { to: ["concept", "method", "plan"], label: ["A plan made of sorrys", "用 sorry 搭出計畫"] },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 3 */}
      <Section page={PAGE} id="together" n={3} title={SECTIONS[2].title}>
        <P
          t={[
            "**How mathematicians work together today.** Most papers are written in LaTeX, and many of them on Overleaf, a shared online editor where coauthors in different countries edit one copy, leave comments and look back through its history. Underneath, Overleaf can sync a project with git and GitHub, the same version control that software runs on, and preprints on arXiv carry their own versions, v1, v2, v3. So collaboration across borders already works, for the *words*.",
            "**數學家今天怎麼合作。** 大多數論文用 LaTeX 寫，其中很多在 Overleaf 上寫：一個共享的線上編輯器，不同國家的合作者編輯同一份稿子、留言、回看它的歷史紀錄。在底下，Overleaf 可以把專案和 git、GitHub 同步，也就是軟體所依靠的那套版本控制；arXiv 上的預印本也有自己的版本：v1、v2、v3。所以跨越國界的合作早就行得通，只是對象是*文字*。",
          ]}
        />
        <Figure caption={["The same version control underneath; a different check on top. Compiling LaTeX checks that the paper typesets, not that its mathematics is right.", "底下是同一套版本控制；上面的檢查不同。編譯 LaTeX 只檢查論文排得出版面，不檢查其中的數學對不對。"]}>
          <PaperStacks />
        </Figure>
        <P
          t={[
            "What the paper's stack lacks is a gate. Two coauthors can merge their edits without either checking the other's argument, and a referee meets the result months later. A Lean project keeps everything mathematicians already use, shared files, history, comments, and adds the check.",
            "論文這一疊缺的是一道關卡。兩位合作者可以合併彼此的修改，卻沒有人檢查對方的論證；審稿人要幾個月後才看到結果。Lean 專案保留了數學家已經在用的一切：共享的檔案、歷史、留言，再加上檢查。",
          ]}
        />
        <P
          t={[
            "Software goes one step further with the same git: branches, pull requests and continuous integration. Each contribution is a small change that a machine tests before it is merged. Contributors need not know or trust each other, live in the same country, or be awake at the same time. Lean brings this to mathematics and adds what software lacks: **a test that is complete**. If the kernel accepts a lemma, the lemma is proved, whoever wrote it.",
            "軟體用同一套 git 再多走一步：分支、pull request、持續整合。每一份貢獻都是一個小改動，在合併之前先由機器測試。貢獻者不必彼此認識或信任，不必住在同一個國家，也不必在同一個時段醒著。Lean 把這一套帶進數學，還加上軟體沒有的東西：**一個完整的測試**。只要核心接受一條引理，它就證明了，不管是誰寫的。",
          ]}
        />
        <Figure caption={["Many branches, one main. Every branch, from a person or an agent, meets the same gate before it merges. The agent's first attempt is rejected; it forks a local branch, fixes the step, merges the fix back into its own branch, and passes. Contributors are illustrative.", "許多分支，一條 main。每個分支，不論來自人還是代理，合併前都要通過同一道關卡。代理第一次被拒絕；它分出一條本地分支、修好那一步、把修正合併回自己的分支，再通過關卡。貢獻者僅為示意。"]}>
          <GitFlow />
        </Figure>
        <Table
          head={[
            ["Project", "專案"],
            ["How people worked together", "怎麼合作"],
            ["Who checked", "誰來檢查"],
            ["Scale and speed", "規模與速度"],
          ]}
          rows={[
            [
              ["**Polymath1** (2009)", "**Polymath1**（2009）"],
              ["Comments on Tim Gowers's blog", "Tim Gowers 部落格的留言"],
              ["people, reading each other", "人，互相閱讀"],
              ["An elementary proof of density Hales–Jewett outlined in about six weeks; the write-up took months.", "約六週內勾勒出密度 Hales–Jewett 定理的初等證明；寫成論文花了好幾個月。"],
            ],
            [
              ["**Liquid Tensor Experiment** (2020–22)", "**液態張量實驗**（2020–22）"],
              ["GitHub and Zulip, led by Johan Commelin", "GitHub 與 Zulip，由 Johan Commelin 帶領"],
              ["the Lean kernel", "Lean 核心"],
              ["Scholze's challenge of 5 Dec 2020, complete on 14 Jul 2022.", "Scholze 2020 年 12 月 5 日提出挑戰，2022 年 7 月 14 日完成。"],
            ],
            [
              ["**Equational Theories Project** (2024–25)", "**方程理論計畫**（2024–25）"],
              ["GitHub, with automated provers, led by Terence Tao", "GitHub 加上自動證明器，由陶哲軒帶領"],
              ["the Lean kernel", "Lean 核心"],
              ["All 22,028,942 implications between 4,694 laws settled in Lean by 14 Apr 2025.", "4,694 條定律之間全部 22,028,942 條蘊涵，到 2025 年 4 月 14 日都在 Lean 中解決。"],
            ],
            [
              ["[**riemann-masullo**](https://github.com/mccorvie/riemann-masullo) (Nov 2026)", "[**riemann-masullo**](https://github.com/mccorvie/riemann-masullo)（2026 年 11 月）"],
              ["GitHub; people and their coding agents", "GitHub；人和他們的程式代理"],
              ["the Lean kernel", "Lean 核心"],
              ["About 2,660 pull requests from about ninety people; about 13,200 theorems of a 940-page draft stated in four days.", "約九十人、約 2,660 個 pull request；四天內把 940 頁草稿中約 13,200 條定理寫成陳述。"],
            ],
          ]}
        />
        <P
          t={[
            "The change is where trust lives. In Polymath everyone had to read everyone; the project was limited by how much its strongest participants could read. With Lean, **trust moves from the person to the check**: a maintainer reviews what a pull request *states*, not every line of how it proves it. That is what lets a stranger, a student or an agent contribute, and it is why a mathematics project is no longer bounded by a department, a country or a time zone: the build runs around the clock, and the same gate stands for everyone.",
            "改變的是信任所在的地方。在 Polymath 裡，每個人都得讀每個人的東西；專案的上限，就是最強的參與者讀得了多少。有了 Lean，**信任從人身上移到檢查上**：維護者審的是 pull request *陳述了什麼*，而不是它怎麼證明的每一行。正因如此，陌生人、學生或代理都能貢獻；也因此，一個數學專案不再受限於一個系所、一個國家或一個時區：建置日夜不停，關卡對每個人都一樣。",
          ]}
        />
        <Callout kind="warn" title={["What the gate does not check", "這道關卡不檢查什麼"]}>
          <P
            t={[
              "The kernel checks proofs, not intentions. A statement with a wrong definition, or one that says something other than the paper, can pass and be merged. So the human work that does not go away in a git project is **reviewing statements and definitions**: the maintainers' job, and the reason the [riemann-masullo](https://github.com/mccorvie/riemann-masullo) issue tracker discusses wording, not proofs.",
              "核心檢查的是證明，不是意圖。一條定義寫錯、或說的跟論文不一樣的陳述，也可能通過並被合併。所以在 git 專案裡，不會消失的人的工作是**審查陳述與定義**：這是維護者的工作，也是 [riemann-masullo](https://github.com/mccorvie/riemann-masullo) 的 issue 討論的是措辭、不是證明的原因。",
            ]}
          />
          <SiteLink to={["concept", "limits", "as-written"]} label={["A proof checks the statement as written", "證明只檢查寫下來的陳述"]} />
        </Callout>
        <Sources
          items={[
            { label: "Overleaf, Git integration (documentation)", url: "https://www.overleaf.com/learn/how-to/Git_integration" },
            { label: "T. Gowers, Is massively collaborative mathematics possible? (27 Jan 2009)", url: "https://gowers.wordpress.com/2009/01/27/is-massively-collaborative-mathematics-possible/" },
            { label: "Lean community, Completion of the Liquid Tensor Experiment (14 Jul 2022)", url: "https://leanprover-community.github.io/blog/posts/lte-final" },
            { label: "T. Tao et al., The Equational Theories Project (arXiv:2512.07087)", url: "https://arxiv.org/abs/2512.07087" },
            { label: "The Equational Theories Project (project page)", url: "https://teorth.github.io/equational_theories" },
            { label: "R. McCorvie et al., a crowdsourced Lean formalization of Masullo's draft (GitHub)", url: "https://github.com/mccorvie/riemann-masullo" },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 4 */}
      <Section page={PAGE} id="analogy" n={4} title={SECTIONS[3].title}>
        <P
          t={[
            "Software engineers met this switch first, so their words fit. In Lean the fit is close to literal: a statement is a type, a proof is a program, and the kernel is a type checker.",
            "軟體工程師先遇到這個轉變，所以他們的詞彙很合用。在 Lean 裡，這個對應幾乎是字面上的：陳述是型別，證明是程式，核心是型別檢查器。",
          ]}
        />
        <Table
          head={[
            ["Software", "軟體"],
            ["Mathematics (Lean)", "數學（Lean）"],
            ["Why they match", "為什麼對得上"],
          ]}
          rows={[
            [["spec / interface", "規格／介面"], ["the formal statement (`Challenge.lean`)", "形式化陳述（`Challenge.lean`）"], ["Fixed first; everything else must satisfy it.", "最先固定；其他一切都得滿足它。"]],
            [["implementation", "實作"], ["the proof", "證明"], ["Can be rewritten freely while the interface stays.", "介面不變時，可以自由改寫。"]],
            [["layers of abstraction", "抽象層"], ["levels of lemmas: statement, main lemmas, details", "引理的層次：陳述、主要引理、細節"], ["Each layer uses only the interfaces below it.", "每一層只用到下一層的介面。"]],
            [["unit test", "單元測試"], ["a lemma checked by the kernel", "核心檢查過的引理"], ["Small, checked on its own, reused.", "小、可單獨檢查、可重複使用。"]],
            [["integration test", "整合測試"], ["the main theorem builds with no `sorry`", "主定理建置成功、沒有 `sorry`"], ["All the parts fit together.", "所有零件拼得起來。"]],
            [["continuous integration", "持續整合"], ["`lake build` on every change", "每次改動都跑 `lake build`"], ["Nothing merges unchecked.", "沒檢查過的東西不能合併。"]],
            [["code review", "程式碼審查"], ["statement and definition review", "陳述與定義的審查"], ["People check intent; machines check the rest.", "人檢查意圖；機器檢查其餘。"]],
            [["refactor", "重構"], ["a shorter proof of the same statements", "同樣陳述的更短證明"], ["17.4M → 113k lines, 25 Nov 2026.", "1740 萬 → 11.3 萬行，2026/11/25。"]],
            [["package manager", "套件管理器"], ["Mathlib, Reservoir, the build cache", "Mathlib、Reservoir、建置快取"], ["Find, version and reuse what exists.", "找到、加版本、重複使用已有的成果。"]],
            [["technical debt", "技術債"], ["`sorry`s, extra axioms, junk-value definitions", "`sorry`、多餘的公理、垃圾值定義"], ["Works today, costs later.", "今天能用，以後要還。"]],
            [["a spec bug", "規格錯誤"], ["a wrong definition", "錯誤的定義"], ["Every test passes, and the program is still wrong.", "所有測試都過了，程式還是錯的。"]],
            [["architecture document", "架構文件"], ["the blueprint", "藍圖（blueprint）"], ["The plan people read before the code.", "人在讀程式碼之前先讀的計畫。"]],
            [["user documentation", "使用者文件"], ["the paper written for people", "寫給人看的論文"], ["How humans actually use the result.", "人實際上怎麼使用這個結果。"]],
          ]}
        />
        <Figure caption={["Test-driven development's loop. Switch the labels: in Lean it is not a metaphor, it is how a proof is built.", "測試驅動開發的迴圈。切換標籤看看：在 Lean 裡這不是比喻，而是證明的實際做法。"]}>
          <TddCycle />
        </Figure>
        <P
          t={[
            "Test-driven development (TDD) writes the test first, watches it fail, makes it pass, then cleans up. Lean mathematics already works this way: the statement is written first and the proof is `sorry` (red); the kernel accepts a finished proof (green); a refactor shortens it while the statement stays (and the kernel re-checks). Large formalization projects describe the same idea as *spec-driven development*.",
            "測試驅動開發（TDD）先寫測試、看它失敗、讓它通過、再整理。Lean 數學本來就是這樣做的：先寫陳述，證明是 `sorry`（紅）；核心接受完成的證明（綠）；重構讓證明變短而陳述不變（核心再查一次）。大型形式化專案把同一個想法稱為*規格驅動開發*。",
          ]}
        />
        <Figure caption={["Three eras, developer and mathematician side by side. In the last step the mathematician's column changes the most.", "三個時代，開發者與數學家並排。最後一步裡變化最大的是數學家這一欄。"]}>
          <Eras />
        </Figure>
        <P
          t={[
            "Here is the point of the analogy. When people wrote every line, tests were a discipline many developers skipped: the author knew the code. Once AI writes most of the code, nobody knows every line, and **the only way to trust code you did not read is engineering practice**: specs, tests, CI, review. AI-native programming does not need less engineering; it needs more. Mathematics is making the same switch. A proof written by hand did not need a machine check, because its author understood every step. A proof written with AI does, and so mathematics needs engineering practice of its own.",
            "這個類比的重點在這裡。當人寫每一行的時候，測試是許多開發者會略過的紀律：作者認得程式碼。一旦 AI 寫了大部分程式，就沒有人認得每一行，**要信任你沒讀過的程式碼，唯一的辦法是工程實踐**：規格、測試、CI、審查。AI 原生的程式開發不是需要更少的工程，而是更多。數學正經歷同樣的轉變。手寫的證明不需要機器檢查，因為作者理解每一步；與 AI 一起寫的證明需要，所以數學也需要自己的工程實踐。",
          ]}
        />
        <Links
          items={[
            { to: ["concept", "method", "statement"], label: ["From words to a formal statement", "從文字到形式化陳述"] },
            { to: ["concept", "limits", "definitions"], label: ["Wrong definitions, and how to catch them", "錯誤的定義，以及怎麼抓出來"] },
          ]}
        />
        <Sources
          items={[
            { label: "Abstraction boundaries and spec driven development in pure mathematics (arXiv:2309.14870)", url: "https://arxiv.org/abs/2309.14870" },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 5 */}
      <Section page={PAGE} id="review" n={5} title={SECTIONS[4].title}>
        <P
          t={[
            "Refereeing assumes a person can read the whole proof. At the scale of the RH proof that assumption fails, and it fails for arithmetic reasons before any question of skill. Choose a reading speed and see:",
            "審稿的前提是一個人能讀完整份證明。到了 RH 證明的規模，這個前提就不成立，而且在談能力之前，光是算術就不成立。選一個閱讀速度看看：",
          ]}
        />
        <Figure caption={["Line-by-line reading time for the three editions of the same proof. The refactor moves it from a career to weeks.", "同一份證明三個版本的逐行閱讀時間。重構把它從一輩子的工作，變成幾週的工作。"]}>
          <ReadingBudget />
        </Figure>
        <P
          t={[
            "Programming hit the same wall. Nobody reviews machine-generated code line by line at scale; review moves to the interfaces, the tests, the architecture, and the spots where risk concentrates. The same move is open to mathematics, because Lean separates what must be read from what need not be:",
            "程式開發撞過同一道牆。沒有人會逐行審查大量機器生成的程式碼；審查轉移到介面、測試、架構，以及風險集中的地方。數學也可以這樣做，因為 Lean 把「必須讀的」和「不必讀的」分開了：",
          ]}
        />
        <Table
          head={[
            ["Where human attention goes", "人的注意力放在哪裡"],
            ["Traditional", "傳統"],
            ["AI-native", "AI 原生"],
          ]}
          rows={[
            [["Every step of the proof", "證明的每一步"], ["**all of it**", "**全部**"], ["the kernel does it", "交給核心"]],
            [["The statement", "陳述"], ["often implicit", "常常是隱含的"], ["**read closely**: it is the spec", "**仔細讀**：它就是規格"]],
            [["Definitions", "定義"], ["trusted from the literature", "相信文獻"], ["**read closely**, tested with examples", "**仔細讀**，用例子測試"]],
            [["Axioms", "公理"], ["rarely asked", "很少過問"], ["**audited**: `#print axioms`", "**稽核**：`#print axioms`"]],
            [["Architecture", "架構"], ["in the author's head", "在作者腦中"], ["**the blueprint and the maps**", "**藍圖與地圖**"]],
            [["Ideas", "想法"], ["mixed with checking", "和檢查混在一起"], ["**freed for it**: what is new, what generalizes", "**專心於此**：什麼是新的、什麼可推廣"]],
          ]}
        />
        <P
          t={[
            "This is why the new workflow is **not a refinement of refereeing**. An AI that helps a referee read faster still scales with the number of lines. The AI-native workflow changes *what is read*: people read the statement, the definitions, the axioms and the architecture, and spend the time saved on ideas. Everything else is machine-checked.",
            "這就是為什麼新的工作流**不是審稿的小改良**。幫審稿人讀得更快的 AI，仍然隨行數增長。AI 原生的工作流改變的是*讀什麼*：人讀陳述、定義、公理與架構，把省下來的時間花在想法上。其餘的一切都由機器檢查。",
          ]}
        />
        <Callout kind="note" title={["The other side", "另一面"]}>
          <P
            t={[
              "This moves the risk; it does not remove it. A wrong statement, checked perfectly, is still wrong, and Michael Harris's objection stands: a proof nobody understands has left the shared conversation of mathematics. Both points argue for the same thing: human attention concentrated where machines cannot help, and a proof for people as part of the work, not an afterthought.",
              "這是把風險移位，不是把它消除。一條錯的陳述，就算檢查得再完美，還是錯的；而 Michael Harris 的反對依然成立：一個沒人理解的證明，已經離開了數學共同的對話。這兩點指向同一件事：人的注意力要集中在機器幫不上忙的地方，而寫給人看的證明是工作的一部分，不是事後補上的。",
            ]}
          />
          <Links
            items={[
              { to: ["concept", "views", "sceptic"], label: ["The sceptic's case: Michael Harris", "懷疑者的論點：Michael Harris"] },
              { to: ["concept", "method", "two-languages"], label: ["One proof, two languages", "一個證明，兩種語言"] },
            ]}
          />
        </Callout>
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 6 */}
      <Section page={PAGE} id="engineering" n={6} title={SECTIONS[5].title}>
        <P
          t={[
            "Computer science has software engineering beside it: the practice of building, testing and maintaining large systems. This site expects mathematics to grow the same companion, **mathematics engineering**: the practice of building, checking, refactoring and maintaining large bodies of formal mathematics, and of turning them back into understanding. Its roles already exist in projects like Mathlib, even if few people hold them full-time:",
            "電腦科學旁邊有軟體工程：建置、測試、維護大型系統的實務。本站預期數學也會長出同樣的夥伴，**數學工程**：建置、檢查、重構與維護大量形式化數學，並把它們轉回理解的實務。它的角色在 Mathlib 這樣的專案裡已經存在，只是很少有人全職擔任：",
          ]}
        />
        <Table
          head={[
            ["Role", "角色"],
            ["What they do", "做什麼"],
            ["In software", "在軟體裡"],
          ]}
          rows={[
            [["statement designer", "陳述設計者"], ["Turns a question into a formal statement that says exactly what is meant.", "把問題寫成形式化陳述，精確說出本意。"], ["product / API designer", "產品／API 設計者"]],
            [["proof architect", "證明架構師"], ["Plans the blueprint: which lemmas, in which order, which abstractions.", "規劃藍圖：哪些引理、什麼順序、哪些抽象。"], ["software architect", "軟體架構師"]],
            [["library maintainer", "函式庫維護者"], ["Keeps Mathlib-like libraries consistent, reviewed and reusable.", "讓 Mathlib 這類函式庫保持一致、經過審查、可重複使用。"], ["open-source maintainer", "開源維護者"]],
            [["refactorer", "重構者"], ["Shortens and clarifies proofs behind fixed statements.", "在陳述固定的前提下，讓證明變短、變清楚。"], ["refactoring engineer", "重構工程師"]],
            [["infrastructure engineer", "基礎設施工程師"], ["Distributed builds, caches, sandboxes, independent kernels.", "分散式建置、快取、沙盒、獨立核心。"], ["DevOps / SRE", "DevOps／SRE"]],
            [["translator", "翻譯者"], ["Writes the proof for people, linked to the Lean, and back.", "把證明寫給人看，並與 Lean 互相對應。"], ["technical writer", "技術寫作者"]],
            [["reviewer", "審查者"], ["Judges statements, definitions and what matters.", "評判陳述、定義，以及什麼重要。"], ["code reviewer", "程式碼審查者"]],
          ]}
        />
        <Callout kind="note" title={["The facilities big mathematics needs", "大數學需要的設施"]}>
          <P
            t={[
              "Mathematics was long the last science that needed almost no instruments. For its largest problems that is changing: big physics needs shared facilities like CERN, and big mathematics is starting to need its own, with mathematics engineering and large-scale computing as basic tools:",
              "數學長久以來是最後一門幾乎不需要儀器的科學。對最大的那些問題，情況正在改變：大物理需要 CERN 這樣的共享設施，大數學也開始需要自己的設施，以數學工程與大規模運算為基本工具：",
            ]}
          />
          <List
            items={[
              [
                "**Distributed Lean**: building and checking a proof spread over many machines, rather than one large server.",
                "**分散式 Lean**：讓一份證明的建置與檢查可以分散到許多台機器上，而不必靠一台大型伺服器。",
              ],
              [
                "**A central library of formal proofs**, like Python's pip: everything already formalized can be found, versioned and reused (Lean has the beginnings: Mathlib, its shared build cache, and the package index Reservoir).",
                "**一個形式化證明的中央函式庫**，像 Python 的 pip 那樣：所有已形式化的成果都找得到、有版本、可以重複使用（Lean 已有雛形：Mathlib、它共享的建置快取，以及套件索引 Reservoir）。",
              ],
              [
                "**Instruments for seeing**, like CERN's detectors and reconstruction software: tools that turn millions of lines into shapes and structure a person can read, such as maps, dependency graphs, and natural-language proofs linked to the code. The proof maps on the RH page are this site's small front panel for such an instrument.",
                "**看得見的儀器**，像 CERN 的探測器與重建軟體：把數百萬行機器程式碼降成人看得懂的形狀與結構的工具，例如地圖、依賴圖，以及和程式碼一步步對照的自然語言證明。RH 頁上的證明地圖，就是本站為這種儀器做的一小塊前端面板。",
              ],
              [
                "**A path for new mathematics**: a new concept, once invented, enters that library and shortens everyone's next path.",
                "**一條讓新數學進來的路**：一個新概念一旦被發明，就收進這個函式庫，縮短所有人的下一條路。",
              ],
            ]}
          />
          <SiteLink to={["concept", "rh", "maps"]} label={["The two maps of the RH proof", "RH 證明的兩張地圖"]} />
        </Callout>
        <Callout kind="note" title={["pip and Mathlib: a package manager for mathematics", "pip 與 Mathlib：數學的套件管理器"]}>
          <P
            t={[
              "Python programmers rarely write their own linear algebra. They type `pip install numpy` and build on decades of shared, tested work. **Mathlib** is that for Lean: one shared library of formalized mathematics, maintained by a community, reviewed like open-source code, and reused by every project that depends on it.",
              "Python 程式設計師很少自己寫線性代數。他們打 `pip install numpy`，就站在幾十年共享、測試過的成果上。**Mathlib** 就是 Lean 的這個東西：一個共享的形式化數學函式庫，由社群維護、像開源程式碼一樣審查，並被每個依賴它的專案重複使用。",
            ]}
          />
          <Figure caption={["Two stacks. Your work sits on a shared library, which sits on the language.", "兩疊。你的工作放在共享函式庫上，函式庫放在語言上。"]}>
            <DependencyStacks />
          </Figure>
          <Table
            head={[
              ["Python", "Python"],
              ["Lean", "Lean"],
            ]}
            rows={[
              [["PyPI, the package index", "PyPI，套件索引"], ["Reservoir, the Lean package index", "Reservoir，Lean 的套件索引"]],
              [["`pip install numpy`", "`pip install numpy`"], ["`require mathlib` in the lakefile, then `lake update`", "在 lakefile 寫 `require mathlib`，再執行 `lake update`"]],
              [["`import numpy`", "`import numpy`"], ["`import Mathlib`", "`import Mathlib`"]],
              [["a lock file pins exact versions", "鎖定檔固定確切版本"], ["`lake-manifest.json` pins exact versions", "`lake-manifest.json` 固定確切版本"]],
              [["prebuilt wheels: no compiling", "預先建置的 wheel：不必編譯"], ["`lake exe cache get`: the compiled Mathlib, downloaded", "`lake exe cache get`：下載編譯好的 Mathlib"]],
              [["an upgrade can break your code", "升級可能弄壞你的程式"], ["a renamed lemma can break your proof", "一條改了名的引理可能弄壞你的證明"]],
              [["a package can still have bugs", "套件仍可能有錯誤"], ["a lemma in Mathlib is proved; the risk is in definitions and statements", "Mathlib 裡的引理都證明過；風險在定義與陳述"]],
            ]}
          />
          <P
            t={[
              "The facility big mathematics needs is this, at a larger scale: every formalized result findable, versioned and reusable, so nobody proves the same lemma twice, and a new concept, once added, shortens everyone's next proof.",
              "大數學需要的設施就是這個，只是規模更大：每一個形式化的成果都找得到、有版本、可以重複使用，所以沒有人需要把同一條引理證兩次；而一個新概念一旦加進去，就縮短了每個人的下一個證明。",
            ]}
          />
          <Links
            items={[
              { to: ["concept", "maths", "mathlib"], label: ["Mathlib: the big library", "Mathlib：龐大的數學函式庫"] },
              { to: ["skills", "mathlib"], label: ["Mathlib map", "Mathlib 地圖"] },
            ]}
          />
        </Callout>
        <P
          t={[
            "**How training changes: what Go suggests.** When AlphaGo beat Lee Sedol in 2016, many expected human Go to fade. It did not. Professionals now study with engines, and a study of 5.8 million professional moves from 1950 to 2021 found that human decisions became measurably better after superhuman AI arrived, and more novel: players began making moves never seen before. The game did not end; its training changed, and its ceiling rose.",
            "**訓練會怎麼改變：圍棋給的線索。** 2016 年 AlphaGo 擊敗李世乭時，很多人以為人類圍棋會沒落。結果沒有。職業棋手現在跟著引擎研究；一項分析 1950 到 2021 年 580 萬手職業棋步的研究發現，超人 AI 出現之後，人類的決策明顯變好，也更有新意：棋手開始下出前所未見的棋。棋沒有下完；訓練方式變了，天花板升高了。",
          ]}
        />
        <Figure caption={["Go since AlphaGo, beside mathematics since Lean. The last row is a forecast.", "AlphaGo 之後的圍棋，與 Lean 之後的數學並排。最後一列是預測。"]}>
          <GoTimeline />
        </Figure>
        <Table
          head={[
            ["", ""],
            ["Traditional", "傳統"],
            ["AI-native (this site's forecast)", "AI 原生（本站的預測）"],
          ]}
          rows={[
            [["A student learns", "學生學的是"], ["to prove by hand, chapter by chapter", "一章一章學會手寫證明"], ["to prove by hand *and* to state, plan, check and review formally", "手寫證明，*也*學會形式化地陳述、規劃、檢查與審查"]],
            [["A thesis is", "一篇博士論文是"], ["a paper or a few", "一篇或幾篇論文"], ["a paper linked to a checked Lean project", "一篇與經過檢查的 Lean 專案對應的論文"]],
            [["A working week", "一週的工作"], ["mostly working out and checking details", "大多在推細節、查細節"], ["choosing directions, directing agents, reviewing statements, explaining results", "選方向、指揮代理、審陳述、解釋結果"]],
            [["Collaboration", "合作"], ["a few coauthors, often nearby", "少數合作者，常在附近"], ["a repository, open to anyone who passes the gate", "一個儲存庫，對任何能通過關卡的人開放"]],
            [["The scarce skill", "稀缺的能力"], ["stamina for details", "對細節的耐力"], ["taste, judgement, quality control", "品味、判斷、品質把關"]],
          ]}
        />
        <InfoDialog id="learning" label={["Learning with AI: how two mathematicians do it", "用 AI 學習：兩位數學家的做法"]} width="40rem">
          <P
            t={[
              "Training changes, but one thing does not: **understanding is not delivered by reading an answer**, from a textbook or from an AI. Two mathematicians said so in the week after the Riemann announcement.",
              "訓練方式會改變，但有一件事不會：**理解不是讀一個答案就能得到的**，不管答案來自課本還是 AI。黎曼猜想公告後的那一週，兩位數學家都這麼說。",
            ]}
          />
          <List
            items={[
              [
                '**James Maynard** (Oxford, Fields Medal 2022): it is "incredible to be able to talk through a proof with an AI, maybe to get it to walk you through a simple special case of a proof so you can start to build up your intuition". Then he stops: "I get a lot out of having a short chat with an AI, but then I need to go away and really think about things." Even before AI, "just reading the answer in a textbook never really generated my personal understanding"; only when he "ran into brick walls" did he see "why you make some choices and not other choices". He treats an AI as he treats a brilliant colleague: "okay, stop telling me things now".',
                "**James Maynard**（牛津大學，2022 年菲爾茲獎）：「能和 AI 一起把一個證明講一遍，真的很不可思議，也許請它帶你走一遍證明的一個簡單特例，讓你開始建立直覺」。然後他就停下來：「和 AI 短短聊一下，我收穫很多，但接著我需要離開，真正去想這些事情。」早在 AI 之前，「光是讀課本裡的答案，從來沒有真正讓我理解」；直到他「撞上一堵堵牆」，才明白「為什麼要做這些選擇，而不是別的」。他對待 AI 就像對待一位很厲害的同事：「好，現在先別再告訴我了」。",
              ],
              [
                '**Sylvia Serfaty** (Sorbonne Université): her main worry is that mathematicians lose their "intellectual muscles" through disuse, and with them the large-scale vision research needs. The remedy is to keep time for unaided thinking, « comme on continue à faire du jogging alors qu\'on a des voitures » ("the way we keep jogging even though we have cars"), and slow time to let ideas settle.',
                "**Sylvia Serfaty**（索邦大學）：她最擔心的是，數學家因為不用而失去「智力的肌肉」，也跟著失去研究所需要的大格局視野。解方是保留不靠 AI 獨自思考的時間，「就像我們有了汽車，還是繼續慢跑」，以及讓想法慢慢沉澱的時間。",
              ],
              [
                "**And the young.** Maynard: established mathematicians are protected; early-career ones face the short-term disruption, so it is \"incumbent on people who have had the benefit of establishing themselves in the old regime\" to guide them into the new one.",
                "**還有年輕人。** Maynard：資深的數學家受到保護；剛起步的數學家卻要面對短期的動盪，所以「那些在舊制度裡站穩了腳步的人」有責任帶他們進入新的時代。",
              ],
            ]}
          />
          <Watch
            clips={[
              { label: ["Maynard: a simple special case, then pen and paper", "Maynard：簡單特例，然後紙筆"], id: MAYNARD, at: 917 },
              { label: ["Maynard: early-career mathematicians", "Maynard：剛起步的數學家"], id: MAYNARD, at: 1048 },
              { label: ["Serfaty: intellectual muscles, jogging", "Serfaty：智力肌肉、慢跑"], id: SERFATY, at: 1688 },
            ]}
          />
          <P
            t={[
              "**This site's reading:** both fit the Go story. Players study with engines and still play their own games; a student can let an agent walk them through a case, then close it and struggle alone. The Chinese is this site's translation.",
              "**本站的解讀：** 兩人的說法都和圍棋的故事一致。棋手跟著引擎研究，但棋還是自己下；學生可以讓代理帶自己走一遍特例，然後關掉它、自己苦思。中文為本站翻譯。",
            ]}
          />
        </InfoDialog>
        <Sources
          items={[
            {
              label: "M. Shin, J. Kim, B. van Opheusden, T. L. Griffiths, Superhuman artificial intelligence can improve human decision-making by increasing novelty (PNAS, 2023)",
              url: "https://doi.org/10.1073/pnas.2214840120",
            },
            { label: "Reservoir, the Lean package index", url: "https://reservoir.lean-lang.org/" },
            { label: 'Numberphile, "No-one was close to solving The Riemann Hypothesis", with James Maynard (YouTube, 27 Nov 2026)', url: "https://www.youtube.com/watch?v=FMJrEzK1wz4" },
            { label: "France Culture, Les mathématiciens de demain seront-ils des pilotes d'IA ?, with Sylvia Serfaty and François Charles (YouTube, 24 Nov 2026)", url: "https://www.youtube.com/watch?v=OwTbr2XdV28" },
            {
              label: "T. Tao, Unforced Euler singularity, unforced Navier–Stokes singularity, and the generalized Riemann hypothesis (20 Nov 2026)",
              url: "https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/",
            },
          ]}
        />
      </Section>

      {/* ------------------------------------------------------------------------------------------------ 7 */}
      <Section page={PAGE} id="outlook" n={7} title={SECTIONS[6].title}>
        <P
          t={[
            "When the cost of a result falls, people do not do less of it; they do much more. Cheaper software brought more software and more developers, not fewer; engines brought Go to more players, studying at a level once reserved for professionals. This site expects the same for mathematics.",
            "一件事的成本下降時，人不會做得更少，而是做得多得多。更便宜的軟體帶來更多軟體、更多開發者，而不是更少；引擎讓更多人能下圍棋，用過去只屬於職業棋手的水準來研究。本站預期數學也會這樣。",
          ]}
        />
        <Figure caption={["As machines produce more, the first gate (correctness) gets cheap and complete. The gates that remain are people's: is it the right question, and does it matter? Hover or tap a layer.", "機器產出得越多，第一道關卡（正確性）就越便宜、越完整。剩下的關卡屬於人：問的問題對嗎？它重要嗎？滑過或點一層看看。"]}>
          <TasteFunnel />
        </Figure>
        <P
          t={[
            "**Why the statement gate is the hard one.** The kernel's gate is cheap; the statement gate is not. A formal definition rarely stands alone: a statement about fluids rests on real numbers, derivatives, function spaces and integrals, each built on further layers of Mathlib, and confirming that the whole stack means exactly the object a mathematician or physicist has in mind takes deep expertise in both the mathematics and the library. The Navier–Stokes problem shows how much must be pinned down: the domain (all of ℝ³, or a periodic box), which initial data count (smooth, divergence-free, decaying at infinity), and what counts as a smooth solution with bounded energy, or as a blowup. Change one choice and the statement may become easier, harder or a different problem, while every proof of it still checks. In software this is the costliest kind of bug, a correct program for the wrong specification, found late and expensive to undo. Even a first-year theorem shows the trap. Mathlib defines the derivative of a function to be 0 wherever it has none, so its Rolle's theorem (`exists_deriv_eq_zero`) needs no differentiability hypothesis: for $f(x) = |x|$ on $[-1, 1]$ it returns $c = 0$, where the graph has a corner, not a flat tangent. The theorem is true and checked; it simply means less than the Rolle's theorem of a textbook, and a statement built on it can pass every check while saying something other than what its author had in mind.",
            "**為什麼陳述這道關卡最難。** 核心那道關卡很便宜；陳述那道不是。一個形式化定義很少單獨存在：一條關於流體的陳述，建立在實數、導數、函數空間與積分之上，而每一樣又建立在 Mathlib 更底下的好幾層之上；要確認整疊東西說的，正好就是數學家或物理學家心裡想的那個對象，需要同時精通數學與這個函式庫。Navier–Stokes 問題顯示要釘死的東西有多少：定義域（整個 ℝ³，還是週期性的盒子）、哪些初始資料算數（光滑、無散度、在無窮遠處衰減），以及什麼算是能量有界的光滑解、什麼算爆破。改掉其中一個選擇，陳述就可能變得更容易、更難，或變成另一道題，而它的每個證明照樣通過檢查。在軟體裡，這是代價最高的一種錯誤：為錯的規格寫出正確的程式，發現得晚、改起來貴。連大一的定理都看得出這個陷阱。Mathlib 把函數在不可微處的導數定義為 0，所以它的 Rolle 定理（`exists_deriv_eq_zero`）不需要可微的假設：對 $[-1, 1]$ 上的 $f(x) = |x|$，它給出 $c = 0$，而那裡的圖形是一個尖角，不是水平切線。這條定理是真的，也通過了檢查；它只是比課本上的 Rolle 定理說得少，而建立在它上面的陳述，可以通過每一道檢查，說的卻不是作者心裡想的那件事。",
          ]}
        />
        <Links
          items={[
            { to: ["concept", "limits", "definitions"], label: ["Wrong definitions, and how to catch them", "錯誤的定義，以及怎麼抓出來"] },
            { to: ["concept", "method", "comparator"], label: ["Comparator: is it the right theorem?", "Comparator：證的是對的定理嗎？"] },
          ]}
        />
        <Callout kind="note" title={["Before Congress: Terence Tao, 1 December 2026", "在美國國會：陶哲軒，2026 年 12 月 1 日"]}>
          <P
            t={[
              "On 1 December 2026 Terence Tao (UCLA, Fields Medal 2006) testified to the US House Science Committee's Subcommittee on Research and Technology, at a hearing titled \"Innovation at Work: How Artificial Intelligence Is Improving American Lives and Advancing Discovery\". He was one of four witnesses and the only mathematician. His three-page written testimony describes the shift this page describes, as seen by someone it is happening to:",
              "2026 年 12 月 1 日，陶哲軒（UCLA，2006 年菲爾茲獎）在美國眾議院科學、太空與科技委員會的研究與科技小組委員會作證，聽證會題為「工作中的創新：人工智慧如何改善美國人的生活並推進發現」。他是四位證人之一，也是唯一的數學家。他三頁的書面證詞描述的，正是本頁所談的轉變，只是出自一位正身處其中的人：",
            ]}
          />
          <List
            items={[
              [
                "**The scale.** \"Many challenging and long-standing open problems in mathematics have now been solved by AI agents, often with minimal domain expertise required by the humans running them.\"",
                "**規模。**「數學中許多困難而懸而未決已久的問題，現在已經由 AI 代理解決，而操作它們的人往往只需要極少的領域專業。」",
              ],
              [
                "**Understanding comes last (section 5).** \"Traditionally, deep understanding was the prerequisite to solving difficult mathematical problems. With powerful AI, the situation is now inverted: the answers flood in first, but the understanding of where these answers came from, how they connect with the rest of the subject, and which promising new directions they open up, is now lagging behind significantly.\"",
                "**理解排在最後（第 5 節）。**「傳統上，深刻的理解是解決困難數學問題的前提。有了強大的 AI，情況如今反了過來：答案先湧進來，但對這些答案從何而來、如何與這門學科的其他部分相連、又開啟了哪些有希望的新方向的理解，現在明顯落後。」",
              ],
              [
                "**The kernel's gate.** \"AI excels at verifiable tasks, such as mathematical problem solving, where one can rapidly and reliably check if the task was completed correctly.\" Where there is no such check, he warns, \"AI may take dangerous shortcuts when used blindly.\"",
                "**核心這道關卡。**「AI 擅長可驗證的任務，例如數學解題，在那裡人可以快速而可靠地檢查任務是否正確完成。」他警告，在沒有這種檢查的地方，「AI 若被盲目使用，可能會走危險的捷徑。」",
              ],
              [
                "**The statement gate (above).** \"The bottleneck is no longer raw speed or performance; it is the ability to interpret, validate, and deeply understand the tools themselves, as well as the precise objectives we are tasking these tools with.\"",
                "**陳述這道關卡（見上）。**「瓶頸不再是原始的速度或效能；而是詮釋、驗證並深刻理解這些工具本身的能力，以及我們交給這些工具的精確目標。」",
              ],
              [
                "**What he asks for.** To \"vastly increase the pool of people with the training and talent to explain, audit, and control AI systems\"; \"strenuous testing and regulation of new models and capabilities\", the expertise of federal science labs, and fundamental research; and reestablishing the Office of Technology Assessment so that lawmakers get expert advice \"from scientists and mathematicians serving the public interest\".",
                "**他的請求。**「大幅擴大具備解釋、稽核與控制 AI 系統之訓練與才能的人才庫」；「對新模型與新能力進行嚴格的測試與規範」、運用聯邦科學實驗室的專業、支持基礎研究；並重新設立技術評估辦公室（Office of Technology Assessment），讓立法者能得到「為公共利益服務的科學家與數學家」的專業建議。",
              ],
            ]}
          />
          <P
            t={[
              "He is more cautious than this page. He calls mathematics \"a cautionary tale on the unintended consequences of rapid AI deployment\", notes that students turn to AI \"at the cost of developing their own intuition and expertise\", and expects his profession to adapt \"in ways that bolster the understanding of the field, rather than displacing it\". Read with the claims below, it is a reminder that the gates after correctness need people trained to hold them, and that training them is not automatic.",
              "他比本頁更謹慎。他把數學稱為「快速部署 AI 帶來非預期後果的一則警世故事」，指出學生轉向 AI「代價是沒有培養出自己的直覺與專業」，並預期他的專業會調整，「以加強而不是取代這個領域的理解」。和下面的主張一起讀，它提醒我們：正確性之後的那幾道關卡，需要受過訓練的人來把守，而這樣的人不會自動出現。",
            ]}
          />
          <P
            t={[
              "**Checking the headlines.** Some coverage goes further than the written text. It does not ask Congress to \"slow\" AI (it criticises \"rapid and careless deployment of this technology by Silicon Valley\" and asks for testing and regulation), and it names no specific result: not the Riemann hypothesis, not Lean, not Navier–Stokes. Budget figures for the NSF in some reports come from elsewhere in the hearing. This site has checked the written testimony only, not the spoken remarks or the questions.",
              "**核對新聞標題。** 有些報導說得比書面證詞更多。證詞沒有要求國會「放慢」AI（它批評的是「矽谷對這項技術快速而草率的部署」，並要求測試與規範），也沒有點名任何具體結果：沒有黎曼猜想、沒有 Lean、沒有 Navier–Stokes。部分報導中關於 NSF 預算的數字，來自聽證會的其他部分。本站只核對了書面證詞，沒有核對現場發言與問答。",
            ]}
          />
          <Sources
            items={[
              {
                label: "T. Tao, written testimony to the House Subcommittee on Research and Technology (1 Dec 2026, PDF)",
                url: "https://republicans-science.house.gov/_cache/files/1/b/1b0cdc7a-f8cc-42d9-86d3-d1f8baab5d6e/036E778520799175D9D726532D2871C0BDEB25B2B1CEC91EA5B9E3A98E4BA74B.dr.-tao-witness-testimony.pdf",
              },
              {
                label: "House Committee on Science, Space, and Technology: Innovation at Work, hearing page (1 Dec 2026)",
                url: "https://science.house.gov/2026/12/research-and-technology-subcommittee-hearing-innovation-at-work",
              },
            ]}
          />
        </Callout>
        <Callout kind="note" title={["Mid-December 2026: proof indigestion, motivated explanations, and scientific norms", "2026 年 12 月中旬：證明消化不良、動機解說與科學規範"]}>
          <List
            items={[
              [
                "**Science's 2026 Breakthrough of the Year.** *Science* named AI's transformational impact on mathematics its 2026 Breakthrough of the Year (citing the Riemann hypothesis, Navier–Stokes and the wave of AI-generated proofs), while Editor-in-Chief H. Holden Thorp emphasized that lines of verified code mean little until converted into human understanding.",
                "**《Science》2026 年度突破。**《Science》把 AI 對數學的轉型衝擊評選為 2026 年度突破（點出黎曼猜想、Navier–Stokes 與這波 AI 生成證明），同時主編 H. Holden Thorp 強調，驗證過的程式碼若沒有轉化為人類的理解，意義並不大。",
              ],
              [
                "**A new genre of paper: the \"motivated explanation\".** On 2 December Anthropic released a 5-page AI-generated counterexample (and ~3,700-line Lean 4 proof in [anthropics/formal-math](https://github.com/anthropics/formal-math)) to the invariant subspace problem on Hilbert spaces, passing Lean's kernel and `nanoda`. On 14 December Terence Tao posted a 35-page companion paper ([arXiv:2612.21477](https://arxiv.org/abs/2612.21477)) reconstructing the intuition, strategic choices and \"forks in the road\", four days after the [SAIR Foundation](https://sair.foundation) opened registration for its [Understanding Challenge](https://github.com/SAIRcompetition/understanding-challenge-season1) (10 Dec), rewarding exposition and insight over raw proof generation.",
                "**一種新的論文類型：「動機解說」。** 12 月 2 日 Anthropic 公布一份 5 頁的 AI 生成反例（以及收於 [anthropics/formal-math](https://github.com/anthropics/formal-math)、約 3,700 行的 Lean 4 證明），針對希爾伯特空間上的不變子空間問題給出否定解，通過 Lean 核心與 `nanoda`。12 月 14 日陶哲軒發表 35 頁的伴隨論文（[arXiv:2612.21477](https://arxiv.org/abs/2612.21477)），重建當中的直覺、策略選擇與「岔路口」；四天前（12 月 10 日），[SAIR 基金會](https://sair.foundation)才剛開放「[理解挑戰賽](https://github.com/SAIRcompetition/understanding-challenge-season1)」報名，獎勵解說與洞見而非單純的產出證明。",
              ],
              [
                "**Machine-assisted compression of Lean proofs.** Early-December work on the RH proof (Askianakis, [arXiv:2612.00887](https://arxiv.org/abs/2612.00887); Banks, [arXiv:2612.09198](https://arxiv.org/abs/2612.09198); and Zhou, Terzopoulos and Wu, [arXiv:2612.13303](https://arxiv.org/abs/2612.13303), compressing ~30,000 declarations into 113 Lean-verified theorem units and a 7-box Proof Roadmap) shows machines beginning to help translate formal code back into human mathematical language.",
                "**機器協助壓縮 Lean 證明。** 12 月初針對 RH 證明的工作（Askianakis，[arXiv:2612.00887](https://arxiv.org/abs/2612.00887)；Banks，[arXiv:2612.09198](https://arxiv.org/abs/2612.09198)；以及 Zhou、Terzopoulos 與 Wu，[arXiv:2612.13303](https://arxiv.org/abs/2612.13303)，將約 30,000 個宣告壓縮成 113 個經 Lean 驗證的定理單元與一張 7 格路線圖）顯示機器已開始幫忙把形式程式碼翻回人類的數學語言。",
              ],
              [
                "**When passing the kernel breaks scientific norms.** On 7 December Levent Alpöge and an anonymous colleague announced 41 major number-theory statements (the *abc* conjecture, Vojta's conjecture, the Extended Riemann Hypothesis) proved with Claude, later sending ~14.6 million lines of Lean with module, file and theorem names scrambled into random strings. Andrew Sutherland (MIT) de-obfuscated the archive and [independently verified all 41 published statements](https://math.mit.edu/~drew/alpoge-anon-claude/) across multiple Lean kernels, yet on 16 December Álvaro Lozano-Robledo published an open letter on [*Proofs and Prompts*](https://proofsandprompts.com/) (signed by hundreds) condemning the obfuscated release, and on 18 December Alpöge apologized on X citing corporate cryptography safeguards. The kernel is only the first gate: openness, readable mathematics and community norms remain indispensable.",
                "**當通過核心卻破壞了科學規範。** 12 月 7 日，Levent Alpöge 與一位匿名合作者宣布借助 Claude 證出 41 條重要數論陳述（*abc* 猜想、Vojta 猜想、擴展黎曼猜想），稍後提供的約 1,460 萬行 Lean 程式碼卻將模組、檔案與定理名稱打亂成隨機字串。Andrew Sutherland（MIT）反混淆封存檔並在多個 Lean 核心上[獨立驗證全部 41 條陳述](https://math.mit.edu/~drew/alpoge-anon-claude/)，但 Álvaro Lozano-Robledo 仍在 12 月 16 日於 [*Proofs and Prompts*](https://proofsandprompts.com/) 發表公開信（數百人連署）譴責混淆發布，Alpöge 則於 12 月 18 日在 X 致歉並提到公司內部的密碼學安全護欄。核心只是第一道關卡：公開透明、可讀的數學與社群規範仍然不可或缺。",
              ],
            ]}
          />
          <Sources
            items={[
              { label: "Anthropic, anthropics/formal-math (isp-hilbert-spaces, 2 Dec 2026, GitHub)", url: "https://github.com/anthropics/formal-math" },
              { label: "T. Tao, A motivated explanation of the negative solution to the invariant subspace problem (14 Dec 2026, arXiv:2612.21477)", url: "https://arxiv.org/abs/2612.21477" },
              { label: "SAIR Foundation, Understanding Challenge Season 1 (10 Dec 2026)", url: "https://sair.foundation" },
              { label: "Z. Zhou, D. Terzopoulos, Y. N. Wu, Compressing Lean Proofs into Faithful and Concise Human Mathematical Language (8 Dec 2026, arXiv:2612.13303)", url: "https://arxiv.org/abs/2612.13303" },
              { label: "A. Sutherland, independent verification of the 41 statements (MIT, Dec 2026)", url: "https://math.mit.edu/~drew/alpoge-anon-claude/" },
              { label: "Á. Lozano-Robledo, open letter on Proofs and Prompts (16 Dec 2026)", url: "https://proofsandprompts.com/" },
            ]}
          />
        </Callout>
        <Callout kind="tip" title={["This site's position (not a consensus)", "本站的立場（不是共識）"]}>
          <List
            items={[
              [
                "**Mathematics becomes more accessible.** As the cost of research falls, more people can take part: students, engineers, scientists from other fields, anyone whose pull request passes the gate. More workers, and more work.",
                "**數學會變得更容易親近。** 研究的成本下降，能參與的人就更多：學生、工程師、其他領域的科學家，任何 pull request 能通過關卡的人。更多人投入，也有更多工作。",
              ],
              [
                "**Good mathematicians will have more work, not less.** Each can direct far more than they could prove alone, and the demand for direction grows with what machines can carry out.",
                "**好的數學家會有更多工作，而不是更少。** 每個人能指揮的，遠超過自己單獨能證明的；而機器能執行得越多，對方向的需求就越大。",
              ],
              [
                "**Taste and quality control become the essential skills.** When correctness is cheap, the scarce things are choosing good questions, writing statements that mean what they should through every layer of definitions, and recognising an idea worth keeping.",
                "**品味與品質把關會成為最關鍵的能力。** 正確性變便宜之後，稀缺的是選好問題、寫出穿過每一層定義仍然意思正確的陳述，以及認出值得留下的想法。",
              ],
              [
                "**Mathematics can grow much more complicated.** Proofs too long for any one person are now possible and checkable. On 20 November 2026 Terence Tao listed, besides the Lean proof of the Riemann hypothesis, a claimed blowup for the unforced Navier–Stokes equations, \"technically human-readable\" and formalized in Lean but still needing a professionally written proof; neither result is digested yet. They look like the beginning of a new era, not its end.",
                "**數學可以變得複雜得多。** 長到任何一個人都扛不動的證明，現在做得出來、也查得了。2026 年 11 月 20 日，陶哲軒除了黎曼猜想的 Lean 證明，還列出一個宣稱的無外力 Navier–Stokes 方程爆破：「技術上人可讀」、已在 Lean 中形式化，但仍需要一份正式、專業寫成的證明；兩者都還沒被消化。它們看起來是一個新時代的開始，而不是結束。",
              ],
              [
                "**Machine proofs will be translated for people.** The refactor took the RH proof from 17.4 million lines to 113,000 in five days: from beyond any career to within reach of a small team, by the arithmetic of section 5. The first expository papers and Lean-verified compressed roadmaps ([arXiv:2612.09198](https://arxiv.org/abs/2612.09198), [arXiv:2612.13303](https://arxiv.org/abs/2612.13303)) arrived in early December, though as of 19 December 2026 a complete proof written for people is still the next milestone, and [Do we understand the Riemann Hypothesis proof yet?](https://doweunderstandtheriemannhypothesisproofyet.com/) still answers \"No\". Mathematicians sound hopeful: Sylvia Serfaty expects the 250,000 pages of Claude's word-for-word translation to shrink to hundreds, and James Maynard expects to understand the proof within a year or two.",
                "**機器證明會被翻譯給人看。** 重構在五天內把 RH 證明從 1740 萬行變成 11.3 萬行：照第 5 節的算法，從任何人一輩子都讀不完，變成一個小團隊讀得完。第一批解說論文與經 Lean 驗證的壓縮路線圖（[arXiv:2612.09198](https://arxiv.org/abs/2612.09198)、[arXiv:2612.13303](https://arxiv.org/abs/2612.13303)）已在 12 月初出現，不過截至 2026 年 12 月 19 日，一份完整寫給人看的證明仍是下一個里程碑，[Do we understand the Riemann Hypothesis proof yet?](https://doweunderstandtheriemannhypothesisproofyet.com/) 仍回答「No」。數學家們聽起來是樂觀的：Sylvia Serfaty 預期 Claude 那份逐字翻譯的 25 萬頁會縮到幾百頁，James Maynard 預期自己一兩年內就能理解這個證明。",
              ],
              [
                "**Training and daily work will look very different**, as they did in Go and in programming: less time on details a machine can check, more on direction, statements, review and explanation.",
                "**訓練與日常工作會變得很不一樣**，就像圍棋與程式開發那樣：少花時間在機器能檢查的細節上，多花時間在方向、陳述、審查與解釋上。",
              ],
            ]}
          />
          <P
            t={[
              "**What mathematics needs is a new, AI-native workflow, with engineering practice at its core, not a small refinement of the old one.**",
              "**數學需要的是一套全新的、以工程實踐為核心的 AI 原生工作流，而不是對舊工作流的小修小補。**",
            ]}
          />
        </Callout>
        <InfoDialog id="other-side" label={["The other side: what this position must answer", "另一面：這個立場必須回答的事"]} width="40rem">
          <List
            items={[
              [
                "**More is not the goal.** François Charles (École normale supérieure, on France Culture, 24 November 2026): « le but de la science ce n'est certainement pas de produire plus de textes plus vite » (\"the aim of science is certainly not to produce more texts faster\"); what matters is \"intellectual work of quality and ambition\". This site agrees: \"more mathematics\" counts only if the taste gates above hold.",
                "**更多不是目的。** François Charles（巴黎高等師範學院，2026 年 11 月 24 日在法國文化電台）：「科學的目的絕對不是更快地產出更多文字」；重要的是「有品質、有企圖心的智力工作」。本站同意：「更多的數學」只有在上面那幾道品味的關卡守得住時才算數。",
              ],
              [
                "**What gains value.** Sylvia Serfaty, on the same programme: results as such will become easy, and so less valued; what will count is « une vision, un programme de recherche, de poser des questions intéressantes » (\"a vision, a research programme, asking interesting questions\"), new theories and new branches. Mathematicians will be « des sortes de mathématiciens de film de science-fiction, c'est-à-dire qui vont piloter des IA » (\"a kind of science-fiction-film mathematician, people who pilot AIs\").",
                "**什麼會變得更有價值。** Sylvia Serfaty 在同一個節目裡說：結果本身會變得容易，因此不再那麼被看重；重要的會是「一個願景、一個研究計畫、提出有趣的問題」，新的理論與新的分支。數學家會成為「某種科幻電影裡的數學家，也就是駕駛 AI 的人」。",
              ],
            ]}
          />
          <Watch
            clips={[
              { label: ["Charles: not more texts faster", "Charles：不是更快產出更多文字"], id: SERFATY, at: 1159 },
              { label: ["Serfaty: vision and questions", "Serfaty：願景與問題"], id: SERFATY, at: 1257 },
              { label: ["Serfaty: piloting AIs", "Serfaty：駕駛 AI"], id: SERFATY, at: 1285 },
            ]}
          />
          <P
            t={[
              "Translations are this site's. None of this refutes the position above; each names a condition it depends on: taste, and questions worth asking.",
              "譯文為本站翻譯。這些都沒有推翻上面的立場；每一條都點出它所依賴的一個條件：品味，以及值得問的問題。",
            ]}
          />
          <Sources
            items={[
              { label: "France Culture, Les mathématiciens de demain seront-ils des pilotes d'IA ? (YouTube, 24 Nov 2026)", url: "https://www.youtube.com/watch?v=OwTbr2XdV28" },
            ]}
          />
        </InfoDialog>
        <P
          t={[
            "Formalizer is built for that workflow: problems with fixed statements, Lean as the gate, maps for seeing, and the natural-language half kept beside the code.",
            "Formalizer 就是為這套工作流而做的：陳述固定的題目、以 Lean 為關卡、看得見的地圖，以及放在程式碼旁邊的自然語言那一半。",
          ]}
        />
        <Links
          items={[
            { to: ["concept", "rh"], label: ["The Riemann case: AI + human, step by step", "黎曼案例：AI + 人，一步一步看"] },
            { to: ["concept", "rh", "architecture"], label: ["Tao's digestion ladder (RH page, section 2, second tab)", "陶哲軒的消化階梯（RH 頁第 2 節，第二個分頁）"] },
            { to: ["concept", "views", "stance"], label: ["Where Formalizer stands", "Formalizer 的立場"] },
            { to: ["problems", "research"], label: ["Try it: the research workspace", "動手試：研究工作區"] },
          ]}
        />
        <Sources
          items={[
            {
              label: "T. Tao, Unforced Euler singularity, unforced Navier–Stokes singularity, and the generalized Riemann hypothesis (20 Nov 2026)",
              url: "https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/",
            },
            { label: "C. Fefferman, Existence and smoothness of the Navier–Stokes equation (Clay Mathematics Institute, official problem description)", url: "https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf" },
            { label: "openai/NavierStokesAndEuler: the Navier–Stokes and Euler challenges in Lean (Formalizer's flagship problem)", url: "https://github.com/openai/NavierStokesAndEuler" },
          ]}
        />
        <p className="text-xs text-gray-500">{pick(["Facts about November 2026 are as of 27 November 2026, with sources on the RH page; Tao's testimony of 1 December 2026 is quoted from the written text as posted by the committee (checked 3 December 2026); December 2026 developments (the digestion papers, the invariant subspace problem, the Understanding Challenge, and the 7–18 December obfuscated-code dispute) are as of 19 December 2026.", "關於 2026 年 11 月的事實截至 2026 年 11 月 27 日，出處見 RH 頁；陶哲軒 2026 年 12 月 1 日的證詞引自委員會公布的書面文字（2026 年 12 月 3 日核對）；2026 年 12 月的發展（消化論文、不變子空間問題、理解挑戰賽與 12 月 7–18 日的混淆程式碼爭議）截至 2026 年 12 月 19 日，中文為本站翻譯。"])}</p>
      </Section>
    </Page>
  );
}
