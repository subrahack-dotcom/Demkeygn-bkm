import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";
import { KeysChart, type ChartDay } from "@/components/site/KeysChart";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · Keygen" },
      { name: "description", content: "Dashboard — Keygen" },
      { property: "og:title", content: "Dashboard · Keygen" },
      { property: "og:description", content: "Dashboard — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: DashboardPage,
});

// Page-specific styles copied from the original page.
const PAGE_CSS = [
  ".kpi .bar{display:block;width:54px;height:4px;border-radius:4px;margin-top:12px}.chart{position:relative;touch-action:pan-y}.chart svg{display:block;width:100%;height:220px;overflow:visible}.chart text{fill:var(--mu);font-size:11px}.tip{position:absolute;top:0;transform:translateX(-50%);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:5px 10px;white-space:nowrap;font-size:.85rem;pointer-events:none}.ringbox{display:flex;justify-content:space-between;align-items:center;gap:12px}.ringbox svg{width:108px;height:108px;flex:none}.rk{display:flex;gap:8px;margin-top:10px}.rk .code{flex:1}.rank{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;background:var(--soft);color:var(--fg);font-weight:800;font-size:.85rem}.top1 .rank{background:linear-gradient(135deg,#ffd76a,#f2a400);color:#3a2600}.top2 .rank{background:linear-gradient(135deg,#e6e9ee,#9aa3b0);color:#222}.top3 .rank{background:linear-gradient(135deg,#e7b184,#b06a32);color:#2c1500}.top1{border-color:#f2b63288}",
] as const;

