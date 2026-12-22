import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/refer")({
  head: () => ({
    meta: [
      { title: "Refer & Earn · Keygen" },
      { name: "description", content: "Refer & Earn — Keygen" },
      { property: "og:title", content: "Refer & Earn · Keygen" },
      { property: "og:description", content: "Refer & Earn — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: ReferPage,
});

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function ReferPage() {
  return (
    <AppShell>
      <div className="wrap pg-refer">{" "}
      <div className="card c"><span className="badge"><svg className="ic"><use href="#i-gift" /></svg>{" Earn per invite"}</span>
      <h1 style={{ fontSize: "2.6rem", color: "var(--p)", margin: "6px 0" } as CSSProperties}>{"₹3"}</h1>{" "}
      <p className="mu sm">{"Paid when your friend's first deposit (min ₹50) is confirmed."}</p>{" "}
      <label style={{ textAlign: "left" } as CSSProperties}>{"Your invite link"}</label>{" "}
      <div className="row" style={{ flexWrap: "nowrap" } as CSSProperties}><input id="lk" readOnly={true} defaultValue="https://keygen.store/register?ref=31ADEC03" />
      <button className="btn" data-copy="#lk">{"Copy"}</button></div></div>{" "}
      <div className="grid g3 keep" style={{ gridTemplateColumns: "repeat(3,1fr)" } as CSSProperties}><div className="stat c"><div className="v">{"0"}</div>
      <div className="l">{"Invited"}</div></div>
      <div className="stat c"><div className="v">{"0"}</div>
      <div className="l">{"Rewarded"}</div></div>
      <div className="stat c"><div className="v">{"₹0.00"}</div>
      <div className="l">{"Earned"}</div></div></div>{" "}
      <div className="card" style={{ marginTop: "18px" } as CSSProperties}><h2>{"Invited users"}</h2>{" "}
      <p className="mu" style={{ marginTop: "8px" } as CSSProperties}>{"No invites yet."}</p></div>{" "}</div>
    </AppShell>
  );
}
