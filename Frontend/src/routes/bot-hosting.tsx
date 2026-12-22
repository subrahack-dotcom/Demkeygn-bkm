import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/bot-hosting")({
  head: () => ({
    meta: [
      { title: "Bot Hosting · Keygen" },
      { name: "description", content: "Bot Hosting — Keygen" },
      { property: "og:title", content: "Bot Hosting · Keygen" },
      { property: "og:description", content: "Bot Hosting — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: BotHostingPage,
});

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function BotHostingPage() {
  return (
    <AppShell>
      <div className="wrap pg-bots">{" "}
      <div className="bot-head"><i><svg className="ic"><use href="#i-bot" /></svg></i>
      <h1>{"Bot Hosting"}</h1></div>{" "}
      <p className="mu c" style={{ marginBottom: "12px" } as CSSProperties}>{"Apna shop bot hamare server par chalayein. Sirf bot token aur shop name daalein. Telegram ID ki zarurat nahi. Hosting fee wallet balance se kat-ti hai."}</p>{" "}
      <div className="split one"><div>{" "}
      <form className="card gen" id="bf" onSubmit={(event) => event.preventDefault()}>{" "}{" "}
      <h2><svg className="ic"><use href="#i-plus" /></svg>{"Host a new bot"}</h2>{" "}
      <label htmlFor="tk">{"Bot token (@BotFather se)"}</label>
      <input id="tk" name="token" required={true} autoComplete="off" spellCheck="false" placeholder="123456789:AAxxxxxxxxxxxxxxxxx" defaultValue="" />{" "}
      <label htmlFor="sn">{"Shop name"}</label>
      <input id="sn" name="shop_name" required={true} maxLength={40} placeholder="My Store" defaultValue="" />{" "}
      <label>{"Plan"}</label>
      <div className="dd" id="bp"><button type="button" className="dd-btn" aria-haspopup="listbox" aria-expanded="false"><svg className="ic"><use href="#c-bot" /></svg>
      <span className="dd-name">{"1 Month"}</span>
      <b className="notranslate">{"₹49.00"}</b>
      <svg className="ic caret"><use href="#i-chev" /></svg></button>
      <div className="dd-list" role="listbox"><button type="button" role="option" aria-selected="true"><svg className="ic"><use href="#c-bot" /></svg>
      <span className="dd-name">{"1 Month"}</span>
      <b className="notranslate">{"₹49.00"}</b></button>
      <button type="button" role="option" aria-selected="false"><svg className="ic"><use href="#c-bot" /></svg>
      <span className="dd-name">{"2 Month"}</span>
      <b className="notranslate">{"₹99.00"}</b></button>
      <button type="button" role="option" aria-selected="false"><svg className="ic"><use href="#c-bot" /></svg>
      <span className="dd-name">{"4 Month"}</span>
      <b className="notranslate">{"₹249.00"}</b></button>
      <button type="button" role="option" aria-selected="false"><svg className="ic"><use href="#c-bot" /></svg>
      <span className="dd-name">{"Permanent"}</span>
      <b className="notranslate">{"₹1500.00"}</b></button></div></div>
      <input type="hidden" name="plan_id" id="bpv" value="1" />{" "}
      <button className="btn w go" id="bgo" disabled={true} style={{ marginTop: "14px" } as CSSProperties}><svg className="ic"><use href="#i-rocket" /></svg>{"Pay & start bot"}</button>{" "}
      <Link className="btn o w" id="baf" to="/add-funds" style={{ marginTop: "8px" } as CSSProperties}>{"Add funds"}</Link>{" "}</form>{" "}</div>{" "}</div>{" "}{" "}{" "}</div>
    </AppShell>
  );
}
