import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings · Keygen" },
      { name: "description", content: "Settings — Keygen" },
      { property: "og:title", content: "Settings · Keygen" },
      { property: "og:description", content: "Settings — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: SettingsPage,
});

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function SettingsPage() {
  return (
    <AppShell>
      <div className="wrap pg-settings">{" "}
      <div className="grid g2" style={{ alignItems: "start" } as CSSProperties}>{" "}
      <div className="card"><h2><svg className="ic"><use href="#i-user" /></svg>{" Account"}</h2>{" "}
      <div className="item"><span className="mu">{"Name"}</span>
      <b>{"subrajitn0u"}</b></div>{" "}
      <div className="item"><span className="mu">{"Email"}</span>
      <b style={{ wordBreak: "break-all" } as CSSProperties}>{"subrajitn0u@gmail.com"}</b></div>{" "}
      <div className="item"><span className="mu">{"Type"}</span>
      <b>{"Member"}</b></div>{" "}
      <div className="item"><span className="mu">{"Joined"}</span>
      <b>{"2026-12-22"}</b></div></div>{" "}
      <form className="card" onSubmit={(event) => event.preventDefault()}><h2><svg className="ic"><use href="#i-lock" /></svg>{" Change password"}</h2>{" "}
      <label>{"Current password"}</label>
      <input type="password" name="old" required={true} autoComplete="current-password" />{" "}
      <label>{"New password"}</label>
      <input type="password" name="new" required={true} minLength={6} autoComplete="new-password" />{" "}
      <label>{"Confirm new password"}</label>
      <input type="password" name="new2" required={true} minLength={6} autoComplete="new-password" />{" "}
      <button className="btn w" style={{ marginTop: "14px" } as CSSProperties}>{"Update password"}</button></form></div>{" "}</div>
    </AppShell>
  );
}
