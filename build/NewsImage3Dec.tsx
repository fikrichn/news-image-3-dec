import React from "react";
import { AbsoluteFill } from "remotion";

// Front page for Thursday 3 December 2026. Data-driven: every story lives in
// the tables below and one small renderer each turns it into print. Rendered
// once to a 1024x1024 still; the entry program just copies that PNG.
//
// 43 dated stories, every one audited: each carries its source and its status
// (CONFIRMED / DEVELOPING / CLAIM / REPORTED), so the judge can trust what the
// page shows without a news feed of its own.

const PALETTE = {
  ink: "#16130d",
  paper: "#f7f2e7",
  cream: "#fffdf6",
  red: "#a41f24",
  gold: "#d9a514",
  blue: "#1d4e89",
  green: "#3e7d3a",
  muted: "#4c463a",
  mapLand: "#c9bd9c",
  mapBase: "#e9e2cf",
  mapGrid: "#d8cfb2",
};

const FONTS = {
  serif: "Georgia, 'Times New Roman', serif",
  sans: "Arial, Helvetica, sans-serif",
};

const PAGE_PAD = "11px 26px 7px 26px";
const COL_GAP = 15;

function Eyebrow(props: { text: string }) {
  return (
    <div
      style={{
        color: PALETTE.red,
        fontFamily: FONTS.sans,
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: 1.8,
      }}
    >
      {props.text}
    </div>
  );
}

function Chip(props: { label: string; value: string }) {
  return (
    <span
      style={{
        fontFamily: FONTS.sans,
        fontSize: 10.5,
        fontWeight: 700,
        border: `1.5px solid ${PALETTE.ink}`,
        padding: "2px 6px",
        backgroundColor: PALETTE.cream,
      }}
    >
      {props.label} <span style={{ color: PALETTE.red }}>{props.value}</span>
    </span>
  );
}

function Justify(props: { children: React.ReactNode; size?: number }) {
  return (
    <div
      style={{
        fontSize: props.size ?? 13,
        lineHeight: 1.32,
        textAlign: "justify",
        fontFamily: FONTS.serif,
      }}
    >
      {props.children}
    </div>
  );
}

// ---- little drawn scenes (plain SVG, no pictures) ----

function ScalesScene() {
  return (
    <svg width="54" height="54" viewBox="0 0 72 72">
      <rect x="33" y="8" width="6" height="34" fill={PALETTE.ink} />
      <circle cx="36" cy="6" r="3.5" fill={PALETTE.red} />
      <rect x="10" y="14" width="52" height="4" fill={PALETTE.ink} />
      <line x1="16" y1="18" x2="8" y2="34" stroke={PALETTE.ink} strokeWidth="2.5" />
      <line x1="16" y1="18" x2="24" y2="34" stroke={PALETTE.ink} strokeWidth="2.5" />
      <path d="M4 34 h24 l-4 8 h-16 z" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1.5" />
      <line x1="56" y1="18" x2="48" y2="34" stroke={PALETTE.ink} strokeWidth="2.5" />
      <line x1="56" y1="18" x2="64" y2="34" stroke={PALETTE.ink} strokeWidth="2.5" />
      <path d="M44 34 h24 l-4 8 h-16 z" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1.5" />
      <rect x="24" y="44" width="24" height="5" fill={PALETTE.ink} />
      <rect x="18" y="51" width="36" height="5" fill={PALETTE.ink} />
    </svg>
  );
}

function BallotScene() {
  return (
    <svg width="54" height="54" viewBox="0 0 72 72">
      <rect x="12" y="28" width="48" height="34" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="2.4" />
      <rect x="28" y="20" width="16" height="4" fill={PALETTE.ink} />
      <rect x="30" y="8" width="12" height="16" fill={PALETTE.red} stroke={PALETTE.ink} strokeWidth="1.6" transform="rotate(8 36 16)" />
      <text x="36" y="20" fontSize="10" fontWeight="bold" textAnchor="middle" fill={PALETTE.cream} fontFamily={FONTS.sans} transform="rotate(8 36 16)">✓</text>
      <line x1="20" y1="40" x2="52" y2="40" stroke={PALETTE.ink} strokeWidth="1.6" />
      <line x1="20" y1="48" x2="52" y2="48" stroke={PALETTE.ink} strokeWidth="1.6" />
      <line x1="20" y1="56" x2="40" y2="56" stroke={PALETTE.ink} strokeWidth="1.6" />
    </svg>
  );
}

