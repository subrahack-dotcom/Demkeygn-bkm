import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/store")({
  head: () => ({
    meta: [
      { title: "Buy Keys · Keygen" },
      { name: "description", content: "Buy Keys — Keygen" },
      { property: "og:title", content: "Buy Keys · Keygen" },
      { property: "og:description", content: "Buy Keys — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: StorePage,
});

// Page-specific styles copied from the original page.
const PAGE_CSS = [
  ".cf-ov{position:fixed;inset:0;z-index:99;display:grid;place-items:end center;background:#000c;background:radial-gradient(120% 70% at 50% 100%,color-mix(in srgb,var(--p) 30%,transparent),#000d 65%);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);animation:cf-fade .25s ease}.cf-ov[hidden]{display:none}.cf{position:relative;width:min(440px,100%);overflow:hidden;border-radius:30px 30px 0 0;padding:10px 20px calc(22px + env(safe-area-inset-bottom));background:linear-gradient(180deg,var(--card2),var(--card));border-top:1px solid var(--p);box-shadow:0 -24px 70px -24px var(--p),inset 0 1px 0 #ffffff14;animation:cf-up .42s cubic-bezier(.2,.9,.25,1.08)}.cf::before{content:\"\";position:absolute;left:50%;top:-90px;width:300px;height:180px;transform:translateX(-50%);background:radial-gradient(closest-side,var(--p),transparent);opacity:.35;filter:blur(24px);pointer-events:none}.cf>*{position:relative}.cf-grab{width:42px;height:4px;border-radius:9px;background:var(--line);margin:0 auto 16px}.cf-top{display:flex;gap:12px;align-items:center}.cf-top>i{display:grid;place-items:center;flex:none;width:46px;height:46px;border-radius:15px;background:var(--grad);color:var(--on);box-shadow:0 8px 22px -6px var(--p)}.cf-top>i .ic{margin:0;width:1.4em;height:1.4em}.cf-top h3{margin:0;font-size:1.1rem;line-height:1.25}.cf-top div{min-width:0}.cf-top .mu{font-size:.88rem}.cf-amt{margin:16px 0 4px;font-size:2.8rem;line-height:1.1;font-weight:900;letter-spacing:-.02em;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;width:fit-content}.cf-row{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-top:10px;padding:10px 14px;border-radius:14px;background:var(--field);border:1px solid var(--line);font-size:.86rem;color:var(--mu)}.cf-row b{color:var(--fg);font-weight:800}.cf-row .nx{color:var(--ok)}.cf-row .nx.neg{color:var(--er)}.cf-chips{display:flex;gap:14px;justify-content:center;margin-top:12px;font-size:.78rem;color:var(--mu)}.cf-chips .ic{width:1em;height:1em;color:var(--p)}.sp{--x:0px;--pr:0;position:relative;height:64px;margin-top:16px;border-radius:99px;background:var(--field);border:1px solid var(--line);overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;outline:none;box-shadow:inset 0 2px 10px #0006}.sp:focus-visible{box-shadow:0 0 0 2px var(--p),inset 0 2px 10px #0006}.sp.drag{cursor:grabbing}.sp-fill{position:absolute;left:0;top:0;bottom:0;width:calc(var(--x) + 57px);border-radius:99px;background:linear-gradient(110deg,var(--p),var(--p2));opacity:calc(.3 + var(--pr)*.7)}.sp-txt,.sp-done{position:absolute;inset:0;display:grid;place-items:center;font:700 .98rem \"DM Sans\",system-ui,sans-serif;letter-spacing:.02em;pointer-events:none}.sp-txt{padding-left:46px;color:transparent;background:linear-gradient(100deg,var(--mu) 38%,var(--fg) 50%,var(--mu) 62%) 0 0/250% 100%;-webkit-background-clip:text;background-clip:text;animation:cf-shim 2.4s linear infinite;opacity:calc(1 - var(--pr)*3.2)}.sp-done{color:var(--on);opacity:0;transform:translateY(6px);transition:opacity .25s ease .1s,transform .25s ease .1s}.sp-ch{position:absolute;right:20px;top:50%;transform:translateY(-50%);display:flex;color:var(--mu);opacity:calc(1 - var(--pr)*2);pointer-events:none}.sp-ch i{font-style:normal;font-size:1.5rem;line-height:1;animation:cf-ch 1.3s ease-in-out infinite}.sp-ch i:nth-child(2){animation-delay:.15s}.sp-ch i:nth-child(3){animation-delay:.3s}.sp-th{position:absolute;left:5px;top:5px;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;color:var(--on);background:var(--grad);transform:translateX(var(--x)) scale(calc(1 + var(--pr)*.1));box-shadow:0 0 0 calc(var(--pr)*9px) var(--soft),0 8px 22px -4px var(--p);will-change:transform}.sp-th .ic{margin:0;width:1.45em;height:1.45em;grid-area:1/1;transition:opacity .2s ease,transform .3s ease}.sp-th .k2{opacity:0;transform:scale(.4) rotate(-40deg)}.sp.arm .sp-th{animation:cf-pulse .7s ease-in-out infinite}.sp.snap .sp-th,.sp.snap .sp-fill{transition:transform .38s cubic-bezier(.3,1.35,.5,1),width .38s cubic-bezier(.3,1.35,.5,1),opacity .3s ease}.sp.wig .sp-th{animation:cf-wig .55s ease}.sp.ok{border-color:var(--ok)}.sp.ok .sp-fill{background:linear-gradient(110deg,var(--ok),var(--p2));opacity:1}.sp.ok .sp-txt,.sp.ok .sp-ch{opacity:0}.sp.ok .sp-done{opacity:1;transform:none}.sp.ok .sp-th{animation:none;background:#fff;color:#0b7a52}.sp.ok .k1{opacity:0;transform:scale(.4)}.sp.ok .k2{opacity:1;transform:none}.cf.flash::after{content:\"\";position:absolute;inset:0;background:radial-gradient(60% 50% at 80% 80%,var(--ok),transparent);opacity:0;pointer-events:none;animation:cf-flash .7s ease-out}.cf-no{width:100%;margin-top:8px;padding:11px;background:none;border:0;color:var(--mu);font:inherit;cursor:pointer;border-radius:12px}.cf-no:hover{color:var(--fg)}.pt{position:absolute;width:8px;height:8px;margin:-4px;border-radius:50%;background:var(--p);pointer-events:none;animation:cf-pt .85s cubic-bezier(.1,.7,.3,1) forwards}.pt:nth-child(3n){background:var(--p2)}.pt:nth-child(3n+1){background:#fff;width:5px;height:5px}@keyframes cf-fade{from{opacity:0}}@keyframes cf-up{from{transform:translateY(100%)}}@keyframes cf-shim{to{background-position:-250% 0}}@keyframes cf-ch{0%,100%{opacity:.2;transform:translateX(0)}50%{opacity:1;transform:translateX(4px)}}@keyframes cf-pulse{50%{box-shadow:0 0 0 14px transparent,0 8px 26px 0 var(--p)}}@keyframes cf-wig{30%{transform:translateX(calc(var(--x) + 18px))}60%{transform:translateX(calc(var(--x) + 4px))}}@keyframes cf-flash{20%{opacity:.5}to{opacity:0}}@keyframes cf-pt{from{transform:translate(0,0) scale(1)}to{transform:translate(var(--dx),var(--dy)) scale(0);opacity:0}}@media(prefers-reduced-motion:reduce){.cf-ov,.cf,.sp-txt,.sp-ch i,.sp.arm .sp-th,.sp.wig .sp-th,.cf.flash::after{animation:none}.sp.snap .sp-th,.sp.snap .sp-fill{transition:none}.pt{display:none}}",
  ".sw{display:grid;grid-template-columns:1fr 1fr;position:relative;background:var(--field);border:1px solid var(--line);border-radius:99px;padding:4px;margin-bottom:14px}.sw i{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:99px;background:linear-gradient(110deg,var(--p),var(--p2));transition:transform .32s cubic-bezier(.4,0,.2,1);will-change:transform}.sw.sh i{transform:translateX(100%)}.sw button{position:relative;background:none;border:0;color:var(--mu);font:700 .95rem \"DM Sans\",system-ui,sans-serif;padding:10px;cursor:pointer;transition:color .25s ease}.sw [aria-pressed=true]{color:var(--on)}.view{animation:in .3s cubic-bezier(.2,.8,.2,1)}.view[hidden]{display:none}@keyframes in{from{opacity:0;transform:translateY(8px)}}.view.fx{opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .15s ease,transform .15s ease}.cats,.plans{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px}.cats{margin-bottom:12px}.cats button,.plans button{flex:none;border:1px solid var(--line);background:var(--field);color:var(--fg);border-radius:14px;padding:9px 14px;font:inherit;cursor:pointer;transition:background .2s ease,border-color .2s ease,box-shadow .2s ease}.cats [aria-pressed=true],.plans [aria-pressed=true]{background:var(--soft);border-color:var(--p);box-shadow:inset 0 0 0 1px var(--p)}.plans b{display:block}.plans button:disabled{opacity:.4}.grid-sh{display:grid;gap:22px;grid-template-columns:repeat(auto-fill,minmax(290px,1fr))}.pc{border-radius:26px;overflow:hidden;background:var(--card);border:1px solid var(--line)}.pc[hidden]{display:none}.med{position:relative;height:170px;background:radial-gradient(circle at 30% 20%,var(--p),transparent 60%),radial-gradient(circle at 85% 90%,var(--p2),transparent 55%),var(--field);display:grid;place-items:center;overflow:hidden}.med>img,.med>video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}.med>video{background:#000}.med>[hidden]{display:none}.med>svg{width:48px;height:48px;color:#fff}.med>iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}.mp{position:absolute;inset:0;z-index:1;border:0;background:#0005;color:#fff;font:800 1.05rem system-ui,sans-serif;cursor:pointer}@media(min-width:700px){.med{height:150px}}.mt{position:absolute;top:10px;right:10px;z-index:2;border:0;border-radius:99px;background:#000a;color:#fff;padding:7px 14px;cursor:pointer}.pb{padding:16px;display:grid;gap:12px}.pb h2{margin:0;font-size:1.35rem;text-align:center}.lk{display:flex;gap:8px}.lk a{flex:1;text-align:center;padding:10px;border-radius:12px;border:1px dashed var(--p);color:var(--fg);text-decoration:none;font-size:.9rem}.qy{display:flex;align-items:center;justify-content:space-between;background:var(--field);border-radius:14px;padding:6px}.qy button{width:42px;height:42px;border:0;border-radius:10px;background:var(--soft);color:var(--fg);font-size:1.4rem}.qy input{width:90px;text-align:center;background:none;border:0;margin:0;font-weight:800;font-size:1.2rem}.buy{border:0;border-radius:16px;padding:15px;font:800 1.05rem inherit;color:var(--on);background:linear-gradient(110deg,var(--p),var(--p2));cursor:pointer}.buy:disabled{filter:grayscale(1);opacity:.55}.buy.mnt,.buy.mnt:disabled{background:#f59e0b1f;color:#fbbf24;border:1px dashed #f59e0b99;filter:none;opacity:1}.mnote{display:flex;gap:8px;align-items:flex-start;background:#f59e0b14;border:1px solid #f59e0b4d;border-radius:12px;padding:9px 11px;font-size:.82rem;line-height:1.45}.mnote b{color:#fbbf24;display:block;margin-bottom:2px}@media(prefers-reduced-motion:reduce){.view,.sw i{animation:none;transition:none}}",
] as const;

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function StorePage() {
  return (
    <AppShell>
      <div className="wrap pg-store">{" "}
      <div className="offer" role="note">{" "}
      <i className="o-ic"><svg className="ic"><use href="#c-fire" /></svg></i>{" "}
      <div className="o-tx"><b className="o-t">{"Live offer"}</b>
      <p>{"🔥 Special Offer! Har key par ₹1.00 ki chhoot. Abhi generate karein."}</p></div>{" "}
      <div className="o-pr notranslate"><small>{"Flat off"}</small>
      <b>{"₹1.00"}</b></div>{" "}</div>{" "}
      <div className="sw sh" id="sw"><i />
      <button type="button" id="bc" aria-pressed="false">{"Classic"}</button>
      <button type="button" id="bs" aria-pressed="true">{"Showcase"}</button></div>{" "}
      <form className="card gen view" id="f" hidden onSubmit={(event) => event.preventDefault()}>{" "}{" "}
      <div className="gen-head"><i><svg className="ic"><use href="#i-key" /></svg></i>
      <div><h1>{"Key Generator"}</h1>
      <div className="sm mu">{"Instant delivery"}</div></div>
      <span className="badge notranslate">{"₹0.00"}</span></div>{" "}
      <div className="gcols"><div>{" "}
      <label><svg className="ic"><use href="#i-cart" /></svg>{"Category"}</label>
      <div className="dd" id="cg"><button type="button" className="dd-btn" aria-haspopup="listbox" aria-expanded="false"><span className="dd-name">{"Select category"}</span>
      <svg className="ic caret"><use href="#i-chev" /></svg></button>
      <div className="dd-list" role="listbox"><button type="button" role="option" aria-selected="false"><svg className="ic"><use href="#c-folder" /></svg>
      <span className="dd-name">{"NON ROOT"}</span></button>
      <button type="button" role="option" aria-selected="false"><svg className="ic"><use href="#c-folder" /></svg>
      <span className="dd-name">{"ROOT MOBILE"}</span></button></div></div>{" "}
      <label><svg className="ic"><use href="#i-bolt" /></svg>{"Product type"}</label>
      <div className="dd" id="p"><button type="button" className="dd-btn" aria-haspopup="listbox" aria-expanded="false" disabled={true}><span className="dd-name">{"Select category first"}</span>
      <svg className="ic caret"><use href="#i-chev" /></svg></button>
      <div className="dd-list" role="listbox" /></div>{" "}
      <p className="sm mu" id="sd" style={{ marginTop: "4px" } as CSSProperties} />{" "}
      <div className="mnote" id="mnt" hidden><span>{"🔧"}</span>
      <span><b id="mntt" />
      <br />
      <span id="mntm" /></span></div>{" "}
      <label><svg className="ic"><use href="#i-hourglass" /></svg>{"Validity"}</label>
      <div className="dd" id="l"><button type="button" className="dd-btn" aria-haspopup="listbox" aria-expanded="false" disabled={true}><span className="dd-name">{"Select product first"}</span>
      <svg className="ic caret"><use href="#i-chev" /></svg></button>
      <div className="dd-list" role="listbox" /></div>
      <input type="hidden" name="plan_id" id="pid" value="" />{" "}</div>
      <div>{" "}
      <label htmlFor="n"><svg className="ic"><use href="#i-hash" /></svg>{"Quantity"}</label>{" "}
      <div className="qbar"><button type="button" className="q" id="minus" aria-label="Less" disabled={true}>{"−"}</button>
      <input id="n" name="quantity" type="number" min="1" defaultValue="1" inputMode="numeric" />
      <button type="button" className="q" id="plus" aria-label="More">{"+"}</button></div>{" "}
      <div className="quickq"><button type="button" data-q="1" aria-pressed="true">{"1"}</button>
      <button type="button" data-q="5" aria-pressed="false">{"5"}</button>
      <button type="button" data-q="10" aria-pressed="false">{"10"}</button>
      <button type="button" data-q="50" aria-pressed="false">{"50"}</button></div>{" "}
      <div className="receipt"><div><span>{"Price per key"}</span>
      <b id="each">{"₹0.00"}</b></div>
      <div className="sv" id="sv" hidden><span>{"You save"}</span>
      <b id="sav" /></div>
      <div className="tot"><span>{"Total"}</span>
      <b id="t">{"₹0.00"}</b></div></div>{" "}
      <button className="btn w go" id="go" disabled={true}>{"Generate key"}</button>{" "}
      <Link id="af" className="btn o w" hidden to="/add-funds" style={{ marginTop: "8px" } as CSSProperties}>{"Add funds"}</Link>{" "}</div></div>{" "}</form>{" "}{" "}{" "}
      <style>{PAGE_CSS[0]}</style>{" "}
      <div className="cf-ov" id="cfo" hidden role="dialog" aria-modal="true" aria-labelledby="cfn"><div className="cf" id="cfs">{" "}
      <div className="cf-grab" />{" "}
      <div className="cf-top"><i><svg className="ic"><use href="#i-key" /></svg></i>
      <div><h3 id="cfn" />
      <div className="mu" id="cfd" /></div></div>{" "}
      <div className="cf-amt notranslate" id="cfa" />{" "}
      <div className="cf-row notranslate" id="cfr"><span>{"Balance "}
      <b id="cf1" /></span>
      <span>{"Baad me "}
      <b className="nx" id="cf2" /></span></div>{" "}
      <div className="cf-chips"><span><svg className="ic"><use href="#i-bolt" /></svg>{"Instant delivery"}</span>
      <span><svg className="ic"><use href="#i-shield" /></svg>{"Secure order"}</span></div>{" "}
      <div className="sp" id="cfp" role="slider" tabIndex={0} aria-label="Slide to confirm purchase" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>{" "}
      <div className="sp-fill" />
      <div className="sp-txt">{"Slide karke confirm karein"}</div>
      <div className="sp-ch"><i>{"›"}</i>
      <i>{"›"}</i>
      <i>{"›"}</i></div>
      <div className="sp-done">{"Confirmed · key ban rahi hai…"}</div>{" "}
      <div className="sp-th" id="cft"><svg className="ic k1"><use href="#i-key" /></svg>
      <svg className="ic k2"><use href="#i-ok" /></svg></div>{" "}</div>{" "}
      <button type="button" className="cf-no" id="cfx">{"Cancel"}</button>{" "}</div></div>{" "}{" "}
      <style>{PAGE_CSS[1]}</style>{" "}
      <div id="shv" className="view"><div className="cats" id="cats"><button type="button" aria-pressed="true">{"All"}</button>
      <button type="button" aria-pressed="false">{"NON ROOT"}</button>
      <button type="button" aria-pressed="false">{"ROOT MOBILE"}</button></div>
      <div className="grid-sh" id="list"><article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/d9d3e304c432fc78.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"PRIME HOOK NONROOT"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"1 Days"}
      <b>{"₹28.00"}</b></button>
      <button type="button">{"3 Days"}
      <b>{"₹68.00"}</b></button>
      <button type="button">{"7 Days"}
      <b>{"₹98.00"}</b></button>
      <button type="button">{"10 Days"}
      <b>{"₹148.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹28.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/8bfa7e2e9d379738.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"DRIP WIRE IOS + NONROOT"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"6 Hours"}
      <b>{"₹18.00"}</b></button>
      <button type="button">{"12 Hours"}
      <b>{"₹31.00"}</b></button>
      <button type="button">{"1 Days"}
      <b>{"₹48.00"}</b></button>
      <button type="button">{"7 Days"}
      <b>{"₹98.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹18.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/e0b4b797d8284c57.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"REZZX NONROOT + IOS"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"1 Hours"}
      <b>{"₹9.00"}</b></button>
      <button type="button">{"2 Hours"}
      <b>{"₹14.00"}</b></button>
      <button type="button">{"3 Hours"}
      <b>{"₹19.00"}</b></button>
      <button type="button">{"6 Hours"}
      <b>{"₹49.00"}</b></button>
      <button type="button">{"12 Hours"}
      <b>{"₹69.00"}</b></button>
      <button type="button">{"1 Days"}
      <b>{"₹98.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹9.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/4dc768b466f4bdbd.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"DRIP CLIENT APKMOD"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"1 Days"}
      <b>{"₹24.00"}</b></button>
      <button type="button">{"3 Days"}
      <b>{"₹58.00"}</b></button>
      <button type="button">{"7 Days"}
      <b>{"₹98.00"}</b></button>
      <button type="button">{"15 Days"}
      <b>{"₹149.00"}</b></button>
      <button type="button">{"30 Days"}
      <b>{"₹198.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹24.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/a7803a3cd5bc15f4.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"LEGEND WIRE NONROOT+IOS"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"3 Hours"}
      <b>{"₹14.00"}</b></button>
      <button type="button">{"6 Hours"}
      <b>{"₹28.00"}</b></button>
      <button type="button">{"12 Hours"}
      <b>{"₹58.00"}</b></button>
      <button type="button">{"1 Day"}
      <b>{"₹78.00"}</b></button>
      <button type="button">{"3 Days"}
      <b>{"₹148.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹14.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/2fda5b5d87b1b2af.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"PHANTOM PANEL"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"3 Hours"}
      <b>{"₹18.00"}</b></button>
      <button type="button">{"6 Hours"}
      <b>{"₹33.50"}</b></button>
      <button type="button">{"12 Hours"}
      <b>{"₹64.00"}</b></button>
      <button type="button">{"1 Day"}
      <b>{"₹77.00"}</b></button>
      <button type="button">{"3 Day"}
      <b>{"₹109.00"}</b></button>
      <button type="button">{"7 Day"}
      <b>{"₹198.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹18.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/50bc8561319a2163.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"SILENT CHEAT (Brutal)"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"1 Day"}
      <b>{"₹28.00"}</b></button>
      <button type="button">{"3 Day"}
      <b>{"₹48.00"}</b></button>
      <button type="button">{"7 Day"}
      <b>{"₹148.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹28.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/3aa26d293825b687.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"HG CHEATS APK MOD"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"1 Days"}
      <b>{"₹38.00"}</b></button>
      <button type="button">{"7 Days"}
      <b>{"₹98.00"}</b></button>
      <button type="button">{"10 Days"}
      <b>{"₹148.00"}</b></button>
      <button type="button">{"30 Days"}
      <b>{"₹198.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹38.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/1a8e9ac2bd896a85.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"ANGRY MOD"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"1 Day"}
      <b>{"₹18.00"}</b></button>
      <button type="button">{"7 Day"}
      <b>{"₹98.00"}</b></button>
      <button type="button">{"15 Day"}
      <b>{"₹198.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹18.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/2a4dd57c26eed9b8.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"SILENT CHEAT (safe)"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"1 Day"}
      <b>{"₹28.00"}</b></button>
      <button type="button">{"3 Day"}
      <b>{"₹48.00"}</b></button>
      <button type="button">{"7 Day"}
      <b>{"₹98.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹28.00"}</button></div></article>
      <article className="pc"><div className="med"><video src="https://pythlix.shop/vuploads/a21dcb3e308a3092.mp4" controls={true} playsInline={true} preload="metadata" /></div>
      <div className="pb"><h2>{"TOBI X RIN ROOT"}</h2>
      <div className="lk"><a href="https://t.me/flientfiles" target="_blank" rel="noopener">{"Updated file"}</a></div>
      <div className="plans"><button type="button" aria-pressed="true">{"1 Day"}
      <b>{"₹48.00"}</b></button>
      <button type="button">{"7 Day"}
      <b>{"₹138.00"}</b></button>
      <button type="button">{"15 Day"}
      <b>{"₹198.00"}</b></button></div>
      <div className="qy"><button type="button">{"−"}</button>
      <input type="number" min="1" max="500" inputMode="numeric" aria-label="Quantity" defaultValue="1" />
      <button type="button">{"+"}</button></div>
      <button className="buy" type="button" disabled={true}>{"Balance kam hai · ₹48.00"}</button></div></article></div></div>{" "}{" "}</div>
    </AppShell>
  );
}
