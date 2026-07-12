const ELEMENT_ID = "debugging-fun-overlay";

function browserDetails() {
  const nav = globalThis.navigator;
  const screen = globalThis.screen;
  return [
    ["URL", globalThis.location?.href ?? "unknown"],
    ["Viewport", `${globalThis.innerWidth ?? "?"} × ${globalThis.innerHeight ?? "?"}`],
    ["Screen", screen ? `${screen.width} × ${screen.height} @ ${globalThis.devicePixelRatio || 1}x` : "unknown"],
    ["Language", nav?.language ?? "unknown"],
    ["Online", nav?.onLine === false ? "no" : "yes"],
    ["Platform", nav?.userAgentData?.platform ?? nav?.platform ?? "unknown"],
    ["User agent", nav?.userAgent ?? "unknown"]
  ];
}

/** Mount an opt-in browser diagnostics overlay. Returns a cleanup function. */
export function debuggingFun(options = false) {
  const config = typeof options === "boolean" ? { debuggingFun: options } : options;
  if (!config?.debuggingFun) return () => {};
  if (typeof document === "undefined") return () => {};

  document.getElementById(ELEMENT_ID)?.remove();
  const host = document.createElement("div");
  host.id = ELEMENT_ID;
  host.setAttribute("data-debugging-fun", "");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>
    :host{all:initial;position:fixed;z-index:2147483647;right:12px;bottom:12px;color:#e9fbf2;font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace}
    section{width:min(390px,calc(100vw - 24px));box-sizing:border-box;background:#101815f2;border:1px solid #51d890;border-radius:10px;box-shadow:0 10px 35px #0008;overflow:hidden}
    header{display:flex;align-items:center;justify-content:space-between;padding:9px 11px;background:#17251f;font-weight:700;color:#70efa8}
    button{border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:0 3px}
    dl{display:grid;grid-template-columns:max-content 1fr;gap:5px 10px;margin:0;padding:11px}
    dt{color:#86b99d} dd{margin:0;overflow-wrap:anywhere;color:#fff}
  </style><section role="complementary" aria-label="Debugging information"><header><span>debugging.fun</span><button type="button" aria-label="Close debugging overlay">×</button></header><dl></dl></section>`;

  const list = root.querySelector("dl");
  for (const [label, value] of browserDetails()) {
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = label;
    detail.textContent = value;
    list.append(term, detail);
  }
  const cleanup = () => host.remove();
  root.querySelector("button").addEventListener("click", cleanup);
  (config.container ?? document.body).append(host);
  return cleanup;
}

export default debuggingFun;