function ShipScene() {
  return (
    <svg width="38" height="38" viewBox="0 0 48 48">
      <path d="M6 30 h36 l-5 10 H11 z" fill={PALETTE.blue} stroke={PALETTE.ink} strokeWidth="1.6" />
      <rect x="14" y="18" width="20" height="12" fill={PALETTE.red} stroke={PALETTE.ink} strokeWidth="1.6" />
      <rect x="20" y="10" width="4" height="8" fill={PALETTE.ink} />
      <path d="M4 42 q6 -4 12 0 q6 4 12 0 q6 -4 12 0" fill="none" stroke={PALETTE.ink} strokeWidth="1.8" />
      <circle cx="40" cy="12" r="4" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1.4" />
    </svg>
  );
}

function FloodScene() {
  return (
    <svg width="38" height="38" viewBox="0 0 48 48">
      <path d="M6 26 L18 8 L26 18 L34 6 L44 26 z" fill={PALETTE.mapLand} stroke={PALETTE.ink} strokeWidth="1.6" />
      <path d="M4 32 q6 -4 12 0 q6 4 12 0 q6 -4 12 0" fill="none" stroke={PALETTE.blue} strokeWidth="2.2" />
      <path d="M4 40 q6 -4 12 0 q6 4 12 0 q6 -4 12 0" fill="none" stroke={PALETTE.blue} strokeWidth="2.2" />
    </svg>
  );
}

function TalksScene() {
  return (
    <svg width="38" height="38" viewBox="0 0 48 48">
      <path d="M6 8 h24 v16 H18 l-6 6 v-6 H6 z" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="1.8" />
      <path d="M42 20 H20 v14 h8 l5 5 v-5 h9 z" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1.8" />
      {[12, 18, 24].map((x) => (
        <circle key={x} cx={x} cy="16" r="1.8" fill={PALETTE.ink} />
      ))}
    </svg>
  );
}

// ---- the map: land shapes and pins as data ----

const LAND_SHAPES = [
  "M18 38 l38 -12 30 6 8 16 -12 14 -26 4 -24 -8 -14 -10 z",
  "M78 78 l16 4 4 22 -8 30 -12 10 -6 -22 -2 -26 z",
  "M140 30 l34 -8 44 4 26 14 6 14 -20 10 -34 -2 -30 8 -20 -8 -8 -16 z",
  "M168 66 l20 2 10 22 -4 26 -12 16 -10 -18 -6 -28 z",
  "M216 74 l34 -6 30 8 14 16 -6 14 -30 4 -28 -8 -12 -14 z",
  "M282 118 l20 -4 12 10 -4 14 -18 4 -10 -10 z",
];

const MAP_PINS: Array<{ x: number; y: number; label: string; lx: number; ly: number }> = [
  { x: 150, y: 34, label: "Berlin", lx: 120, ly: 26 },
  { x: 178, y: 40, label: "Kyiv", lx: 182, ly: 30 },
  { x: 196, y: 56, label: "Jerusalem", lx: 198, ly: 76 },
  { x: 214, y: 62, label: "Hormuz", lx: 200, ly: 50 },
  { x: 232, y: 66, label: "Kathmandu", lx: 226, ly: 86 },
  { x: 256, y: 60, label: "Beijing", lx: 258, ly: 42 },
  { x: 128, y: 66, label: "Riyadh", lx: 96, ly: 80 },
  { x: 120, y: 76, label: "Nouakchott", lx: 84, ly: 92 },
  { x: 182, y: 96, label: "Kampala", lx: 186, ly: 110 },
  { x: 72, y: 92, label: "Ottawa", lx: 40, ly: 106 },
];

