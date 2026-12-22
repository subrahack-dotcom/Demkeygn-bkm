import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/reseller")({
  head: () => ({
    meta: [
      { title: "Become a Reseller · Keygen" },
      { name: "description", content: "Become a Reseller — Keygen" },
      { property: "og:title", content: "Become a Reseller · Keygen" },
      { property: "og:description", content: "Become a Reseller — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: ResellerPage,
});

// Page-specific styles copied from the original page.
const PAGE_CSS = [
  ".rb{max-width:560px;margin:0 auto}.rb-hero{display:flex;align-items:center;gap:12px}.rb-hero>i{display:grid;place-items:center;flex:none;width:46px;height:46px;border-radius:14px;background:var(--grad);color:var(--on);box-shadow:0 8px 22px var(--soft)}.rb-hero>i .ic{margin:0;width:24px;height:24px}.rb-hero h1{margin:0}.rb-perk{display:grid;gap:8px;margin:14px 0}.rb-perk div{display:flex;gap:10px;align-items:center;background:var(--field);border:1px solid var(--line);border-radius:12px;padding:10px 12px}.rb-perk .ic{margin:0;color:var(--p);flex:none}.rb-prog{height:10px;border-radius:99px;background:var(--field);border:1px solid var(--line);overflow:hidden;margin:12px 0 6px}.rb-prog i{display:block;height:100%;border-radius:99px;background:var(--grad)}.rb-num{display:flex;justify-content:space-between;gap:10px;font-size:.84rem;color:var(--mu)}.rb-num b{color:var(--fg)}.rb-ok{color:var(--ok);font-weight:700}",
] as const;

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function ResellerPage() {
  return (
    <AppShell>
      <div className="wrap pg-reseller">{" "}
      <style>{PAGE_CSS[0]}</style>{" "}
      <div className="rb">{" "}
      <div className="card">{" "}
      <div className="rb-hero"><i><svg className="ic"><use href="#i-medal" /></svg></i>
      <div><h1>{"Become a Reseller"}</h1>
      <div className="sm mu">{"Upgrade to Reseller and get better prices"}</div></div></div>{" "}
      <div className="rb-perk">{" "}
      <div><svg className="ic"><use href="#i-cart" /></svg>{"Special reseller prices on every key"}</div>{" "}
      <div><svg className="ic"><use href="#i-code" /></svg>{"API access to connect your own website"}</div>{" "}
      <div><svg className="ic"><use href="#i-gift" /></svg>{"Reseller-only offers"}</div>{" "}</div>{" "}
      <div className="rb-num"><span>{"Deposit or spend "}
      <b className="notranslate">{"₹999.00"}</b></span>
      <span className="notranslate"><b>{"₹0.00"}</b>{" / ₹999.00"}</span></div>{" "}
      <div className="rb-prog" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}><i style={{ width: "0%" } as CSSProperties} /></div>{" "}
      <p className="sm mu">{"Abhi "}
      <b className="notranslate">{"₹999.00"}</b>{" aur deposit ya spend karein. Paisa wallet se kat-ta nahi, bas count hota hai."}</p>{" "}
      <form onSubmit={(event) => event.preventDefault()}><input type="hidden" name="act" value="upgrade" />{" "}
      <button className="btn w" disabled={true}><svg className="ic"><use href="#i-rocket" /></svg>{"Upgrade to Reseller"}</button></form>{" "}
      <Link className="btn o w" to="/add-funds" style={{ marginTop: "8px" } as CSSProperties}>{"Add funds"}</Link>{" "}</div>{" "}</div>{" "}</div>
    </AppShell>
  );
}
