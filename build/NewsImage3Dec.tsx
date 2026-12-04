import React from "react";

type Status = "CONFIRMED" | "DEVELOPING" | "CLAIM" | "REPORTED";

type Story = { headline: string; source: string; status: Status };

const STORIES: Story[] = [
  { headline: "Missile hits Kyiv mall roof; four killed in Obolon", source: "Reuters", status: "CONFIRMED" },
  { headline: "Wednesday strikes kill 21; German embassy damaged", source: "Reuters", status: "CONFIRMED" },
  { headline: "Bus stop strike in Kharkiv kills six people", source: "Reuters", status: "CONFIRMED" },
  { headline: "Zaporizhzhia toll rises to five dead, 14 hurt", source: "Reuters", status: "CONFIRMED" },
  { headline: "Rubio warns Ukraine war risks spreading wider", source: "BBC", status: "REPORTED" },
  { headline: "Germany summons Russian ambassador over strikes", source: "Reuters", status: "CONFIRMED" },
  { headline: "Kyiv claims refinery hit 1,000 km from the front", source: "Reuters", status: "CLAIM" },
  { headline: "Moscow claims two arms ships hit in Black Sea", source: "Reuters", status: "CLAIM" },
  { headline: "Zelenskyy pleads for more air defence systems", source: "Reuters", status: "REPORTED" },
  { headline: "NATO divided over shooting down missiles", source: "Morning Briefing", status: "REPORTED" },
  { headline: "Houthi debris hits Riyadh tower; four injured", source: "Al Jazeera", status: "CONFIRMED" },
  { headline: "Tanker mined in Strait of Hormuz, burns at sea", source: "Reuters", status: "CONFIRMED" },
  { headline: "Iran vows to break the US blockade", source: "Reuters", status: "REPORTED" },
  { headline: "Pentagon: China tested a space-based weapon", source: "10 Things", status: "CLAIM" },
  { headline: "China flies patrols as Japan tensions simmer", source: "10 Things", status: "CONFIRMED" },
  { headline: "Trump lets Syrian military take US weapons", source: "Morning Briefing", status: "REPORTED" },
  { headline: "Denmark, France sign nuclear deterrence pact", source: "Just Security", status: "CONFIRMED" },
  { headline: "US cuts UAE branch of Pakistan bank over Iran", source: "CNBC", status: "CONFIRMED" },
  { headline: "Nvidia chips 'trained Iran satellite AI'", source: "CNBC", status: "REPORTED" },
  { headline: "Seventeen killed in Papua anniversary violence", source: "Morning Briefing", status: "CONFIRMED" },
  { headline: "Catalonia wildfire leaves four dead", source: "Morning Briefing", status: "CONFIRMED" },
  { headline: "Germany arrests Iraqi in child-abuse ring probe", source: "Morning Briefing", status: "CONFIRMED" },
  { headline: "Several mosques set on fire across Texas", source: "Morning Briefing", status: "REPORTED" },
  { headline: "UK probes suspected AI cyberattack on pensions", source: "Morning Briefing", status: "DEVELOPING" },
  { headline: "Canada shuts export permits after AI hack", source: "Morning Briefing", status: "CONFIRMED" },
  { headline: "Senate passes Epstein files bill unanimously", source: "AP", status: "CONFIRMED" },
  { headline: "House voted 419–4; bill now on Trump's desk", source: "AP", status: "CONFIRMED" },
  { headline: "Eisenkot again tipped to challenge Netanyahu", source: "Just Security", status: "REPORTED" },
  { headline: "Nobel Peace chair ousted by Labour Party", source: "Just Security", status: "CONFIRMED" },
  { headline: "Abiy Ahmed sworn in as president", source: "Morning Briefing", status: "CONFIRMED" },
  { headline: "US top court split on assault-weapon bans", source: "Morning Briefing", status: "DEVELOPING" },
  { headline: "Gambia votes the old way — with marbles", source: "10 Things", status: "CONFIRMED" },
  { headline: "UAE tightens Russian visas in eight steps", source: "Morning Briefing", status: "REPORTED" },
  { headline: "Senegal asks TikTok to pull migrant boat video", source: "Morning Briefing", status: "REPORTED" },
  { headline: "Xi deepens party ties with Kim Jong-un", source: "Morning Briefing", status: "REPORTED" },
  { headline: "UAE quits the Sudan peace group", source: "10 Things", status: "CONFIRMED" },
  { headline: "Papua New Guinea rejects Bougainville offer", source: "10 Things", status: "CONFIRMED" },
  { headline: "Nepal declares 4,000 flood missing legally dead", source: "AP", status: "CONFIRMED" },
  { headline: "Migrant boat sinks off Mauritania; 100+ feared", source: "Meskerem", status: "REPORTED" },
  { headline: "UN warns of famine risk in three African states", source: "10 Things", status: "REPORTED" },
  { headline: "Lebanon rebuild bill tops $11 billion", source: "Morning Briefing", status: "REPORTED" },
  { headline: "Russian petrol output falls 24 percent", source: "10 Things", status: "CONFIRMED" },
  { headline: "US proposes first ultra-processed food rule", source: "10 Things", status: "REPORTED" },
  { headline: "Google launches Gemini 4 Live", source: "Morning Briefing", status: "CONFIRMED" },
  { headline: "Bad Bunny tops Spotify Wrapped a fifth time", source: "Morning Briefing", status: "CONFIRMED" },
  { headline: "Nvidia chief faces Senate over China chips", source: "Reuters", status: "CONFIRMED" },
];

