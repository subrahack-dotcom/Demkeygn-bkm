import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AppShell } from "@/components/site/AppShell";

export const Route = createFileRoute("/numbers")({
  head: () => ({
    meta: [
      { title: "Virtual Numbers · Keygen" },
      { name: "description", content: "Virtual Numbers — Keygen" },
      { property: "og:title", content: "Virtual Numbers · Keygen" },
      { property: "og:description", content: "Virtual Numbers — Keygen" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", "data-theme": "mono" }, body: {} } },
  component: NumbersPage,
});

// Page-specific styles copied from the original page.
const PAGE_CSS = [
  ".nm{max-width:680px;margin:0 auto}.nm .stp{display:flex;align-items:center;gap:8px;font-weight:800;margin:0 0 10px}.nm .stp i{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--grad);color:var(--on);font-style:normal;font-size:.8rem}.fl{width:28px;height:20px;border-radius:4px;object-fit:cover;flex:none;box-shadow:0 0 0 1px #0004}.fl.ph{display:inline-grid;place-items:center;font-size:1rem;box-shadow:none}.lg{width:38px;height:38px;border-radius:11px;flex:none;object-fit:contain;background:#fff;padding:6px;box-shadow:0 2px 8px #0003}.lg.ltr{display:inline-grid;place-items:center;color:#fff;font-weight:800;font-size:1.05rem;padding:0}.cbtn{display:flex;align-items:center;gap:10px;width:100%;background:var(--field);border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;color:var(--fg);font:inherit;font-weight:700;cursor:pointer;text-align:left}.cbtn:active{transform:scale(.99)}.cbtn span.t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cbtn .mu{font-weight:500}.sbox{position:relative;margin:10px 0}.sbox input{width:100%;padding-left:38px}.sbox:before{content:\"\";position:absolute;left:13px;top:50%;width:11px;height:11px;margin-top:-8px;border:2px solid var(--mu);border-radius:50%}.sbox:after{content:\"\";position:absolute;left:25px;top:50%;width:6px;height:2px;margin-top:5px;background:var(--mu);transform:rotate(45deg)}.sgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-height:380px;overflow:auto;padding:2px}.sgrid button{display:flex;align-items:center;gap:10px;background:var(--field);border:1.5px solid var(--line);border-radius:14px;padding:10px;color:var(--fg);font:inherit;text-align:left;cursor:pointer;min-width:0;transition:transform .12s,border-color .12s}.sgrid button:active{transform:scale(.97)}.sgrid button.on{border-color:var(--p);background:var(--soft);box-shadow:0 0 0 2px color-mix(in srgb,var(--p) 30%,transparent)}.sgrid h6{grid-column:1/-1;margin:6px 2px 0;color:var(--mu);font-size:.75rem;text-transform:uppercase;letter-spacing:.08em}.sgrid button.out{opacity:.55;cursor:not-allowed;filter:grayscale(1)}.sgrid button.out:active{transform:none}.sgrid em{font-style:normal;color:var(--er);font-size:.78rem;font-weight:800}.sgrid .n{min-width:0;flex:1}.sgrid .n b{display:block;font-size:.9rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sgrid .n span{color:var(--p);font-weight:800;font-size:.85rem}.bar{position:sticky;bottom:8px;margin-top:12px;display:flex;align-items:center;gap:10px;background:var(--card2,var(--card));border:1.5px solid var(--p);border-radius:16px;padding:10px 12px;box-shadow:0 10px 30px #0006;z-index:5}.bar[hidden]{display:none}.bar .i{flex:1;min-width:0;display:flex;align-items:center;gap:10px}.bar .i div{min-width:0}.bar .i b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nzsheet{position:fixed;inset:0;z-index:1000;display:flex;align-items:flex-end;justify-content:center}.nzsheet[hidden]{display:none}.nz-bg{position:absolute;inset:0;background:rgba(0,0,0,.6);animation:nfade .2s}.nz-box{position:relative;width:100%;max-width:560px;max-height:86vh;display:flex;flex-direction:column;background:var(--card);border-radius:22px 22px 0 0;padding:14px 14px 18px;box-shadow:0 -10px 40px #0008;animation:nup .25s cubic-bezier(.2,.9,.3,1)}.nz-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.nz-head button{background:var(--field);border:0;color:var(--fg);width:34px;height:34px;border-radius:50%;font-size:1rem;cursor:pointer}.nz-list{overflow:auto;margin-top:4px}.nz-list h6{margin:12px 4px 6px;color:var(--mu);font-size:.75rem;text-transform:uppercase;letter-spacing:.08em}.crow{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;border-radius:12px;padding:11px 8px;color:var(--fg);font:inherit;text-align:left;cursor:pointer}.crow:hover,.crow:active,.crow.on{background:var(--soft)}@keyframes nfade{from{opacity:0}}@keyframes nup{from{transform:translateY(60px);opacity:0}}.oc{margin-top:12px;border:1.5px solid var(--line);border-radius:20px;padding:14px;background:var(--card);animation:nup .3s;position:relative;overflow:hidden}.oc.w{border-color:var(--p)}.oc.r{border-color:var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 18%,transparent)}.oc .hd{display:flex;align-items:center;gap:10px}.oc .hd .m{flex:1;min-width:0}.oc .hd b{display:block}.oc .hd .sm{display:flex;align-items:center;gap:6px}.stps{display:flex;gap:6px;margin:12px 0}.stps div{flex:1;text-align:center;font-size:.7rem;color:var(--mu);border-top:3px solid var(--line);padding-top:5px}.stps div.d{border-color:var(--ok);color:var(--ok)}.stps div.a{border-color:var(--p);color:var(--p);font-weight:700}.ph2{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--field);border-radius:14px;padding:12px 14px}.ph2 b{font-size:1.3rem;letter-spacing:.6px;word-break:break-all}.cp{border:0;background:var(--soft);color:var(--p);font-weight:800;border-radius:10px;padding:8px 12px;cursor:pointer;font:inherit;font-weight:800;white-space:nowrap}.cp.ok{color:var(--ok)}.tm{margin-top:12px}.tm .row2{display:flex;justify-content:space-between;font-size:.85rem;color:var(--mu);margin-bottom:5px}.tm .row2 b{color:var(--fg);font-variant-numeric:tabular-nums}.pg{height:6px;border-radius:9px;background:var(--field);overflow:hidden}.pg i{display:block;height:100%;width:100%;background:var(--grad);border-radius:9px;transition:width 1s linear}.dots span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:var(--p);animation:nb 1.2s infinite}.dots span:nth-child(2){animation-delay:.2s}.dots span:nth-child(3){animation-delay:.4s}@keyframes nb{0%,80%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1.2)}}.otp{display:flex;gap:7px;justify-content:center;margin:14px 0 6px;flex-wrap:wrap}.otp i{font-style:normal;min-width:42px;padding:10px 0;text-align:center;font-size:1.7rem;font-weight:800;color:var(--ok);background:var(--field);border:1.5px solid color-mix(in srgb,var(--ok) 50%,transparent);border-radius:12px;animation:pop .35s both}@keyframes pop{from{transform:scale(.5);opacity:0}}.sms{font-size:.82rem;color:var(--mu);text-align:center;word-break:break-word}.acts{display:flex;gap:8px;margin-top:12px}.acts .btn{flex:1}.nrow{display:flex;align-items:center;gap:10px;background:var(--field);border:1px solid var(--line);border-radius:14px;padding:9px 10px;margin-top:8px}.nrow .lg{width:32px;height:32px}.nrow .m{flex:1;min-width:0}.nrow .sm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:var(--card2,var(--card));color:var(--fg);border:1px solid var(--ok);padding:10px 16px;border-radius:99px;z-index:1100;font-weight:700;box-shadow:0 8px 24px #0007;animation:nup .25s}.nm .msg{margin-top:10px;font-size:.9rem}.nm .msg.er{color:var(--er)}",
] as const;

// A frozen copy of the original page as it looked for the test account; nothing here is live data yet.
function NumbersPage() {
  return (
    <AppShell>
      <div className="wrap pg-numbers">{" "}
      <style>{PAGE_CSS[0]}</style>{" "}
      <div className="nm">{" "}
      <div className="card">{" "}
      <div className="stp"><i>{"1"}</i>{"Country"}</div>{" "}
      <button type="button" className="cbtn" id="cbtn"><span className="fl ph">{"🌐"}</span>
      <span className="t mu">{"Select country…"}</span>
      <svg className="ic"><use href="#i-chev" /></svg></button>{" "}
      <div className="stp" style={{ marginTop: "16px" } as CSSProperties}><i>{"2"}</i>{"App / Service"}</div>{" "}
      <div className="sbox" hidden><input id="nq" type="search" placeholder="Search app (Telegram, WhatsApp…)" autoComplete="off" /></div>{" "}
      <div className="sgrid" id="ns"><p className="mu sm">{"Pehle country chuniye."}</p></div>{" "}
      <div className="msg" id="nmsg" />{" "}</div>{" "}
      <div className="bar" id="bar" hidden><div className="i" id="binf" />
      <button className="btn o" id="nb">{"Buy"}</button></div>{" "}
      <div id="nactive" />{" "}
      <div className="card" style={{ marginTop: "12px" } as CSSProperties}><h2 style={{ marginTop: "0" } as CSSProperties}>{"Recent orders"}</h2>
      <div id="nhist"><p className="mu c">{"Abhi koi order nahi."}</p></div></div>{" "}</div>{" "}
      <div className="nzsheet" id="csheet" hidden><div className="nz-bg" id="cbg" />
      <div className="nz-box">{" "}
      <div className="nz-head"><b>{"Select country"}</b>
      <button type="button" id="cx" aria-label="Close">{"✕"}</button></div>{" "}
      <div className="sbox" style={{ marginTop: "0" } as CSSProperties}><input id="cq" type="search" placeholder="Search country…" autoComplete="off" /></div>{" "}
      <div className="nz-list" id="cl" /></div></div>{" "}{" "}</div>
    </AppShell>
  );
}
