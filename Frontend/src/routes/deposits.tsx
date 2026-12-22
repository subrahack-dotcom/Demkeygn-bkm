import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/deposits")({
  head: () => ({
    meta: [
      { title: "Deposit History · Keygen" },
      { name: "description", content: "Deposit History — Keygen" },
      { property: "og:title", content: "Deposit History · Keygen" },
      { property: "og:description", content: "Deposit History — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: DepositsPage,
});

// Page-specific styles copied from the original page.
const PAGE_CSS = [
  ".dp{max-width:640px;margin:0 auto}.dsum{display:grid;grid-template-columns:1.4fr 1fr;gap:10px;margin-bottom:10px}.dsum .big{position:relative;overflow:hidden;border-radius:16px;padding:14px 16px;background:var(--grad);color:var(--on);box-shadow:0 12px 32px color-mix(in srgb,var(--p) 26%,transparent)}.dsum .big .l{opacity:.85;font-size:.82rem}.dsum .big .v{font-size:1.7rem;font-weight:800}.dsum .add{display:grid;place-items:center;text-align:center;border-radius:16px;border:1.5px dashed var(--p);background:var(--soft);font-weight:800;color:var(--p);padding:10px}.drow{display:flex;align-items:center;gap:12px;background:var(--field);border:1px solid var(--line);border-left:4px solid var(--mu);border-radius:14px;padding:11px 12px;margin-top:8px}.drow.s-approved{border-left-color:var(--ok)}.drow.s-pending{border-left-color:var(--p)}.drow.s-rejected{border-left-color:var(--er)}.drow>div:first-child{flex:1;min-width:0}.drow b.a{font-size:1.1rem}.drow .sm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
] as const;

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function DepositsPage() {
  return (
    <AppShell>
      <div className="wrap pg-deposits">{" "}
      <style>{PAGE_CSS[0]}</style>{" "}
      <div className="dp">{" "}
      <div className="dsum"><div className="big"><div className="l">{"Total added"}</div>
      <div className="v notranslate">{"₹0.00"}</div></div>
      <Link className="add" to="/add-funds">{"+ Add funds"}</Link></div>{" "}
      <form className="card row" style={{ flexWrap: "nowrap" } as CSSProperties} onSubmit={(event) => event.preventDefault()}><input type="date" name="date" defaultValue="" />
      <input type="hidden" name="status" value="all" />
      <a className="btn o s" href="?">{"Clear"}</a></form>{" "}
      <div className="chips"><a className="chip on" href="?status=all">{"All"}</a>
      <a className="chip " href="?status=approved">{"Confirmed"}</a>
      <a className="chip " href="?status=pending">{"Pending"}</a>
      <a className="chip " href="?status=rejected">{"Rejected"}</a>
      <a className="chip " href="?status=expired">{"Expired"}</a>
      <a className="chip " href="?status=cancelled">{"Cancelled"}</a></div>{" "}
      <div className="card">{" "}
      <p className="mu c">{"No deposits found."}</p></div></div>{" "}</div>
    </AppShell>
  );
}