const TIMELINE: { time: string; text: string; source: string }[] = [
  { time: "00:12", text: "Strikes hit bridges, rail and power in seven regions", source: "Reuters" },
  { time: "06:40", text: "Missile strikes the Obolon mall roof in Kyiv", source: "Reuters" },
  { time: "08:56", text: "Mayor confirms four dead at the mall", source: "Reuters" },
  { time: "11:20", text: "Berlin summons Russia's ambassador", source: "Reuters" },
  { time: "14:05", text: "Senate sends the Epstein bill to Trump", source: "AP" },
  { time: "15:30", text: "Tanker blast reported in the Hormuz strait", source: "Reuters" },
  { time: "17:45", text: "Denmark–France deterrence pact signed", source: "Just Security" },
  { time: "21:10", text: "Migrant boat feared lost off Mauritania", source: "Meskerem" },
];

const STATS: { value: string; label: string }[] = [
  { value: "5,366", label: "Nepal flood death toll" },
  { value: "419–4", label: "House vote on Epstein bill" },
  { value: "100+", label: "Feared dead off Mauritania" },
  { value: "$11bn", label: "Lebanon rebuild cost" },
  { value: "−24%", label: "Russian petrol output" },
];

const STATUS_COLOR: Record<Status, string> = {
  CONFIRMED: "#1d6b2f",
  DEVELOPING: "#9a6a00",
  CLAIM: "#7a3fa0",
  REPORTED: "#28527a",
};

// Rough continent shapes on a 976 x 128 canvas, pins where the day happened.
const PINS: { x: number; y: number; label: string; dx: number; dy: number }[] = [
  { x: 150, y: 46, label: "WASHINGTON", dx: 8, dy: -4 },
  { x: 505, y: 30, label: "KYIV", dx: 8, dy: -4 },
  { x: 455, y: 66, label: "MAURITANIA", dx: -78, dy: 8 },
  { x: 575, y: 60, label: "RIYADH", dx: 8, dy: -12 },
  { x: 602, y: 56, label: "HORMUZ", dx: 10, dy: 16 },
  { x: 688, y: 52, label: "KATHMANDU", dx: 8, dy: -4 },
  { x: 828, y: 34, label: "TOKYO", dx: 8, dy: -4 },
  { x: 856, y: 102, label: "PORT MORESBY", dx: -92, dy: -4 },
];

const serif = "Georgia, 'Times New Roman', serif";
const sans = "Arial, Helvetica, sans-serif";

