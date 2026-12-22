import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/add-funds")({
  head: () => ({
    meta: [
      { title: "Add Funds · Keygen" },
      { name: "description", content: "Add Funds — Keygen" },
      { property: "og:title", content: "Add Funds · Keygen" },
      { property: "og:description", content: "Add Funds — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: AddFundsPage,
});

// Page-specific styles copied from the original page.
const PAGE_CSS = [
  ".af{max-width:560px;margin:0 auto}.wal{position:relative;overflow:hidden;border-radius:18px;padding:18px;background:var(--grad);color:var(--on);box-shadow:0 14px 40px color-mix(in srgb,var(--p) 30%,transparent);margin-bottom:12px}.wal:after{content:\"\";position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:#ffffff1f}.wal:before{content:\"\";position:absolute;right:30px;bottom:-60px;width:120px;height:120px;border-radius:50%;background:#ffffff14}.wal .l{opacity:.85;font-size:.85rem}.wal .v{font-size:2.3rem;font-weight:800;line-height:1.15}.wal p{opacity:.85;margin:6px 0 0;font-size:.84rem;max-width:80%}.wal a{position:relative;z-index:1;display:inline-flex;align-items:center;gap:6px;margin-top:12px;background:#0000002e;border-radius:10px;padding:7px 12px;font-weight:700;font-size:.84rem}.wsteps{display:flex;align-items:center;gap:6px;margin:0 0 12px}.wsteps span{flex:1;display:flex;align-items:center;gap:7px;font-size:.8rem;color:var(--mu)}.wsteps em{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--field);border:1px solid var(--line);font-style:normal;font-weight:800;font-size:.72rem}.wsteps .on{color:var(--fg);font-weight:700}.wsteps .on em{background:var(--grad);color:var(--on);border:0}.wsteps hr{flex:0 0 18px;border:0;height:2px;background:var(--line);margin:0}.amts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.amc{position:relative;display:block;margin:0;padding:14px 12px;border-radius:14px;background:var(--field);border:1.5px solid var(--line);cursor:pointer;transition:transform .15s,border-color .15s,background .15s;color:var(--fg)}.amc input{position:absolute;opacity:0;width:1px;height:1px}.amc b{display:block;font-size:1.35rem}.amc small{display:inline-flex;align-items:center;gap:4px;margin-top:5px;font-size:.78rem;font-weight:700;color:var(--ok);background:#3fd49b1c;border-radius:99px;padding:2px 9px}.amc small .ic{margin:0;width:13px;height:13px}.amc:active{transform:scale(.98)}.amc:has(:checked){border-color:var(--p);background:var(--soft);box-shadow:0 0 0 3px color-mix(in srgb,var(--p) 25%,transparent)}.amc:has(:checked):after{content:\"✓\";position:absolute;top:8px;right:10px;width:20px;height:20px;border-radius:50%;background:var(--p);color:var(--on);display:grid;place-items:center;font-size:.72rem;font-weight:800}.amc:has(:focus-visible){outline:2px solid var(--p)}.amc .tag{position:absolute;top:-8px;left:12px;font-size:.66rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;border-radius:99px;padding:2px 8px;background:var(--grad);color:var(--on)}.sumbox{margin-top:14px;border:1px dashed var(--p);border-radius:14px;padding:10px 14px;background:var(--field)}.sumbox>div{display:flex;justify-content:space-between;gap:10px;padding:3px 0;color:var(--mu)}.sumbox b{color:var(--fg)}.sumbox .tot{border-top:1px solid var(--line);margin-top:5px;padding-top:8px}.sumbox .tot b{font-size:1.2rem;color:var(--ok)}.sumbox .bo b{color:var(--ok)}.trust{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:12px;color:var(--mu);font-size:.78rem}.trust span{display:inline-flex;align-items:center;gap:5px}.trust .ic{margin:0;width:14px;height:14px;color:var(--ok)}@media(min-width:560px){.amts{grid-template-columns:1fr 1fr 1fr}}",
] as const;

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function AddFundsPage() {
  return (
    <AppShell>
      <div className="wrap pg-add_funds">{" "}
      <style>{PAGE_CSS[0]}</style>{" "}
      <div className="af">{" "}
      <div className="wal"><div className="l">{"Wallet balance"}</div>
      <div className="v notranslate">{"₹0.00"}</div>
      <p>{"Kisi bhi UPI app se pay karein. Har deposit pe bonus milta hai."}</p>
      <Link to="/deposits"><svg className="ic" style={{ margin: "0" } as CSSProperties}><use href="#i-doc" /></svg>{" Deposit history"}</Link></div>{" "}
      <div className="wsteps"><span className="on"><em>{"1"}</em>{"Amount"}</span>
      <hr />
      <span><em>{"2"}</em>{"Pay"}</span>
      <hr />
      <span><em>{"3"}</em>{"Done"}</span></div>{" "}
      <form className="card" id="af" onSubmit={(event) => event.preventDefault()}>{" "}
      <h2>{"Amount chuno"}</h2>
      <p className="mu sm">{"Jitna zyada deposit, utna zyada bonus"}</p>{" "}
      <div className="amts"><label className="amc"><span className="tag">{"Best value"}</span>
      <input type="radio" name="amount" value="20" data-b="1.0" required={true} />
      <b className="notranslate">{"₹20"}</b>
      <small><svg className="ic"><use href="#i-gift" /></svg>
      <span className="notranslate">{"+₹1"}</span>{" bonus"}</small></label>
      <label className="amc"><input type="radio" name="amount" value="50" data-b="2.0" required={true} />
      <b className="notranslate">{"₹50"}</b>
      <small><svg className="ic"><use href="#i-gift" /></svg>
      <span className="notranslate">{"+₹2"}</span>{" bonus"}</small></label>
      <label className="amc"><input type="radio" name="amount" value="100" data-b="5.0" required={true} />
      <b className="notranslate">{"₹100"}</b>
      <small><svg className="ic"><use href="#i-gift" /></svg>
      <span className="notranslate">{"+₹5"}</span>{" bonus"}</small></label>
      <label className="amc"><input type="radio" name="amount" value="250" data-b="10.0" required={true} />
      <b className="notranslate">{"₹250"}</b>
      <small><svg className="ic"><use href="#i-gift" /></svg>
      <span className="notranslate">{"+₹10"}</span>{" bonus"}</small></label>
      <label className="amc"><input type="radio" name="amount" value="500" data-b="15.0" required={true} />
      <b className="notranslate">{"₹500"}</b>
      <small><svg className="ic"><use href="#i-gift" /></svg>
      <span className="notranslate">{"+₹15"}</span>{" bonus"}</small></label>
      <label className="amc"><input type="radio" name="amount" value="1500" data-b="30.0" required={true} />
      <b className="notranslate">{"₹1,500"}</b>
      <small><svg className="ic"><use href="#i-gift" /></svg>
      <span className="notranslate">{"+₹30"}</span>{" bonus"}</small></label></div>{" "}
      <div className="sumbox" id="sum" hidden><div><span>{"You pay"}</span>
      <b className="notranslate" id="s1" /></div>
      <div className="bo"><span>{"Bonus"}</span>
      <b className="notranslate" id="s2" /></div>
      <div className="tot"><span>{"Wallet me milega"}</span>
      <b className="notranslate" id="s3" /></div></div>{" "}
      <button className="btn w" id="go" style={{ marginTop: "14px" } as CSSProperties} disabled={true}>{"Amount chuno"}</button>{" "}
      <div className="trust"><span><svg className="ic"><use href="#i-lock" /></svg>{"Secure UPI"}</span>
      <span><svg className="ic"><use href="#i-bolt" /></svg>{"Instant credit"}</span>
      <span><svg className="ic"><use href="#i-ok" /></svg>{"Auto verify"}</span></div>{" "}</form></div>{" "}{" "}</div>
    </AppShell>
  );
}
