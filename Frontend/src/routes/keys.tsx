import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/keys")({
  head: () => ({
    meta: [
      { title: "My Keys · Keygen" },
      { name: "description", content: "My Keys — Keygen" },
      { property: "og:title", content: "My Keys · Keygen" },
      { property: "og:description", content: "My Keys — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: KeysPage,
});

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function KeysPage() {
  return (
    <AppShell>
      <div className="wrap pg-my_keys">{" "}
      <form className="card row" onSubmit={(event) => event.preventDefault()}><input type="date" name="date" defaultValue="" style={{ maxWidth: "220px" } as CSSProperties} />
      <button className="btn s">{"Filter"}</button>
      <span className="mu sm">{"0 keys"}</span></form>{" "}
      <div className="grid g2 keep"><div className="stat cy"><div className="l">{"API buys"}</div>
      <div className="v">{"0"}</div></div>
      <div className="stat gr"><div className="l">{"Site buys"}</div>
      <div className="v">{"0"}</div></div></div>{" "}
      <div className="cards"><div className="card c mu">{"No keys yet. "}
      <Link to="/store"><b>{"Buy your first key →"}</b></Link></div></div>{" "}</div>
    </AppShell>
  );
}