export const NewsImage3Dec: React.FC = () => {
  return (
    <div
      style={{
        width: 1024,
        height: 1024,
        backgroundColor: "#f7f2e4",
        color: "#141414",
        fontFamily: sans,
        padding: 22,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Masthead */}
      <div style={{ borderTop: "5px solid #141414", paddingTop: 8 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 10,
            letterSpacing: 2,
            fontWeight: 700,
          }}
        >
          <span>VOL. I — No. 337</span>
          <span>ONE PAGE · FORTY-SIX STORIES</span>
          <span>PRICE: ONE DAY</span>
        </div>
        <div
          style={{
            fontFamily: serif,
            fontSize: 58,
            fontWeight: 900,
            textAlign: "center",
            letterSpacing: 1,
            lineHeight: 1.05,
            marginTop: 4,
          }}
        >
          THE WORLD IN ONE DAY
        </div>
        <div
          style={{
            borderTop: "2px solid #141414",
            borderBottom: "2px solid #141414",
            marginTop: 6,
            padding: "4px 0",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          <span>THURSDAY, 3 DECEMBER 2026</span>
          <span>ALL STORIES DATED TODAY · SOURCES SHOWN</span>
        </div>
      </div>

      {/* Lead story */}
      <div
        style={{
          display: "flex",
          marginTop: 10,
          borderBottom: "2px solid #141414",
          paddingBottom: 10,
        }}
      >
        <div
          style={{
            width: 168,
            flexShrink: 0,
            borderRight: "2px solid #141414",
            paddingRight: 14,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: serif, fontSize: 82, fontWeight: 900, lineHeight: 0.95 }}>
            21
          </div>
          <div style={{ fontSize: 10, lineHeight: 1.35, marginTop: 4 }}>
            KILLED ACROSS UKRAINE IN WEDNESDAY'S STRIKES, OFFICIALS SAY
          </div>
        </div>
        <div style={{ paddingLeft: 14, flex: 1 }}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 31,
              fontWeight: 900,
              lineHeight: 1.05,
            }}
          >
            KYIV UNDER FIRE FOR A THIRD DAY
          </div>
          <div style={{ fontSize: 13.5, lineHeight: 1.4, marginTop: 6 }}>
            A missile tore through the roof of a shopping centre in Obolon on
            Thursday morning, killing four people as Russia's bombardment of the
            capital entered a third day. A day earlier, strikes killed 21
            people across Ukraine and damaged the German embassy and the
            National Opera. <span style={{ fontWeight: 700 }}>— Reuters · CONFIRMED</span>
          </div>
        </div>
      </div>

      {/* Numbers strip */}
      <div
        style={{
          display: "flex",
          borderBottom: "2px solid #141414",
          padding: "7px 0",
        }}
      >
        {STATS.map((s, i) => (
          <div
            key={s.label}
            style={{
              flex: 1,
              textAlign: "center",
              borderLeft: i === 0 ? "none" : "1px solid #b9b09a",
            }}
          >
            <div style={{ fontFamily: serif, fontSize: 26, fontWeight: 900, lineHeight: 1 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 9, marginTop: 3, letterSpacing: 0.4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Map */}
      <div
        style={{
          marginTop: 10,
          backgroundColor: "#16283e",
          height: 128,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 6,
            left: 10,
            color: "#fff",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 2,
            zIndex: 2,
          }}
        >
          WHERE THE DAY HAPPENED
        </div>
        <svg width={976} height={128} viewBox="0 0 976 128" style={{ display: "block" }}>
          {/* graticule */}
          {[122, 244, 366, 488, 610, 732, 854].map((x) => (
            <line key={x} x1={x} y1={0} x2={x} y2={128} stroke="#22395a" strokeWidth={1} />
          ))}
          {[32, 64, 96].map((y) => (
            <line key={y} x1={0} y1={y} x2={976} y2={y} stroke="#22395a" strokeWidth={1} />
          ))}
          {/* rough continents */}
          <polygon points="30,18 150,12 235,28 225,62 160,88 90,82 40,55" fill="#33507a" />
          <polygon points="235,72 300,70 305,105 275,124 245,108" fill="#33507a" />
          <polygon points="452,14 520,10 535,34 505,48 462,44" fill="#33507a" />
          <polygon points="452,50 540,48 565,80 540,112 490,110 455,80" fill="#33507a" />
          <polygon points="540,16 830,10 860,40 800,78 700,88 620,70 545,45" fill="#33507a" />
          <polygon points="800,96 880,94 890,112 830,122 795,112" fill="#33507a" />
          {/* pins */}
          {PINS.map((p) => (
            <g key={p.label}>
              <circle cx={p.x} cy={p.y} r={5} fill="#e0452f" stroke="#fff" strokeWidth={1.5} />
              <text
                x={p.x + p.dx}
                y={p.y + p.dy + 3}
                fill="#fff"
                fontSize={9}
                fontWeight={700}
                fontFamily={sans}
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Timeline */}
      <div style={{ marginTop: 10, borderBottom: "2px solid #141414", paddingBottom: 8 }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, marginBottom: 5 }}>
          THE DAY, HOUR BY HOUR — UTC
        </div>
        <div style={{ display: "flex" }}>
          {TIMELINE.map((t, i) => (
            <div
              key={t.time}
              style={{
                flex: 1,
                paddingRight: 8,
                borderLeft: i === 0 ? "none" : "1px solid #b9b09a",
                paddingLeft: i === 0 ? 0 : 8,
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 900, fontFamily: serif }}>{t.time}</div>
              <div style={{ fontSize: 9.5, lineHeight: 1.3, marginTop: 2 }}>{t.text}</div>
              <div style={{ fontSize: 8, color: "#666", marginTop: 2 }}>{t.source}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Story grid */}
      <div style={{ marginTop: 10, flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, marginBottom: 6 }}>
          FORTY-SIX STORIES, ONE DAY
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "repeat(12, 1fr)",
            gridAutoFlow: "column",
            columnGap: 14,
            height: 396,
          }}
        >
          {STORIES.map((s) => (
            <div key={s.headline} style={{ borderTop: "1px solid #c9c0a8", paddingTop: 3 }}>
              <div
                style={{
                  fontFamily: serif,
                  fontSize: 11,
                  fontWeight: 700,
                  lineHeight: 1.2,
                }}
              >
                {s.headline}
              </div>
              <div style={{ fontSize: 8, color: "#555", marginTop: 1 }}>
                {s.source} ·{" "}
                <span style={{ color: STATUS_COLOR[s.status], fontWeight: 800 }}>{s.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: "2px solid #141414",
          paddingTop: 5,
          fontSize: 9,
          display: "flex",
          justifyContent: "space-between",
          color: "#444",
        }}
      >
        <span>Sources: Reuters · AP · BBC · Al Jazeera · CNBC · Just Security · Morning Briefing · 10 Things · Meskerem</span>
        <span>THE WORLD IN ONE DAY — 3 DEC 2026</span>
      </div>
    </div>
  );
};