// The 14 days up to the day the original page was copied (22 Dec); the test account had bought no keys.
const CHART_DAYS: ChartDay[] = Array.from({ length: 14 }, (_, i) => ({ day: 9 + i, label: `${9 + i} Dec`, keys: 0 }));

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function DashboardPage() {
  return (
    <AppShell>
      <div className="wrap pg-home">{" "}
      <style>{PAGE_CSS[0]}</style>{" "}
      <div className="row" style={{ justifyContent: "center", marginBottom: "12px" } as CSSProperties}><a className="btn" style={{ flex: "1", maxWidth: "240px", justifyContent: "center", textAlign: "center" } as CSSProperties} href="https://t.me/+gXKF8df5o-AwYjFl" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ verticalAlign: "-3px", marginRight: "6px" } as CSSProperties}><path d="M21.9 4.3 18.8 19c-.2 1-.9 1.300-1.700.8l-4.700-3.500-2.300 2.200c-.3.3-.5.5-1 .5l.3-4.800 8.800-7.900c.4-.3-.1-.5-.6-.2L6.7 12.900 2 11.400c-1-.3-1-1 .2-1.500L20.600 2.800c.8-.3 1.600.2 1.300 1.500z" /></svg>{"Main Channel"}</a>
      <a className="btn" style={{ flex: "1", maxWidth: "240px", justifyContent: "center", textAlign: "center" } as CSSProperties} href="https://t.me/flientfiles" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ verticalAlign: "-3px", marginRight: "6px" } as CSSProperties}><path d="M21.9 4.3 18.8 19c-.2 1-.9 1.300-1.700.8l-4.700-3.500-2.300 2.200c-.3.3-.5.5-1 .5l.3-4.800 8.800-7.900c.4-.3-.1-.5-.6-.2L6.7 12.900 2 11.400c-1-.3-1-1 .2-1.500L20.600 2.800c.8-.3 1.600.2 1.300 1.500z" /></svg>{"All Files"}</a></div>{" "}
      <div className="offer" role="note">{" "}
      <i className="o-ic"><svg className="ic"><use href="#c-fire" /></svg></i>{" "}
      <div className="o-tx"><b className="o-t">{"Live offer"}</b>
      <p>{"🔥 Special Offer! Har key par ₹1.00 ki chhoot. Abhi generate karein."}</p></div>{" "}
      <div className="o-pr notranslate"><small>{"Flat off"}</small>
      <b>{"₹1.00"}</b></div>{" "}</div>{" "}
      <div className="card"><svg className="ic"><use href="#i-bell" /></svg>{" Welcome! Add funds and buy your keys instantly."}</div>{" "}
      <div className="dash"><div>{" "}
      <div className="card hero">{" "}
      <div className="row sp"><div className="row"><i className="ava">{"S"}</i>
      <div><div className="mu" id="greet">{"Good morning"}</div>
      <b data-name="">{"subrajitn0u"}</b></div></div>
      <span className="badge">{"Member"}</span></div>{" "}
      <div className="bal row sp"><span className="mu">{"Available balance"}</span>
      <b>{"₹0.00"}</b></div>{" "}
      <div className="row"><Link className="btn" to="/store"><svg className="ic"><use href="#i-bolt" /></svg>{" Buy keys"}</Link>
      <Link className="btn o" to="/add-funds">{"+ Add balance"}</Link></div>{" "}</div>{" "}{" "}
      <div className="card tops"><div className="row sp"><h2><svg className="ic"><use href="#i-medal" /></svg>{" Top 5 resellers"}</h2>
      <span className="sm mu">{"December 2026"}</span></div>{" "}
      <div className="item top1"><div className="row" style={{ flexWrap: "nowrap" } as CSSProperties}><span className="rank">{"1"}</span>
      <div style={{ minWidth: "0" } as CSSProperties}><b>{"nathbikram201"}</b>
      <div className="sm mu">{"26 keys"}</div></div></div>
      <b className="gold">{"₹260.00"}</b></div>
      <div className="item top2"><div className="row" style={{ flexWrap: "nowrap" } as CSSProperties}><span className="rank">{"2"}</span>
      <div style={{ minWidth: "0" } as CSSProperties}><b>{"malibholo799"}</b>
      <div className="sm mu">{"3 keys"}</div></div></div>
      <b className="gold">{"₹35.00"}</b></div>
      <div className="item top3"><div className="row" style={{ flexWrap: "nowrap" } as CSSProperties}><span className="rank">{"3"}</span>
      <div style={{ minWidth: "0" } as CSSProperties}><b>{"ShylockXD"}</b>
      <div className="sm mu">{"1 keys"}</div></div></div>
      <b className="gold">{"₹12.00"}</b></div>
      <div className="item top4"><div className="row" style={{ flexWrap: "nowrap" } as CSSProperties}><span className="rank">{"4"}</span>
      <div style={{ minWidth: "0" } as CSSProperties}><b>{"yadavdharamjeet077"}</b>
      <div className="sm mu">{"1 keys"}</div></div></div>
      <b className="gold">{"₹9.00"}</b></div></div>{" "}
      <div className="grid g2 keep kpi">{" "}
      <div className="stat"><div className="l">{"Today"}</div>
      <div className="v">{"0"}</div>
      <div className="sm mu">{"keys bought"}</div>
      <i className="bar" style={{ background: "var(--ok)" } as CSSProperties} /></div>{" "}
      <div className="stat"><div className="l">{"This week"}</div>
      <div className="v">{"0"}</div>
      <div className="sm mu">{"last 7 days"}</div>
      <i className="bar" style={{ background: "var(--fg)" } as CSSProperties} /></div>{" "}
      <div className="stat"><div className="l">{"This month"}</div>
      <div className="v">{"0"}</div>
      <div className="sm mu">{"December 2026"}</div>
      <i className="bar" style={{ background: "#f2b632" } as CSSProperties} /></div>{" "}
      <div className="stat"><div className="l">{"All time"}</div>
      <div className="v">{"0"}</div>
      <div className="sm mu">{"total keys"}</div>
      <i className="bar" style={{ background: "#e873a8" } as CSSProperties} /></div></div>{" "}
      <div className="card"><div className="row sp" style={{ alignItems: "flex-end" } as CSSProperties}><div><div className="mu">{"Keys bought"}</div>
      <h1 style={{ margin: "0" } as CSSProperties}>{"0"}</h1></div>
      <span className="sm mu">{"Last 14 days · tap the chart"}</span></div>{" "}
      <KeysChart days={CHART_DAYS} /></div>{" "}</div>
      <div>{" "}
      <div className="card ringbox"><div><div className="mu">{"Spent this month"}</div>
      <h1>{"₹0.00"}</h1>
      <div className="sm mu">{"December 2026 · Today ₹0.00"}</div></div>{" "}
      <svg viewBox="0 0 100 100" role="img" aria-label="Day 22 of 31"><circle cx="50" cy="50" r="43" fill="none" stroke="var(--card2)" strokeWidth="8" />
      <circle cx="50" cy="50" r="43" fill="none" stroke="var(--ok)" strokeWidth="8" strokeLinecap="round" pathLength="100" strokeDasharray="71.0 100" transform="rotate(-90 50 50)" />
      <text x="50" y="50" textAnchor="middle" fill="var(--fg)" fontSize="22" fontWeight="700">{"22"}</text>
      <text x="50" y="68" textAnchor="middle" fill="var(--mu)" fontSize="10">{"of 31 days"}</text></svg></div>{" "}
      <Link className="card row sp" to="/store"><span>{"Active products"}</span>
      <b style={{ fontSize: "1.3rem" } as CSSProperties}>{"11"}</b></Link>{" "}
      <div className="row sp" style={{ margin: "6px 2px 10px" } as CSSProperties}><h2>{"Recent keys"}</h2>
      <Link className="sm gold" to="/keys">{"View all"}</Link></div>{" "}
      <div className="card c mu">{"Abhi koi key nahi. Pehli key generate karein."}</div>{" "}</div></div>{" "}{" "}</div>
    </AppShell>
  );
}