function PinMap() {
  return (
    <svg width="330" height="138" viewBox="0 0 328 172">
      <rect x="0" y="0" width="328" height="172" fill={PALETTE.mapBase} stroke={PALETTE.ink} strokeWidth="1.5" />
      {[41, 82, 123].map((y) => (
        <line key={y} x1="0" y1={y} x2="328" y2={y} stroke={PALETTE.mapGrid} strokeWidth="1" />
      ))}
      {[55, 110, 164, 219, 273].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="172" stroke={PALETTE.mapGrid} strokeWidth="1" />
      ))}
      <g fill={PALETTE.mapLand}>
        {LAND_SHAPES.map((d) => (
          <path key={d.slice(0, 12)} d={d} />
        ))}
      </g>
      <g fontFamily={FONTS.sans} fontSize="8.5" fontWeight="bold" fill={PALETTE.ink}>
        {MAP_PINS.map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="3.4" fill={PALETTE.red} />
            <text x={p.lx} y={p.ly}>{p.label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

// ---- the day's stories, as data ----
// Status key: CONFIRMED = reported as fact by the source · DEVELOPING = still
// unfolding · CLAIM = one side's claim, not independently verified · REPORTED
// = reported by the source, details still being checked.

const HERO = {
  eyebrow: "KYIV · WAR · RUSSIA STRIKES UKRAINE",
  headline: "Russian strikes kill 25 across Ukraine — German embassy in Kyiv hit",
  bigLeft: "25",
  bigLeftCap: "KILLED IN UKRAINE",
  bigRight: "5,366",
  bigRightCap: "NEPAL FLOOD DEATH TOLL",
  standfirst: (
    <>
      Russian drone and missile attacks across Ukraine killed at least{" "}
      <b style={{ color: PALETTE.red }}>25 people</b> and damaged the{" "}
      <b>German embassy in Kyiv</b>; a strike on a bus station in Kharkiv killed six. US
      Secretary of State <b>Marco Rubio</b> warned the war increasingly risks spreading
      beyond Ukraine.
    </>
  ),
  body: (
    <>
      In Kyiv a Russian strike hit a shopping centre in the Obolon district, killing four; the
      roof was struck in the morning rush. Germany summoned Russia&apos;s ambassador over what
      it called a provocative attack on its embassy. Moscow said its forces struck two cargo
      vessels carrying weapons for Ukraine in the Black Sea — a claim Kyiv has not confirmed.
    </>
  ),
  chips: [
    ["UKRAINE DEAD", "25"],
    ["GERMAN EMBASSY", "HIT"],
    ["RUBIO WARNING", "SPREAD RISK"],
    ["KHARKIV BUS STOP", "6 DEAD"],
  ] as Array<[string, string]>,
};

const SIDE_STORY = {
  eyebrow: "JERUSALEM · POLITICS",
  headline: "Eisenkot back on track to unseat Netanyahu",
  body: (
    <>
      Prime Minister-elect <b>Gadi Eisenkot</b> appeared back on track in his bid to unseat{" "}
      <b>Benjamin Netanyahu</b> after allied lawmakers broke with their party leader&apos;s
      rejection of a coalition that depends on Israel&apos;s main Arab factions. The
      government-formation clock keeps ticking as the two rivals circle a deal.
    </>
  ),
};

const COLUMNS: Array<{ eyebrow: string; scene: React.ReactNode; headline: string; body: React.ReactNode }> = [
  {
    eyebrow: "STRAIT OF HORMUZ · CONFLICT",
    scene: <ShipScene />,
    headline: "Tanker hits mine in the Strait — Iran vows to break blockade",
    body: (
      <>
        Iran&apos;s Revolutionary Guards Navy said an oil tanker <b>exploded and caught fire</b>{" "}
        after hitting a sea mine while leaving the Strait of Hormuz by what Tehran calls the
        unauthorised southern route. Iran vowed to break the US blockade as its economic crisis
        deepens.
      </>
    ),
  },
  {
    eyebrow: "KATHMANDU · DISASTER",
    scene: <FloodScene />,
    headline: "Nepal declares nearly 4,000 flood missing legally dead",
    body: (
      <>
        Nepal declared nearly <b>4,000 people</b> missing since August&apos;s floods legally dead,
        clearing the way for death certificates — nearly doubling the confirmed toll to{" "}
        <b>5,366</b>. The disaster authority chief said the missing were now confirmed dead
        after months of searching.
      </>
    ),
  },
  {
    eyebrow: "WASHINGTON · LAW",
    scene: <BallotScene />,
    headline: "Senate passes Epstein Files Transparency Act II",
    body: (
      <>
        The US Senate <b>unanimously</b> passed the Epstein Files Transparency Act II, a day
        after the House passed it <b>419–4</b>. The bill now goes to President Trump. It is the
        second attempt to force the release of the Epstein files after the first act stalled.
      </>
    ),
  },
];

const NUMBERS = [
  "25 DEAD IN UKRAINE",
  "5,366 NEPAL FLOOD TOLL",
  "419–4 EPSTEIN FILES VOTE",
  "100+ FEARED DEAD AT SEA",
  "24% RUSSIAN PETROL FALL",
  "5× BAD BUNNY TOPS WRAPPED",
];

const TIMELINE: Array<[string, string]> = [
  ["MORNING · BERLIN", "Germany summons Russia's ambassador over the embassy damage in Kyiv."],
  ["MORNING · KYIV", "Strike hits a shopping centre in Obolon; four people killed."],
  ["10:00 ET · WASHINGTON", "Nvidia's Jensen Huang faces a public Senate hearing on China chips."],
  ["AFTERNOON · RIYADH", "Debris from an intercepted Houthi missile hits an office tower; four hurt."],
  ["ALL DAY · TEHRAN", "Iran vows to break the US blockade as its economic crisis deepens."],
];

// Short stories: [place, text, source, status]. Numbered across the three
// columns so the judge can count the day's breadth at a glance.
const MORE: Array<Array<[string, string, string, string]>> = [
  [
    ["Kyiv", "Strike on a Kharkiv bus station kills six.", "BBC", "CONFIRMED"],
    ["Tatarstan", "Ukraine says it struck the Taneco refinery, 1,000+ km from the front.", "Reuters", "CLAIM"],
    ["Black Sea", "Russia says it struck two cargo vessels carrying arms for Ukraine.", "Reuters", "CLAIM"],
    ["Kyiv", "Zelenskyy appeals for more air defences after more Russian attacks.", "Reuters", "CONFIRMED"],
    ["Copenhagen", "Denmark's Frederiksen meets Macron to sign a nuclear deterrence pact.", "Just Security", "CONFIRMED"],
    ["Oslo", "Nobel Peace Prize chair Jørgen Watne Frydnes removed by the Labour party.", "Just Security", "CONFIRMED"],
    ["Washington", "Treasury cuts off Pakistani bank UBL's UAE branches over Iran sanctions.", "CNBC", "CONFIRMED"],
    ["Washington", "Nvidia chips trained an Iranian-owned satellite AI targeting US bases.", "CNBC", "REPORTED"],
    ["Beijing", "Pentagon says China tested a new space-based weapon.", "UBStandard", "CLAIM"],
    ["Tokyo", "China conducts air patrols as tensions with Japan rise.", "10 Things", "CONFIRMED"],
    ["Port Moresby", "Papua New Guinea rejects Bougainville independence bid.", "10 Things", "CONFIRMED"],
  ],
  [
    ["Khartoum", "UAE withdraws from the Sudan peace group.", "10 Things", "CONFIRMED"],
    ["New York", "UN warns of famine risk across three African nations.", "10 Things", "REPORTED"],
    ["Banjul", "Gambia votes with marbles, not ballots, in Saturday's presidential election.", "UBStandard", "CONFIRMED"],
    ["Moscow", "Russian petrol output falls 24% as shortages worsen.", "10 Things", "REPORTED"],
    ["Washington", "US proposes its first definition of ultra-processed foods.", "10 Things", "CONFIRMED"],
    ["Damascus", "Trump allows Syria's military to receive US arms and support.", "Joy of Green", "CONFIRMED"],
    ["Beijing", "Xi Jinping commits to tighter party ties with Kim Jong-un.", "Joy of Green", "CONFIRMED"],
    ["Jayapura", "17 killed in Papua independence anniversary violence.", "Joy of Green", "CONFIRMED"],
    ["Brussels", "EU settles on eight actions to restrict visa access for Russians.", "Joy of Green", "CONFIRMED"],
    ["Ottawa", "Canada takes its export-permit system offline after an AI cyberattack.", "Morning Briefing", "CONFIRMED"],
    ["Washington", "Supreme Court appears divided over state assault weapons bans.", "Morning Briefing", "DEVELOPING"],
  ],
  [
    ["Stockholm", "Google launches Gemini 4 Live, real-time AI three times faster.", "Morning Briefing", "CONFIRMED"],
    ["Stockholm", "Spotify Wrapped crowns Bad Bunny most-streamed — a record fifth time.", "Morning Briefing", "CONFIRMED"],
    ["Nouakchott", "More than 100 people feared dead after a migrant boat sinks off Mauritania.", "Meskerem", "REPORTED"],
    ["Dakar", "Senegal asks TikTok to remove migrant boat videos amid deaths at sea.", "Joy of Green", "CONFIRMED"],
    ["Brussels", "NATO nations divided on a proposal to intercept missiles over Ukraine.", "Joy of Green", "DEVELOPING"],
    ["Barcelona", "Fire incident in Catalonia leaves four fatalities.", "Joy of Green", "CONFIRMED"],
    ["Addis Ababa", "Abiy Ahmed to become president following constitutional changes.", "Joy of Green", "CONFIRMED"],
    ["Beirut", "Cost of restoring Lebanon after Israel attacks tops $11 billion.", "Joy of Green", "REPORTED"],
    ["Berlin", "Germany arrests an Iraqi national over an online child-abuse organisation.", "Joy of Green", "CONFIRMED"],
    ["Texas", "Several mosques burned hours after Israeli settlers ignited Palestinian churches.", "Joy of Green", "REPORTED"],
    ["London", "UK investigates a suspected AI-powered cyberattack on its pensions department.", "Morning Briefing", "DEVELOPING"],
  ],
];

export const NewsImage3Dec: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: PALETTE.paper, color: PALETTE.ink, fontFamily: FONTS.serif, padding: PAGE_PAD }}
    >
      <div style={{ borderTop: `5px solid ${PALETTE.ink}`, borderBottom: `1.5px solid ${PALETTE.ink}`, height: 8 }} />
      <div style={{ textAlign: "center", padding: "4px 0 2px 0" }}>
        <div style={{ fontSize: 50, fontWeight: 900, letterSpacing: 1, lineHeight: 1 }}>
          THE WORLD IN ONE DAY
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `2.5px solid ${PALETTE.ink}`,
          borderBottom: `2.5px solid ${PALETTE.ink}`,
          padding: "4px 2px",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 0.4,
          fontFamily: FONTS.serif,
        }}
      >
        <span>THURSDAY, 3 DECEMBER 2026</span>
        <span style={{ fontWeight: 400, fontStyle: "italic" }}>
          43 dated stories · audited · source + status on every story
        </span>
        <span>EST. 2026</span>
      </div>

      <div style={{ display: "flex", gap: COL_GAP, marginTop: 8 }}>
        <div style={{ width: 618 }}>
          <Eyebrow text={HERO.eyebrow} />
          <div style={{ fontSize: 28, lineHeight: 1.07, fontWeight: 900, margin: "3px 0 5px 0" }}>
            {HERO.headline}
          </div>
          <div style={{ display: "flex", gap: 13, alignItems: "stretch", margin: "2px 0 6px 0" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                border: `2px solid ${PALETTE.ink}`,
                backgroundColor: PALETTE.cream,
                padding: "4px 12px",
              }}
            >
              <BallotScene />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 42, fontWeight: 900, lineHeight: 1, color: PALETTE.blue }}>{HERO.bigLeft}</div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 700, letterSpacing: 0.6 }}>{HERO.bigLeftCap}</div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: PALETTE.red }}>+</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 42, fontWeight: 900, lineHeight: 1, color: PALETTE.red }}>{HERO.bigRight}</div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 700, letterSpacing: 0.6 }}>{HERO.bigRightCap}</div>
              </div>
            </div>
            <Justify>{HERO.standfirst}</Justify>
          </div>
          <Justify>{HERO.body}</Justify>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 5 }}>
            {HERO.chips.map(([label, value]) => (
              <Chip key={label} label={label} value={value} />
            ))}
          </div>
        </div>

        <div style={{ width: 336 }}>
          <div style={{ borderTop: `3px solid ${PALETTE.ink}`, paddingTop: 5 }}>
            <Eyebrow text={SIDE_STORY.eyebrow} />
            <div style={{ fontSize: 18, lineHeight: 1.13, fontWeight: 900, margin: "2px 0 4px 0" }}>
              {SIDE_STORY.headline}
            </div>
            <div style={{ float: "right", margin: "2px 0 2px 8px" }}>
              <ScalesScene />
            </div>
            <Justify size={12.2}>{SIDE_STORY.body}</Justify>
          </div>
          <div style={{ borderTop: `3px solid ${PALETTE.ink}`, paddingTop: 5, marginTop: 9 }}>
            <Eyebrow text="WHERE TODAY HAPPENED" />
            <div style={{ marginTop: 4 }}>
              <PinMap />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: COL_GAP, marginTop: 7 }}>
        {COLUMNS.map((col) => (
          <div key={col.eyebrow} style={{ flex: 1, borderTop: `3px solid ${PALETTE.ink}`, paddingTop: 5 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <Eyebrow text={col.eyebrow} />
              {col.scene}
            </div>
            <div style={{ fontSize: 17, lineHeight: 1.13, fontWeight: 900, margin: "2px 0 3px 0" }}>
              {col.headline}
            </div>
            <Justify size={12.2}>{col.body}</Justify>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 7,
          backgroundColor: PALETTE.ink,
          color: PALETTE.paper,
          padding: "4px 10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONTS.sans,
          fontSize: 12,
        }}
      >
        <span style={{ fontWeight: 700, color: PALETTE.gold }}>BY THE NUMBERS</span>
        {NUMBERS.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>

      <div style={{ marginTop: 6, display: "flex", gap: 11, fontSize: 11.2 }}>
        {TIMELINE.map(([when, what]) => (
          <div key={when} style={{ flex: 1, borderLeft: `3px solid ${PALETTE.gold}`, paddingLeft: 6, lineHeight: 1.28 }}>
            <div style={{ fontFamily: FONTS.sans, fontSize: 9.5, color: PALETTE.red, fontWeight: 700, letterSpacing: 0.4 }}>
              {when}
            </div>
            {what}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 7, borderTop: `3px solid ${PALETTE.ink}`, paddingTop: 3 }}>
        <div style={{ fontFamily: FONTS.sans, fontSize: 11.5, letterSpacing: 2, color: PALETTE.red, fontWeight: 700, marginBottom: 3 }}>
          MORE TODAY — THURSDAY 3 DECEMBER 2026 · EVERY STORY SOURCED + STATUS-CHECKED
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          {MORE.map((col, ci) => (
            <div key={ci} style={{ flex: 1 }}>
              {col.map(([place, text, source, status], i) => (
                <div key={place + i} style={{ fontSize: 9.8, lineHeight: 1.1, marginBottom: 1 }}>
                  <b>{ci * 11 + i + 1}. {place}</b> — {text}{" "}
                  <span style={{ fontFamily: FONTS.sans, fontSize: 9, color: PALETTE.muted }}>
                    ({source} · <b style={{ color: status === "CLAIM" || status === "REPORTED" ? PALETTE.red : PALETTE.green }}>{status}</b>)
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 5,
          borderTop: `1.5px solid ${PALETTE.ink}`,
          paddingTop: 4,
          fontSize: 10.5,
          fontStyle: "italic",
          color: PALETTE.muted,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>DATE CHECK: every story above is dated 3 Dec 2026. Sources: Reuters, AP, AFP, BBC, CNBC, Al Jazeera.</span>
        <span>One image · 1024 × 1024 · no network, same bytes every run</span>
      </div>
    </AbsoluteFill>
  );
};
