/* 本地预览。改文案改本文件里的中文，改颜色和间距改 styles.css。
   原始 Android 代码在 source/ui。 */

const ORDER = "TTS-10482";
const TRACK = "1Z999AA10123456784";
const TAG = "TL-88421";
const SECOND = "1Z888BB10987654321";

const mark = (kind) => {
  if (kind === "error") return `<svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  if (kind === "info") return `<svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path d="M12 11v6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.2" r="1.35" fill="currentColor"/></svg>`;
  return `<svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path d="M5.5 12.5 10 17l8.5-10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
const screen = ({ title, back = "", backLabel = "Back", status, kind, body, dialog = "", dim, tight, flush, result, bare }) => {
  const loading = kind === "waiting";
  return `
  <div class="screen${loading ? " is-loading" : ""}">
    ${bare ? "" : `<header class="bar">
      <button class="back" aria-label="${backLabel}" ${back ? `data-go="${back}"` : "data-exit"}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <h1>${title}</h1>
    </header>
    <div class="hairline"></div>`}
    ${status && !loading ? `<div class="status ${kind || "info"}"><i></i><span>${status}</span></div>` : ""}
    <div class="body${dim && !loading ? " dim" : ""}${tight ? " tight" : ""}${flush ? " flush" : ""}">${body}</div>
    ${dialog}
    ${loading ? `<div class="veil" role="status" aria-live="polite" aria-busy="true"><div class="orbit" aria-hidden="true"><i></i></div><p>${status || ""}</p></div>` : ""}
    ${!loading && result ? `<div class="veil result ${result.kind || "success"}" role="status" aria-live="polite"><div class="mark">${mark(result.kind)}</div><p>${result.text || ""}</p></div>` : ""}
  </div>`;
};

const btn = (label, go, opt = {}) => {
  const cls = ["btn", opt.primary && "primary", opt.warn && "warn"].filter(Boolean).join(" ");
  const attr = go ? `data-go="${go}"` : opt.dismiss ? "data-dismiss" : "";
  return `<button class="${cls}" ${opt.disabled ? "disabled" : ""} ${attr}>${label}</button>`;
};
const row = (a, b) => `<div class="row">${a}${b}</div>`;
const lab = (text, required) => `<div class="lab">${required ? "<i aria-hidden=\"true\">*</i>" : ""}${text}</div>`;
const field = (value, placeholder) => `<input class="field" value="${value || ""}" placeholder="${placeholder || ""}" readonly>`;
const area = (value, placeholder) => `<textarea class="area" placeholder="${placeholder || ""}" readonly>${value || ""}</textarea>`;
const err = (text) => `<div class="field-error">${text}</div>`;
const parcel = (status) => {
  const hot = /unconfirmed|review|refused|failed|terminated|mismatch|damaged|hold/i.test(status);
  return `
  <div class="parcel"><b>${ORDER}</b><em class="${hot ? "hot" : "ok"}">${status}</em></div>
  <div class="waybill">First-leg shipment · ${TRACK}</div>`;
};
const fact = (k, v) => `<div class="fact"><span>${k}</span><b>${v}</b></div>`;
const notice = (kind, text) => `<div class="notice ${kind}"><i></i><span>${text}</span></div>`;
const banner = () => `<div class="return-banner">Return without a tag</div>`;
const product = () => `
  <div class="card">
    <h3>Product at payment</h3>
    <div class="plain">Gucci Jackie 1961 small shoulder bag</div>
    ${fact("Brand", "Gucci")}
    ${fact("Variant", "Medium / Brown")}
    <div class="shots"><div class="shot"></div><div class="shot alt"></div></div>
    ${fact("Paid price", "USD 2480")}
  </div>`;
const address = (title, lines) => `<div class="addr"><b>${title}</b>${lines.map((l) => `<div>${l}</div>`).join("")}</div>`;
const buyer = () => address("Recipient address", ["Jane Cooper", "120 Market St", "Austin, TX 78701", "US · 512-555-0198"]);
const seller = () => address("Original seller return address", ["Atelier North", "88 Warehouse Rd", "Los Angeles, CA 90021", "US"]);
function photoRequest({ completed = false, terminated = false } = {}) {
  const points = [
    ["Seal", "Show stamp", "example", "submitted"],
    ["Hardware", "Logo hardware is unclear", "alt", ""]
  ];
  const blocks = points.map(([name, reason, example, submitted]) => `
    <section class="card">
      <h3>${name}</h3>
      <p class="plain">${reason}</p>
      <div class="pair">
        <div><span>Example</span><button class="shot ${example}" data-go="msg-evidence" aria-label="${name} · Example"></button></div>
        ${completed || terminated ? `<div><span>Submitted</span><button class="shot ${submitted || "alt"}" data-go="msg-evidence" aria-label="${name} · Submitted"></button></div>` : ""}
      </div>
    </section>`).join("");
  return `
    <div class="req-head">
      <div>
        <span class="k">Order</span>
        <div class="req-order">${ORDER}${completed ? "<em>Completed</em>" : ""}</div>
        <div class="plain">Gucci Jackie 1961 small shoulder bag</div>
      </div>
      <span class="shot cover" role="img" aria-label="First appraisal photo"></span>
    </div>
    <div class="req-dates">
      <div><span>Requested</span><b>Dec 4, 2026, 10:24 AM</b></div>
      ${completed ? `<div><span>Completed</span><b>Dec 4, 2026, 11:05 AM</b></div>` : ""}
    </div>
    <p class="plain">Category: Handbags</p>
    <p class="plain">Brand: Gucci</p>
    ${blocks}
    ${completed || terminated ? "" : btn("Retake photos", "cap-supp-scan", { primary: true })}
  `;
}
function supplementWork() {
  const point = (name, reason, done) => `
    <section class="card">
      <h3>${done ? "" : `<i class="req">*</i>`}${name}</h3>
      <p class="plain">${reason}</p>
      <div class="pair">
        <div><span>Example</span><button class="shot" data-go="cap-camera" aria-label="${name} · Example"></button></div>
        <div><span>Original</span><button class="shot alt" data-go="msg-evidence" aria-label="Original photo 1 of ${name}"></button></div>
      </div>
    </section>`;
  return `
    <h2 class="plain">${ORDER}</h2>
    <p class="muted">Photograph every requested point. Each point keeps its reason, example and original photo.</p>
    ${point("Hardware", "Logo hardware is unclear", true)}
    ${point("Serial", "Show the full serial", false)}
    ${btn("Submit photos", "", { primary: true, disabled: true })}
    ${btn("Scan another package", "cap-supp-scan")}
  `;
}

function dialog({ kind, title, message = "", block = "", ok = "OK", okGo = "", cancel, cancelGo = "", danger, maskGo = "" }) {
  return `<div class="mask" ${maskGo ? `data-mask-go="${maskGo}"` : ""}><div class="dialog" role="dialog">
    ${title ? `<div class="dialog-title ${kind || ""}"><i></i><span>${title}</span></div>` : ""}
    ${message ? `<div class="dialog-msg">${message}</div>` : ""}
    ${block ? `<div class="dialog-block">${block}</div>` : ""}
    <div class="dialog-actions">
      ${cancel ? `<button class="text-btn" data-go="${cancelGo}">${cancel}</button>` : ""}
      <button class="text-btn ${danger ? "danger" : "accent"}" ${okGo ? `data-go="${okGo}"` : "data-dismiss"}>${ok}</button>
    </div>
  </div></div>`;
}
const kv = (k, v) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`;

function finder(caption) {
  return `<div class="scan"><p class="scan-caption">${caption}</p><div class="finder" aria-hidden="true"><div class="frame"><i class="beam"></i></div></div></div>`;
}
function viewfinder(hint, shutterGo, galleryGo) {
  return `<div class="viewfinder"><div class="guide"></div><div class="vf-hint">${hint}</div></div>
    <div class="cam-actions">
      <button class="tool">Torch</button>
      <button class="shutter" ${shutterGo ? `data-go="${shutterGo}"` : ""} aria-label="Photograph"></button>
      <button class="tool" ${galleryGo ? `data-go="${galleryGo}"` : ""}>Gallery</button>
    </div>`;
}
function qr() {
  let cells = "";
  const finderOn = (x, y) => x === 0 || y === 0 || x === 6 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4);
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 21; x++) {
      const corner = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      const on = corner ? finderOn(x % 7, y % 7) : (x * 3 + y * 5) % 4 === 0;
      if (on) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  return `<svg class="qr" viewBox="0 0 21 21" fill="#182b35">${cells}</svg>`;
}

function outcome(which) {
  return `<div class="segment">
    <button class="${which === "pass" ? "on" : ""}" data-go="recv-pass">Passed</button>
    <button class="${which === "fail" ? "on bad" : ""}" data-go="recv-fail">Failed</button>
  </div>`;
}
function photoTile(filled) {
  if (!filled) return `<button class="tile add" data-go="recv-photo@camera" aria-label="Add inspection photo">+</button>`;
  return `<div class="tile"><span class="ph"></span><button class="x" data-go="recv-pass" aria-label="Remove photo">×</button></div>`;
}
function inspectForm(mode) {
  const pass = mode === "pass" || mode === "photo" || mode === "need-photo" || mode === "need-category";
  const fail = mode === "fail" || mode === "need-reason";
  const which = pass ? "pass" : fail ? "fail" : "";
  return `
    ${parcel("Awaiting inspection")}
    ${product()}
    ${lab("Inspection outcome", true)}
    ${outcome(which)}
    ${mode === "need-choice" ? err("Select an inspection outcome.") : ""}
    ${pass ? `${lab("Category", true)}
      <select class="field" disabled>
        <option>${mode === "need-category" ? "Select category" : "Handbags"}</option>
      </select>
      ${mode === "need-category" ? err("Choose category") : ""}` : ""}
    ${fail ? `${lab("Failure reason", true)}
      <select class="field" disabled>
        <option>${mode === "need-reason" ? "Select a failure reason" : "Package damaged"}</option>
      </select>
      ${mode === "need-reason" ? err("Select the observed reason for failure.") : ""}
      ${lab("Details")}
      ${area(mode === "fail" ? "The outer carton is wet and a corner is split." : "", "Describe what you observed")}` : ""}
    ${lab("Inspection photo", true)}
    <div class="tiles">${photoTile(mode === "photo")}</div>
    ${mode === "need-photo" ? err("Add one inspection photo for this parcel.") : ""}
    ${mode === "legacy" ? `<p class="plain">This earlier draft contains media that cannot be submitted here. Keep one inspection photo.</p>` : ""}
    ${btn(pass ? "Submit inspection" : fail ? "Submit inspection issue" : "Submit inspection",
      mode === "pass" || mode === "photo" ? "recv-pass-ok" : mode === "fail" ? "recv-wait" : "",
      { primary: true, disabled: mode === "blank" || mode === "need-choice" })}
  `;
}

function recv(body, extra = {}) {
  return screen({ title: "Inspect & bind tag", back: extra.back || "", status: extra.status, kind: extra.kind, body, dialog: extra.dialog || "", dim: extra.dim });
}
function out(body, extra = {}) {
  return screen({ title: "Ship / return", back: extra.back || "out-home", status: extra.status, kind: extra.kind, body, dialog: extra.dialog || "", dim: extra.dim });
}

const categories = ["Handbags", "Luggage", "Footwear", "Apparel", "Watches", "Hats", "Gloves", "Hair Accessories", "Sunglasses / Frames & Glasses", "Belts", "Scarves & Shawls"];
const glyph = (d, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="${size >= 32 ? 1.8 : 1.6}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const icon = (markup) => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">${markup}</svg>`;
function home(unread) {
  const entries = [
    ["recv-scan", "Inspect & bind tag", "Inspect, then bind the tag", `<path fill="#3E98FF" d="M4 4.2h7.4L20 12.8l-7.2 7.2L4 11.6V4.2z"/><circle cx="8.2" cy="8.4" r="1.35" fill="#fff"/>`],
    ["tr-scan", "Print transfer label", "Print one outer label", `<path fill="#3E98FF" d="M7 3.5h10V8H7z"/><path fill="#3E98FF" d="M5 8h14a2 2 0 0 1 2 2v5h-3v-1.5H6V15H3v-5a2 2 0 0 1 2-2z"/><path fill="#69B4FF" d="M7 13.5h10V20H7z"/>`],
    ["cap-scan", "Point photography", "Appraisal points, then quality photos", `<path fill="#3E98FF" d="M8 6h2.1L11.6 4.4h4.8L18 6h2.2A1.8 1.8 0 0 1 22 7.8v9.4a1.8 1.8 0 0 1-1.8 1.8H3.8A1.8 1.8 0 0 1 2 17.2V7.8A1.8 1.8 0 0 1 3.8 6H8z"/><circle cx="12" cy="12.4" r="3.1" fill="#fff"/><circle cx="12" cy="12.4" r="1.5" fill="#3E98FF"/>`],
    ["out-home", "Ship / return", "Ship out or return", `<path fill="#3E98FF" d="M12 2.6 21 7v10l-9 4.4L3 17V7l9-4.4z"/><path fill="#fff" fill-opacity=".55" d="M12 12.2 3.6 7.8 12 3.6l8.4 4.2L12 12.2z"/>`]
  ];
  return screen({ bare: true, body: `
    <header class="home-top">
      <h1>Hello, WCY</h1>
      <div class="home-actions">
        <button class="home-chip" data-go="msg-list">Messages${unread ? `<i class="home-dot" aria-label="Unread"></i>` : ""}</button>
        <button class="home-chip" type="button">Settings</button>
      </div>
    </header>
    <button class="home-status" data-go="hist-search">${glyph("M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.3-4.3")}Order status</button>
    <div class="home-banner"><img src="assets/banner.jpg" alt="TuSee x TikTok"></div>
    <div class="home-grid">
      ${entries.map(([go, label, sub, mark]) => `<button class="home-card" data-go="${go}"><span class="home-copy"><span class="home-name">${label}</span><span class="home-sub">${sub}</span></span><span class="home-ico">${icon(mark)}</span></button>`).join("")}
    </div>
  ` });
}
const QUALITY_NOTE = "Don’t repeat exterior views or defects already in the appraisal photos. Add only the parts still missing.";
const APPEARANCE_MIN = 3;
const APPEARANCE_MAX = 7;
const DETAIL_MAX = 5;
const QUALITY_BAG = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#f4efe8"/><path d="M22 26h20l-1.6 20H23.6L22 26z" fill="#c4a27a"/><path d="M26 26c0-5 3.2-9 6-9s6 4 6 9" fill="none" stroke="#c4a27a" stroke-width="2.4"/><rect x="29" y="33" width="6" height="5" rx="1" fill="#ead8c0"/></svg>`;
function qualityPhotos(count) {
  return Array.from({ length: count }, () => `<div class="q-photo">${QUALITY_BAG}</div>`).join("");
}
function qualitySection(title, note, count, max, addGo) {
  const add = count >= max ? "" : addGo
    ? `<button class="q-photo add" data-go="${addGo}" aria-label="Add photo">+</button>`
    : `<button class="q-photo add" disabled aria-label="Add photo">+</button>`;
  return `<section class="q-card${addGo || count >= max ? "" : " is-locked"}"><h3>${title}</h3><div class="q-grid">${qualityPhotos(count)}${add}</div><p class="q-note">${note}</p></section>`;
}
function qualityBands(appearance, detail, locked) {
  const appearanceGo = locked ? "" : `q-camera@A${appearance}d${detail}`;
  const detailLocked = locked || appearance < APPEARANCE_MIN;
  const detailGo = detailLocked ? "" : `q-camera@D${detail}a${appearance}`;
  return `<div class="quality-block">
    <h2 class="section-label">Quality check</h2>
    <p class="q-hint">${QUALITY_NOTE}</p>
    ${locked ? `<p class="q-hint">Finish the required appraisal points first.</p>` : ""}
    ${qualitySection(`Appearance<em>${appearance}/${APPEARANCE_MAX} · at least ${APPEARANCE_MIN}</em>`, "At least 3, at most 7. The first photo is the cover.", appearance, APPEARANCE_MAX, appearanceGo)}
    ${qualitySection(`Details<em>up to ${DETAIL_MAX}</em>`, `${detailLocked && !locked ? "Available after 3 appearance photos. " : ""}Optional. Leave empty if nothing else is needed.`, detail, DETAIL_MAX, detailGo)}
  </div>`;
}
function parseQuality(mode) {
  const key = mode || "a0d0";
  if (key === "details") return { focus: "d", a: 0, d: 7 };
  const focused = key.match(/^([AD])(\d+)[da](\d+)$/);
  if (focused) {
    const focus = focused[1] === "D" ? "d" : "a";
    const first = Number(focused[2]);
    const second = Number(focused[3]);
    return focus === "a" ? { focus, a: first, d: second } : { focus, a: second, d: first };
  }
  const both = key.match(/^a(\d+)d(\d+)$/);
  if (both) return { focus: "a", a: Number(both[1]), d: Number(both[2]) };
  const appearance = key.match(/^a(\d+)$/);
  if (appearance) return { focus: "a", a: Number(appearance[1]), d: 0 };
  const detail = key.match(/^d(\d+)$/);
  if (detail) return { focus: "d", a: 0, d: Number(detail[1]) };
  return { focus: "a", a: 0, d: 0 };
}
function qualitySlots(done, min, max, prefix, spinning) {
  const slots = [];
  let marked = false;
  for (let i = 1; i <= max; i++) {
    let state = i <= done ? "done" : "wait";
    if (spinning && state === "wait" && !marked) { state = "spin"; marked = true; }
    slots.push({ id: `${prefix}${i}`, name: `${prefix === "a" ? "Appearance" : "Detail"} ${i}`, required: i <= min, state, icon: "photo", go: "" });
  }
  return slots;
}
function qualityCamera(mode, extra = {}) {
  const { focus, a, d } = parseQuality(mode);
  const detail = focus === "d";
  const done = Math.min(detail ? d : a, detail ? DETAIL_MAX : APPEARANCE_MAX);
  const min = detail ? 0 : APPEARANCE_MIN;
  const max = detail ? DETAIL_MAX : APPEARANCE_MAX;
  const items = qualitySlots(done, min, max, detail ? "d" : "a", extra.spinning);
  const active = items.find((item) => item.state !== "done") || items[items.length - 1];
  const left = max - done;
  const next = Math.min(max, done + 1);
  const added = Math.min(max, done + Math.min(4, left));
  const token = detail ? `D${next}a${a}` : `A${next}d${d}`;
  const stay = detail ? `D${done}a${a}` : `A${done}d${d}`;
  const shutterGo = done < max ? `q-camera@${token}` : null;
  const galleryGo = left >= 4 ? `q-camera@${detail ? `D${added}a${a}` : `A${added}d${d}`}` : `q-too-many@${stay}`;
  const ready = detail ? true : done >= min;
  const progress = detail ? `${done}/${max}` : (done < min ? `${done}/${min}` : `${done}/${max}`);
  const submitLabel = detail && a >= APPEARANCE_MIN ? "Done" : "Next";
  const submitGo = !detail
    ? `q-camera@D${d}a${a}`
    : (a >= APPEARANCE_MIN ? `q-empty@a${a}d${d}` : `q-camera@A${a}d${d}`);
  return screen({
    title: detail ? "Details" : "Appearance",
    back: `q-empty@a${a}d${d}`,
    flush: true,
    status: extra.status,
    kind: extra.kind,
    result: extra.result,
    body: pointCamera(items, active.id, {
      example: false,
      skip: false,
      caption: detail
        ? (a < APPEARANCE_MIN
          ? "Add at least 3 appearance photos before submitting. Detail photos are optional."
          : "Optional, up to 5. Add a missing part, or return and submit if nothing else is needed.")
        : "Add an area the appraisal photos don’t cover. At least 3, at most 7. The first photo is the cover.",
      shutterGo,
      galleryGo,
      ready,
      progress,
      submitLabel,
      submitGo
    })
  });
}
function pointSet() {
  return [
    ["front", "Front", true], ["hardware", "Hardware", true], ["serial", "Serial", true],
    ["logo", "Logo", true], ["interior", "Interior", false], ["stitch", "Stitching", true],
    ["stamp", "Stamp", true], ["base", "Base", false], ["bag", "Dust bag", false]
  ].map(([id, name, required]) => ({ id, name, required }));
}
function bagPoints(over = {}) {
  return pointSet().map((point) => ({ ...point, state: over[point.id] || "wait" }));
}
function guideArt(id) {
  const pen = `fill="none" stroke="#bfbfbf" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"`;
  const shapes = {
    front: `<circle cx="32" cy="30" r="16" ${pen}/><text x="32" y="33" text-anchor="middle" font-size="8" fill="#8c8c8c">LOGO</text>`,
    hardware: `<path d="M20 40V24h24v16" ${pen}/><path d="M24 24v-6h16v6" ${pen}/>`,
    serial: `<path d="M18 22h28M18 32h28M18 42h20" ${pen}/>`,
    photo: `<rect x="16" y="20" width="32" height="24" rx="3" ${pen}/><circle cx="32" cy="32" r="6" ${pen}/>`,
    logo: `<circle cx="32" cy="32" r="14" ${pen}/><path d="M26 32h12" ${pen}/>`,
    interior: `<path d="M18 24h28v20H18z" ${pen}/><path d="M18 30h28" ${pen}/>`,
    stitch: `<path d="M20 40c6-14 18-14 24 0" ${pen}/><path d="M24 28h16" ${pen}/>`,
    stamp: `<rect x="20" y="20" width="24" height="24" rx="4" ${pen}/>`,
    base: `<ellipse cx="32" cy="34" rx="16" ry="10" ${pen}/>`,
    bag: `<path d="M22 28h20l-2 18H24z" ${pen}/><path d="M26 28c0-6 12-6 12 0" ${pen}/>`
  };
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${shapes[id] || shapes.front}</svg>`;
}
function pointReady(items) {
  return items.every((point) => !point.required || point.state === "done" || point.state === "skip");
}
function pointBoard(items, opt = {}) {
  const appearance = opt.appearance || 0;
  const detail = opt.detail || 0;
  const showQuality = opt.quality !== false;
  const locked = showQuality && !pointReady(items);
  const ready = pointReady(items) && (!showQuality || (appearance >= APPEARANCE_MIN && appearance <= APPEARANCE_MAX && detail <= DETAIL_MAX));
  const cells = items.map((point) => {
    const go = point.go || (point.state === "done" ? "cap-detail" : point.state === "skip" ? "cap-skip" : "cap-camera");
    const face = point.state === "done"
      ? `<span class="ph"></span><i class="ok-check" aria-hidden="true"></i>`
      : point.state === "spin" ? `<div class="spin"></div>`
      : point.state === "skip" ? `<b>Skipped</b>`
      : guideArt(point.id);
    return `<button class="guide" data-go="${go}">
      <span class="box">${face}</span>
      <span class="cap">${point.required ? `<i class="req">*</i>` : ""}${point.name}</span>
    </button>`;
  }).join("");
  return `<div class="point-page">
    <div class="brand-card">
      <span class="brand-thumb ph"></span>
      <span class="brand-copy"><i>Handbags</i><strong>Gucci</strong><em>Jackie 1961 small shoulder bag</em></span>
    </div>
    <p class="point-lead">${opt.lead || "Photograph the appraisal points first, then the quality photos."}</p>
    <h2 class="section-label">Appraisal</h2>
    <div class="guides">${cells}</div>
    ${showQuality ? qualityBands(appearance, detail, locked) : ""}
    <div class="point-foot">
      ${opt.change === false ? "" : `<button class="brand-change" data-go="cap-group">Change brand</button>`}
      ${btn("Submit photos", ready ? (opt.submitGo || "cap-ack") : "", { primary: true, disabled: !ready })}
    </div>
  </div>`;
}
function pointCamera(items, active, opt = {}) {
  const point = items.find((item) => item.id === active) || items[0];
  const ready = opt.ready != null ? opt.ready : pointReady(items);
  const done = items.filter((item) => item.state === "done" || item.state === "skip").length;
  const progress = opt.progress || `${done}/${items.length}`;
  const art = (item) => guideArt(item.icon || item.id);
  const strip = items.map((item) => {
    const current = item.id === active;
    const rejected = current && opt.rejected;
    const showPhoto = item.state === "done" || (current && opt.shot);
    const mark = rejected
      ? `<i class="bad-check" aria-hidden="true"></i>`
      : showPhoto ? `<i class="ok-check" aria-hidden="true"></i>` : "";
    const face = item.state === "spin" ? `<div class="spin"></div>`
      : showPhoto ? `<span class="ph"></span>${mark}`
      : art(item);
    const dest = Object.prototype.hasOwnProperty.call(item, "go")
      ? item.go
      : current ? "" : item.state === "done" ? "cap-detail" : "cap-camera";
    const cellState = current ? "current" : item.state === "spin" ? "" : item.state;
    return `<button class="strip-cell ${cellState}" ${dest ? `data-go="${dest}"` : ""} aria-label="${item.name}">${face}</button>`;
  }).join("");
  const submitGo = opt.submitGo || "cap-ack";
  const submitLabel = opt.submitLabel || "Submit";
  const submit = ready
    ? `<button class="strip-go on" data-go="${submitGo}"><b>${progress}</b><span>${submitLabel}</span></button>`
    : `<button class="strip-go" disabled><b>${progress}</b><span>${submitLabel}</span></button>`;
  const caption = opt.caption || `Photograph the ${point.name.toLowerCase()}. Keep it clear and complete.`;
  const example = opt.example === false ? "" : `<span class="shot-example">${art(point)}</span>`;
  const stage = opt.shot
    ? `<div class="shot-stage filled"><span class="ph"></span></div>`
    : `<div class="shot-stage">
        <p class="focus-tip">Can’t focus? Tap the subject.</p>
        ${example}
        <span class="shot-guide">${art(point)}</span>
        <p class="shot-caption">${caption}</p>
      </div>`;
  const skip = opt.skip === false ? "" : `<button class="point-skip" data-go="cap-skip">Skip</button>`;
  const shutterDest = opt.shutterGo === null ? "" : (opt.shutterGo || "cap-checking");
  const galleryDest = opt.galleryGo === null ? "" : (opt.galleryGo || shutterDest || "cap-checking");
  const reviewGo = opt.reviewGo || (ready ? "cap-ready" : "cap-points");
  const tools = opt.shot
    ? `<div class="shot-review"><button data-go="cap-camera">Retake</button><button class="next" data-go="${reviewGo}">Next</button></div>`
    : `<div class="shot-tools${opt.skip === false ? " noskip" : ""}">
        <button class="flash" data-flash aria-label="Flash"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></button>
        ${shutterDest ? `<button class="shutter word" data-go="${shutterDest}">${point.required ? "Required" : "Photo"}</button>` : `<button class="shutter word" disabled>${point.required ? "Required" : "Photo"}</button>`}
        ${galleryDest ? `<button class="gallery" data-go="${galleryDest}" aria-label="Gallery">` : `<button class="gallery" disabled aria-label="Gallery">`}<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="4" y="6" width="16" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="11" r="1.3" fill="currentColor"/><path d="m4 16 4.2-3.2L12 16l2.2-1.8L20 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></button>
        ${skip}
      </div>`;
  return `<div class="shot-cam">${stage}<div class="shot-strip"><div class="strip-scroll"><span class="strip-pad"></span>${strip}<span class="strip-pad"></span></div>${submit}</div>${tools}</div>`;
}

const CASES = [
  { id: "recv-scan", group: "收货查验", name: "扫描面单", when: "进入查验。相机对准条码，扫到后先确认运单号。", src: "ReceivingActivity.showScanner",
    render: () => recv(`
      ${lab("First-leg tracking number", true)}
      ${finder("Align the barcode or QR code with the frame")}
      ${lab("Carrier")}
      ${field("", "Enter carrier name")}
      ${btn("Enter manually", "recv-manual")}
      ${btn("No number / damaged label", "recv-nocode")}
    `, { back: "msg-badge" }) },
  { id: "recv-confirm-code", group: "收货查验", name: "确认扫到的运单", when: "解码成功后弹出运单号，确认才去查询。", src: "ReceivingActivity.showScanner",
    render: () => recv(`
      ${lab("First-leg tracking number", true)}
      ${finder("Align the barcode or QR code with the frame")}
      ${lab("Carrier")}
      ${field("UPS", "Enter carrier name")}
    `, { dialog: dialog({ kind: "info", title: "First-leg tracking number", message: TRACK, ok: "Confirm", okGo: "recv-loading", cancel: "Cancel", cancelGo: "recv-scan" }) }) },
  { id: "recv-manual", group: "收货查验", name: "手动输入运单", when: "员工改用键盘录入运单号和承运商。", src: "ReceivingActivity.showScanner",
    render: () => recv(`
      ${lab("First-leg tracking number", true)}
      ${field(TRACK, "Enter first-leg tracking number")}
      ${lab("Carrier")}
      ${field("UPS", "Enter carrier name")}
      ${btn("Look up shipment", "recv-loading", { primary: true })}
      ${btn("Use scanner", "recv-scan")}
      ${btn("No number / damaged label", "recv-nocode")}
    `) },
  { id: "recv-denied", group: "收货查验", name: "相机权限被拒绝", when: "系统拒绝相机后，自动落到手动输入，并提示没有权限。", src: "ReceivingActivity.showScanner",
    render: () => recv(`
      ${lab("First-leg tracking number", true)}
      ${field("", "Enter first-leg tracking number")}
      ${lab("Carrier")}
      ${field("", "Enter carrier name")}
      ${btn("Look up shipment", "", { primary: true, disabled: true })}
      ${btn("Use scanner", "recv-scan")}
    `, { status: "Camera permission is required to scan. You can enter the number manually.", kind: "error" }) },
  { id: "recv-bad-code", group: "收货查验", name: "运单号不合格", when: "手动查询时，单号不符合首程运单规则。", src: "ReceivingActivity.showScanner",
    render: () => recv(`
      ${lab("First-leg tracking number", true)}
      ${field("12", "Enter first-leg tracking number")}
      ${err("Enter the first-leg shipping label number.")}
      ${lab("Carrier")}
      ${field("", "Enter carrier name")}
      ${btn("Look up shipment", "", { primary: true })}
      ${btn("Use scanner", "recv-scan")}
    `) },
  { id: "recv-loading", group: "收货查验", name: "正在查询运单", when: "已提交查询，页面操作被锁住，直到有结果。", src: "ReceivingActivity.lookup",
    render: () => recv(`${parcel("Please wait…")}`, { status: "Please wait…", kind: "waiting", dim: true }) },
  { id: "recv-nocode", group: "收货查验", name: "无单号，转人工", when: "面单缺失或损坏，读不出单号。", src: "ReceivingActivity.hold",
    render: () => recv("", { dialog: dialog({ kind: "info", title: "Hold for manual handling", message: "The parcel has no readable shipping label.<br><br>Keep the parcel in the warehouse and contact the team through the group chat.", ok: "OK", okGo: "recv-scan" }) }) },
  { id: "recv-nomatch", group: "收货查验", name: "查无订单", when: "单号能读，但没有匹配订单。", src: "ReceivingActivity.lookup",
    render: () => recv("", { dialog: dialog({ kind: "info", title: "Hold for manual handling", message: "No matching order was found.<br><br>Keep the parcel in the warehouse and contact the team through the group chat.", ok: "OK", okGo: "recv-scan" }) }) },
  { id: "recv-ambiguous", group: "收货查验", name: "匹配到多张订单", when: "同一个运单对应不止一张订单。", src: "ReceivingActivity.lookup",
    render: () => recv("", { dialog: dialog({ kind: "info", title: "Hold for manual handling", message: "More than one order matches this shipment.<br><br>Keep the parcel in the warehouse and contact the team through the group chat.", ok: "OK", okGo: "recv-scan" }) }) },
  { id: "recv-retry", group: "收货查验", name: "查询没有完成", when: "网络或协议失败。可以重试，也可以换下一件。", src: "ReceivingActivity.retryLookup",
    render: () => recv(`
      ${parcel("Unconfirmed")}
      ${btn("Retry lookup", "recv-loading", { primary: true })}
      ${btn("Scan another parcel", "recv-scan")}
    `, { status: "The connection failed before a match could be confirmed.", kind: "error" }) },
  { id: "recv-network", group: "收货查验", name: "网络错误", when: "请求在发出后因网络失败。", src: "BusinessActivity.work",
    render: () => recv(`${btn("Retry lookup", "recv-loading", { primary: true })}${btn("Scan another parcel", "recv-scan")}`, { status: "Connection failed. Retry using the original request", kind: "error" }) },
  { id: "recv-form", group: "收货查验", name: "待初检，还没选结果", when: "唯一订单，状态是待查验。结果、品类、照片都还空着。", src: "ReceivingActivity.renderForm",
    render: () => recv(inspectForm("blank")) },
  { id: "recv-pass", group: "收货查验", name: "初检通过，选择品类", when: "选了通过。必须选品类，并附一张查验照片。", src: "ReceivingActivity.renderCategories",
    render: () => recv(inspectForm("pass")) },
  { id: "recv-fail", group: "收货查验", name: "初检不通过，选择原因", when: "选了不通过。原因是外包装破损、与描述不符或多件。", src: "ReceivingActivity.renderFailure",
    render: () => recv(inspectForm("fail")) },
  { id: "recv-need-choice", group: "收货查验", name: "未选查验结果", when: "直接提交时，结果仍为空。", src: "ReceivingActivity.submitInspection",
    render: () => recv(inspectForm("need-choice")) },
  { id: "recv-need-category", group: "收货查验", name: "通过但没选品类", when: "通过必须落在允许的品类里。", src: "ReceivingActivity.submitInspection",
    render: () => recv(inspectForm("need-category")) },
  { id: "recv-need-reason", group: "收货查验", name: "不通过但没选原因", when: "不通过必须选到观察到的原因。", src: "ReceivingActivity.submitInspection",
    render: () => recv(inspectForm("need-reason")) },
  { id: "recv-need-photo", group: "收货查验", name: "还没拍查验照片", when: "提交时照片不是恰好一张。", src: "ReceivingActivity.submitInspection",
    render: () => recv(inspectForm("need-photo")) },
  { id: "recv-photo", group: "收货查验", name: "已附上查验照片", when: "点加号直接打开相机。相机页可以拍照，也可以从相册选一张，完成后回到这张已附照片的表单。", src: "ReceivingActivity.photoTile",
    render: (mode) => mode === "camera"
      ? screen({ title: "Inspection photo", back: "recv-pass", flush: true, body: viewfinder("Parcel appearance", "recv-photo", "recv-photo") + `<div class="body">${btn("Back", "recv-pass")}</div>` })
      : recv(inspectForm("photo")) },
  { id: "recv-legacy", group: "收货查验", name: "草稿里有不能提交的文件", when: "旧草稿夹带了非图片，或照片曾被服务拒绝。", src: "ReceivingActivity.photoTile",
    render: () => recv(inspectForm("legacy") + notice("error", "Upload rejected. Remove the file and add a replacement.")) },
  { id: "recv-submitting", group: "收货查验", name: "正在提交查验", when: "照片和结果正在上传，页面锁定。", src: "ReceivingActivity.submitInspection",
    render: () => recv(inspectForm("photo"), { status: "Please wait…", kind: "waiting", dim: true }) },
  { id: "recv-pass-ok", group: "收货查验", name: "查验通过，去绑吊牌", when: "通过且匹配到标准商品。确认后进入绑吊牌。", src: "ReceivingActivity.submitInspection",
    render: () => recv(inspectForm("photo"), { dialog: dialog({ kind: "success", title: "Inspection passed", message: ORDER, ok: "OK", okGo: "recv-bind" }) }) },
  { id: "recv-wait", group: "收货查验", name: "不通过，等待平台指令", when: "非破损类不通过，或品类对不上。包裹先留仓。", src: "ReceivingActivity.savedIssue",
    render: () => recv("", { dialog: dialog({ kind: "success", title: "Inspection issue recorded", message: "Awaiting platform instruction", block: `Record the result for order ${ORDER}.`, ok: "OK", okGo: "recv-scan" }) }) },
  { id: "recv-refused", group: "收货查验", name: "现场拒收完成", when: "不通过原因是外包装破损，按拒收结束。", src: "ReceivingActivity.submitInspection",
    render: () => recv("", { dialog: dialog({ kind: "success", title: "Inspection issue recorded", message: "Package refused", ok: "OK", okGo: "recv-scan" }) }) },
  { id: "recv-unmapped", group: "收货查验", name: "商品不在受理范围", when: "通过了，但没有匹配到可作业的标准商品。", src: "ReceivingActivity.submitInspection",
    render: () => recv("", { dialog: dialog({ kind: "success", title: "Inspection issue recorded", message: "Product out of scope", block: ORDER, ok: "OK", okGo: "recv-scan" }) }) },
  { id: "recv-unconfirmed", group: "收货查验", name: "查验提交未确认", when: "服务没有给出明确回执。不要当成功，先核对订单。", src: "ReceivingActivity.submitInspection",
    render: () => recv(`
      ${btn("Retry lookup", "recv-loading", { primary: true })}
      ${btn("Scan another parcel", "recv-scan")}
    `, { status: "The inspection was not confirmed. Check the order before submitting again.", kind: "unconfirmed" }) },
  { id: "recv-storage", group: "收货查验", name: "照片保存失败", when: "服务暂时存不下这张查验照片。", src: "ReceivingActivity.submitInspection",
    render: () => recv(inspectForm("photo"), { status: "Unable to save or read the local task. Reopen this page before continuing.", kind: "error" }) },
  { id: "recv-bind", group: "收货查验", name: "扫描吊牌并绑定", when: "订单还没有吊牌，或刚查验通过。扫实物吊牌上的码。", src: "InspectBindTag.show",
    render: () => recv(`
      ${parcel("Awaiting tag binding")}
      ${notice("success", "Inspection passed")}
      ${lab("Scan the physical tag", true)}
      ${finder("Scan the QR code on the physical hangtag.")}
    `) },
  { id: "recv-tag-bad", group: "收货查验", name: "吊牌不可用", when: "这枚吊牌已经用过，或不是可绑定的码。", src: "InspectBindTag.verifyTag",
    render: () => recv(`
      ${parcel("Awaiting tag binding")}
      ${notice("success", "Inspection passed")}
      ${finder("Scan the QR code on the physical hangtag.")}
    `, { dialog: dialog({ kind: "error", title: "Tag check failed", message: "This tag number is invalid or unavailable. Check the number or use another tag.", ok: "Return to tag binding", okGo: "recv-bind", danger: true }) }) },
  { id: "recv-bind-confirm", group: "收货查验", name: "确认绑定这枚吊牌", when: "吊牌可用。核对运单和吊牌序号后再绑定。", src: "InspectBindTag.confirm",
    render: () => recv(`${parcel("Awaiting tag binding")}`, { dialog: dialog({
      kind: "info", title: "Confirm binding", message: "",
      block: fact("First-leg shipment", TRACK) + fact("Tag number", TAG),
      ok: "Confirm binding", okGo: "recv-bound", cancel: "Cancel", cancelGo: "recv-bind"
    }) }) },
  { id: "recv-bound", group: "收货查验", name: "吊牌已绑定", when: "绑定成功，本单查验结束。", src: "InspectBindTag.submit",
    render: () => recv("", { dialog: dialog({ kind: "success", title: "Tag bound", message: TAG, ok: "OK", okGo: "recv-scan" }) }) },
  { id: "recv-bind-unknown", group: "收货查验", name: "绑定结果未确认", when: "绑定请求没有明确回执。可以重试确认，或刷新订单。", src: "InspectBindTag.submit",
    render: () => recv(`
      ${btn("Bind this tag?", "recv-bind-confirm", { primary: true })}
      ${btn("Refresh order", "recv-loading")}
    `, { status: `Binding for tag ${TAG} was not confirmed.`, kind: "unconfirmed" }) },
  { id: "recv-readonly", group: "收货查验", name: "只读：等待拍照", when: "这单已经过了初检，当前不能再改查验表。", src: "ReceivingActivity.renderOrder",
    render: () => recv(`
      ${parcel("Awaiting photos")}
      <p class="plain">Tag number · ${TAG}</p>
      ${btn("Refresh order", "recv-loading")}
      ${btn("Scan another parcel", "recv-scan")}
    `) },
  { id: "recv-intervention", group: "收货查验", name: "需要人工介入", when: "订单被标成需要人工处理，只展示状态。", src: "ReceivingActivity.renderOrder",
    render: () => recv(`
      ${parcel("Warehouse review required")}
      ${notice("unconfirmed", "Description mismatch")}
      <p class="plain">The unpacked quantity does not match the order.</p>
      ${btn("Refresh order", "recv-loading")}
      ${btn("Scan another parcel", "recv-scan")}
    `) },

  { id: "out-home", group: "出库", name: "出库入口", when: "先扫实物吊牌。没有吊牌的退回单走另一条入口。", src: "OutboundActivity.entry",
    render: () => out(`
      ${btn("Scan the physical tag", "out-scan", { primary: true })}
      ${btn("Return without a tag", "out-manual", { warn: true })}
    `, { back: "msg-badge" }) },
  { id: "out-scan", group: "出库", name: "扫描出库吊牌", when: "读取吊牌上的码，用它查这张出库单。", src: "OutboundActivity.scan",
    render: () => out(`<h2 class="plain">Scan the physical tag</h2>${finder("Scan the QR code on the physical hangtag.")}`, { back: "out-home" }) },
  { id: "out-manual", group: "出库", name: "无吊牌退回，输入单号", when: "只用于没有吊牌、且指令是退回卖家的订单。", src: "OutboundActivity.manualEntry",
    render: () => out(`
      ${banner()}
      <p class="plain">Enter the business order number for a return that has no tag.</p>
      ${field("", "Business order number")}
      ${btn("Look up return", "out-create", { primary: true })}
    `, { back: "out-home" }) },
  { id: "out-required", group: "出库", name: "单号没填", when: "无吊牌查询时订单号为空。", src: "OutboundActivity.manualEntry",
    render: () => out(`${banner()}${field("", "Business order number")}${err("Complete all required fields")}${btn("Look up return", "", { primary: true })}`) },
  { id: "out-missing", group: "出库", name: "没有找到订单", when: "吊牌或单号没有唯一匹配。", src: "OutboundActivity.lookup",
    render: () => out(`${btn("Scan another parcel", "out-scan")}`, { status: "No matching record was found", kind: "error", back: "out-scan" }) },
  { id: "out-ambiguous", group: "出库", name: "出库匹配到多张订单", when: "手工单号对应多张订单，需要更精确的单号。", src: "OutboundActivity.lookup",
    render: () => out(`
      ${banner()}
      ${field("10482", "Business order number")}
      ${btn("Look up return", "", { primary: true })}
      ${btn("Edit order number", "out-manual")}
      ${btn("Next return", "out-manual")}
    `, { status: "More than one order matches. Use the business order number or refine the carrier.", kind: "error" }) },
  { id: "out-has-tag", group: "出库", name: "这单已经有吊牌", when: "无吊牌入口查到的订单其实绑过吊牌，必须改去扫吊牌。", src: "OutboundActivity.lookup",
    render: () => out(`
      ${banner()}
      ${field(ORDER, "Business order number")}
      ${btn("Scan the physical tag", "out-scan")}
    `, { status: "This order already has an active tag.", kind: "error" }) },
  { id: "out-terminated", group: "出库", name: "平台已终止", when: "订单被平台终止，不能再出库。", src: "OutboundActivity.terminated",
    render: () => out("", { dialog: dialog({ kind: "error", title: "Terminated by platform", message: "Terminated by platform", ok: "OK", okGo: "out-home", danger: true }) }) },
  { id: "out-create", group: "出库", name: "可以创建面单", when: "待发运，面单还没开始，地址齐全。", src: "OutboundActivity.render",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Ship to buyer</p>
      ${btn("Create label", "out-dialog", { primary: true })}
      ${buyer()}${seller()}
      ${btn("Scan another parcel", "out-scan")}
    `) },
  { id: "out-return-create", group: "出库", name: "无吊牌退回可建单", when: "退回卖家，且依据已核对：初检不通过、指令未完成。", src: "OutboundActivity.resumeWork",
    render: () => out(`
      ${banner()}
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Brand · Gucci</p>
      <p class="plain">Return to seller</p>
      ${btn("Create label", "out-dialog", { primary: true })}
      ${seller()}
      ${btn("Next return", "out-manual")}
    `) },
  { id: "out-dialog", group: "出库", name: "填写面单并选打印机", when: "创建面单前要填重量、包装、服务和打印机。", src: "OutboundPrintDialog.show",
    render: () => out(`<h2 class="plain">${ORDER}</h2>`, { dialog: dialog({
      kind: "info", title: "Create label",
      block: `${kv("Business order number", ORDER)}${kv("Transport direction", "Ship to buyer")}
        ${lab("Package weight")}${field("2.4", "Enter a weight greater than zero")}
        ${lab("Weight unit")}${field("LB", "")}
        ${lab("Packaging type")}${field("Customer supplied package", "")}
        ${lab("UPS service level")}${field("UPS Ground", "")}
        ${lab("Print to")}${field("Pack table 1", "")}
        ${buyer()}`,
      ok: "Confirm", okGo: "out-creating", cancel: "Cancel", cancelGo: "out-create"
    }) }) },
  { id: "out-weight", group: "出库", name: "重量没填对", when: "确认时重量不是大于 0 的数字。", src: "OutboundPrintDialog.show",
    render: () => out("", { dialog: dialog({
      kind: "info", title: "Create label",
      block: `${lab("Package weight")}${field("", "Enter a weight greater than zero")}${err("Enter a weight greater than zero")}`,
      ok: "Confirm", cancel: "Cancel", cancelGo: "out-create"
    }) }) },
  { id: "out-no-printer", group: "出库", name: "没有可用打印机", when: "面单打印机列表是空的，不能创建。", src: "OutboundActivity.prepareLabel",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Ship to buyer</p>
      ${btn("Create label", "", { primary: true, disabled: true })}
      ${buyer()}
    `, { status: "No configured printer is available. Check the warehouse device configuration before continuing.", kind: "error" }) },
  { id: "out-creating", group: "出库", name: "面单创建中", when: "面单状态是创建中，页面会继续轮询。", src: "OutboundActivity.render",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      ${notice("waiting", "Waiting for UPS label binding")}
      ${btn("Scan another parcel", "out-scan")}
    `, { status: "Please wait…", kind: "waiting" }) },
  { id: "out-label-fail", group: "出库", name: "面单创建失败", when: "承运商拒绝或创建失败，保留失败说明。", src: "OutboundActivity.render",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      ${notice("error", "UPS could not create the label")}
      <p class="plain">The recipient address is missing a postal code.</p>
      ${btn("Check print status", "out-creating")}
      ${btn("Scan another parcel", "out-scan")}
    `) },
  { id: "out-label-unknown", group: "出库", name: "面单结果未知", when: "已经提交创建，但原面单状态仍是未开始。不要再创建一张。", src: "OutboundActivity.render",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      ${notice("unconfirmed", "The label request needs verification. Check the original request with the warehouse team.")}
      ${btn("Check print status", "out-creating")}
      ${buyer()}${seller()}
      ${btn("Scan another parcel", "out-scan")}
    `) },
  { id: "out-print-pending", group: "出库", name: "面单已出，等待打印", when: "运单号已经有了，打印还在排队。", src: "OutboundActivity.render",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Ship to buyer</p>
      ${notice("info", "Awaiting label application")}
      <p class="plain">UPS · ${SECOND}</p>
      ${notice("waiting", "Waiting for print confirmation")}
      ${buyer()}
      ${btn("Scan another parcel", "out-scan")}
    `) },
  { id: "out-spooled", group: "出库", name: "已送印", when: "打印任务已送到打印机。弹窗要求员工取走面单。", src: "OutboundPrintResultDialog",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      ${notice("info", "Awaiting label application")}<p class="plain">UPS · ${SECOND}</p>
      ${notice("success", "Label sent to the print queue")}
    `, { dialog: dialog({
      kind: "success", title: "Label sent to the print queue",
      message: "Collect the printed label.",
      block: kv("Business order number", ORDER) + kv("Order status", "Awaiting label application") + kv("Carrier", "UPS") + kv("First-leg tracking number", SECOND),
      ok: "OK"
    }) }) },
  { id: "out-print-fail", group: "出库", name: "打印失败", when: "面单已生成，但打印机失败。页上和弹窗都会说明原因。", src: "OutboundPrintResultDialog",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      ${notice("info", "Awaiting label application")}<p class="plain">UPS · ${SECOND}</p>
      ${notice("error", "Label printing failed")}
      <p class="plain">Printer is out of paper.</p>
    `, { dialog: dialog({
      kind: "error", title: "Label printing failed",
      message: "Printer is out of paper.<br>Check the printer and reprint the original label.",
      block: kv("Business order number", ORDER) + kv("Order status", "Awaiting label application") + kv("Carrier", "UPS") + kv("First-leg tracking number", SECOND),
      ok: "OK", danger: true
    }) }) },
  { id: "out-print-unknown", group: "出库", name: "打印状态未知", when: "打印结果不是成功、失败或排队，需要再查一次。", src: "OutboundActivity.render",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      ${notice("info", "Awaiting label application")}<p class="plain">UPS · ${SECOND}</p>
      ${notice("unconfirmed", "Print receipt unavailable. Check the original label with the warehouse team.")}
      <p class="plain">The printer did not return a completion signal.</p>
      ${btn("Check print status", "out-print-pending")}
      ${btn("Scan another parcel", "out-scan")}
    `) },
  { id: "out-photo", group: "出库", name: "拍贴标照片并完成出库", when: "面单已绑定。拍一张贴好面单的照片后才能完成。", src: "OutboundActivity.renderFinalForm",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Ship to buyer</p>
      ${notice("info", "Awaiting label application")}<p class="plain">UPS · ${SECOND}</p>
      ${notice("success", "Label sent to the print queue")}
      ${lab("Outbound photo", true)}
      <div class="tiles"><button class="tile add" data-go="out-photo-ready">+</button></div>
      ${btn("Complete shipment", "", { primary: true, disabled: true })}
      ${buyer()}${seller()}
      ${btn("Scan another parcel", "out-scan")}
    `) },
  { id: "out-photo-ready", group: "出库", name: "贴标照片已拍好", when: "本地已有一张贴标照片，可以提交完成出库。", src: "OutboundActivity.renderFinalForm",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      ${notice("success", "Label sent to the print queue")}
      ${lab("Outbound photo", true)}
      <div class="tiles"><div class="tile"><span class="ph"></span><button class="x" data-go="out-photo">×</button></div></div>
      ${btn("Complete shipment", "out-shipped", { primary: true })}
      ${buyer()}
      ${btn("Scan another parcel", "out-scan")}
    `) },
  { id: "out-need-photo", group: "出库", name: "完成出库时没有照片", when: "没拍贴标照片就点了完成。", src: "OutboundActivity.submitFinal",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      <div class="tiles"><button class="tile add">+</button></div>
      ${btn("Complete shipment", "", { primary: true })}
    `, { status: "Add one photo to create the label.", kind: "error" }) },
  { id: "out-shipped", group: "出库", name: "已发给买家", when: "出库完成。退回卖家时文案会变成已退回卖家。", src: "OutboundActivity.submitFinal",
    render: () => out("", { dialog: dialog({ kind: "success", title: "Shipped to buyer", message: "Shipped to buyer", ok: "OK", okGo: "out-home" }) }) },
  { id: "out-returned", group: "出库", name: "已退回卖家", when: "无吊牌或退回指令完成出库后的回执。", src: "OutboundActivity.terminalLabel",
    render: () => out(banner(), { dialog: dialog({ kind: "success", title: "Returned to seller", message: "Returned to seller", ok: "OK", okGo: "out-home" }) }) },
  { id: "out-done-page", group: "出库", name: "已经出库，只读", when: "再次扫到已发给买家或已退回的订单。", src: "OutboundActivity.render",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Ship to buyer</p>
      <p class="plain">Shipped to buyer</p>
      <p class="plain">${SECOND}</p>
      ${btn("Scan another parcel", "out-scan")}
    `) },
  { id: "out-ineligible", group: "出库", name: "这单不能走无吊牌退回", when: "待发运，但核对后不是「初检不通过」的退回单。", src: "OutboundActivity.render",
    render: () => out(`
      ${banner()}
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Return to seller</p>
      <p class="plain">Awaiting shipment</p>
      <p class="plain">This order is not eligible for return without a tag.</p>
      ${seller()}
      ${btn("Refresh order", "out-create")}
      ${btn("Next return", "out-manual")}
    `) },
  { id: "out-unconfirmed", group: "出库", name: "完成出库未确认", when: "完成请求没有明确成功。先按单号再查，不要直接再提交。", src: "OutboundActivity.submitFinal",
    render: () => out(`
      ${notice("unconfirmed", "The shipment was not confirmed. Check the order before submitting again.")}
      ${btn("Retry lookup", "out-photo")}
    `) },
  { id: "out-wait-appraisal", group: "出库", name: "还不能出库", when: "方向还没到待发运。展示当前作业和等待原因。", src: "OutboundActivity.render",
    render: () => out(`
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Ship to buyer</p>
      <p class="plain">Awaiting appraisal</p>
      <p class="plain">Appraisal passed</p>
      ${buyer()}${seller()}
      ${btn("Refresh order", "out-create")}
      ${btn("Scan another parcel", "out-scan")}
    `) },

  { id: "q-scan", group: "质检", name: "不再单独扫码", when: "质检并进鉴定拍照。转运标只在开始时扫一次，结束工位时再扫一次。", src: "CaptureActivity.scan",
    render: () => screen({ title: "Point photography", back: "msg-badge", body: `${finder("Scan the Code 128 barcode once. This scan covers appraisal and quality photos.")}${btn("Unable to scan?", "q-manual")}` }) },
  { id: "q-manual", group: "质检", name: "转运标无法识别", when: "查不到唯一订单时，转人工，不在这里继续拍。", src: "QualityActivity.lookup",
    render: () => screen({ title: "Point photography", back: "q-scan", status: "The package could not be identified. Refer it for manual handling.", kind: "error", body: btn("Scan another parcel", "q-scan") }) },
  { id: "q-terminated", group: "质检", name: "拍照时订单已终止", when: "扫到的订单已经被平台终止。", src: "QualityActivity.showStatus",
    render: () => screen({ title: "Point photography", back: "q-scan", status: "Terminated by platform", kind: "error", body: btn("Scan another parcel", "q-scan") }) },
  { id: "q-loading", group: "质检", name: "正在读取拍摄要求", when: "已经定位订单，正在取鉴定点和质检张数。", src: "QualityActivity.load",
    render: () => screen({ title: "Point photography", back: "q-scan", status: "Please wait…", kind: "waiting", dim: true, body: `<h2 class="plain">${ORDER}</h2>` }) },
  { id: "q-empty", group: "质检", name: "鉴定点下面是质检", when: "外观和细节列在鉴定点下面。必传鉴定点没齐时，质检还不能拍。", src: "QualityActivity.render",
    render: (mode) => { const { a, d } = parseQuality(mode); const done = a + d > 0; return screen({ title: "Point photography", back: "cap-scan", tight: true, body: pointBoard(bagPoints(done ? { front: "done", hardware: "done", serial: "done", logo: "done", stitch: "done", stamp: "done" } : { front: "done", serial: "spin" }), { appearance: a, detail: d }) }); } },
  { id: "q-partial", group: "质检", name: "外观还没到 3 张", when: "鉴定点已齐，但外观少于 3 张。细节即使拍了也不能提交。", src: "QualityActivity.render",
    render: (mode) => { const counts = mode === "details" ? { a: 2, d: 2 } : { a: 2, d: 0 }; return screen({ title: "Point photography", back: "cap-scan", tight: true, body: pointBoard(bagPoints({ front: "done", hardware: "done", serial: "done", logo: "done", stitch: "done", stamp: "done" }), { appearance: counts.a, detail: counts.d }) }); } },
  { id: "q-uploading", group: "质检", name: "照片正在上传", when: "当前这一组的槽位还在上传，不能当成已成功。", src: "QualityActivity.addSpinner",
    render: () => qualityCamera("A0d0", { spinning: true }) },
  { id: "q-ready", group: "质检", name: "张数够了，可以提交", when: "外观 3 到 7 张即可提交。细节可以不拍，最多 5 张。鉴定和质检一次提交。", src: "QualityActivity.render",
    render: () => screen({ title: "Point photography", back: "cap-scan", tight: true, body: pointBoard(bagPoints({ front: "done", hardware: "done", serial: "done", logo: "done", stitch: "done", stamp: "done" }), { appearance: 4, detail: 0 }) }) },
  { id: "q-camera", group: "质检", name: "正在拍摄外观", when: "先拍外观，3 张后可以进入细节。细节最多 5 张，可以不拍。右侧按钮回到鉴定点列表，不在这里最终提交。", src: "QualityActivity.openGroup",
    render: (mode) => qualityCamera(mode) },
  { id: "q-upload-fail", group: "质检", name: "上传失败提示", when: "单张上传失败时在页面中间显示失败结果。", src: "QualityActivity.failureToast",
    render: () => qualityCamera("A0d0", { result: { kind: "error", text: "The photo could not be uploaded. Try again." } }) },
  { id: "q-too-many", group: "质检", name: "一次选了太多照片", when: "外观最多 7 张，细节最多 5 张。剩下的名额少于这次相册选择时，整次选择都不会加入。", src: "QualityActivity.consumeSelection",
    render: (mode) => qualityCamera(mode || "A5d0", { status: "Select fewer photos for this group.", kind: "error" }) },
  { id: "q-done", group: "质检", name: "照片已一次提交", when: "鉴定点和质检照片在同一步提交。确认后结束这一单，再扫一次工位码。", src: "QualityActivity.completed",
    render: () => screen({ title: "Point photography", dialog: dialog({ kind: "success", title: "Photos submitted", message: "Appraisal and quality photos submitted", ok: "OK", okGo: "q-scan" }), body: "" }) },
  { id: "q-unconfirmed", group: "质检", name: "提交结果未确认", when: "提交后没有明确回执。先刷新，不要当成已完成。", src: "QualityActivity.submitQuality",
    render: () => screen({ title: "Point photography", back: "q-scan", status: "The photos were not confirmed. Check the order before submitting again.", kind: "unconfirmed", body: btn("Refresh order", "q-loading") }) },
  { id: "q-save-fail", group: "质检", name: "照片保存失败", when: "服务明确拒绝保存这批照片。", src: "QualityActivity.submitQuality",
    render: () => screen({ title: "Point photography", back: "q-scan", status: "The photos could not be saved. Submit again.", kind: "error", body: btn("Refresh order", "q-ready") }) },
  { id: "q-issues", group: "质检", name: "服务指出外观张数不够", when: "回执带了分组问题。细节可以不拍，外观少于 3 张才会被退回。", src: "QualityActivity.submitQuality",
    render: () => screen({ title: "Point photography", back: "q-scan", status: "The photos were not accepted.", kind: "error", body: `
      <p class="plain">Appearance · at least 3 (currently 2)</p>
      ${btn("Refresh order", "q-partial")}
    ` }) },
  { id: "q-config", group: "质检", name: "拍摄要求没有配置", when: "商品没有可用的外观要求。", src: "QualityActivity.load",
    render: () => screen({ title: "Point photography", back: "q-scan", status: "Required configuration is not ready. Ask the administrator to check it before continuing.", kind: "error", body: btn("Retry this query", "q-loading") }) },

  { id: "cap-scan", group: "点位拍照", name: "扫描转运标开始拍照", when: "扫一次转运标，同时开始鉴定点和质检。结束时再扫一次工位码。", src: "CaptureActivity.scan",
    render: () => screen({ title: "Point photography", back: "msg-badge", body: finder("Scan the Code 128 barcode once. This scan covers appraisal and quality photos.") }) },
  { id: "cap-quality-first", group: "点位拍照", name: "鉴定和质检在同一步", when: "不再要求先单独完成质检。列表里先是鉴定点，下面是外观和细节。", src: "CaptureActivity.render",
    render: () => screen({ title: "Point photography", back: "cap-scan", tight: true, body: pointBoard(bagPoints()) }) },
  { id: "cap-terminated", group: "点位拍照", name: "拍照时订单已终止", when: "这轮还没开始，订单就结束了。", src: "CaptureActivity.locate",
    render: () => screen({ title: "Point photography", back: "cap-scan", status: "Terminated by platform", kind: "error", body: btn("Scan another package", "cap-scan") }) },
  { id: "cap-points", group: "点位拍照", name: "本轮点位进度", when: "先列鉴定点，下面是质检。必传鉴定点没齐时，质检不能拍，提交是灰的。", src: "CaptureActivity.render",
    render: () => screen({ title: "Point photography", back: "cap-scan", tight: true, body: pointBoard(bagPoints({ front: "done", serial: "spin" })) }) },
  { id: "cap-ready", group: "点位拍照", name: "鉴定和质检都可以提交", when: "必传鉴定点已齐，外观达到 3 张。细节可以还空着。底部一次提交两组照片。", src: "CaptureActivity.confirmSubmission",
    render: () => screen({ title: "Point photography", back: "cap-scan", tight: true, body: pointBoard(bagPoints({
      front: "done", hardware: "done", serial: "done", logo: "done", stitch: "done", stamp: "done", interior: "skip"
    }), { appearance: 3, detail: 0 }) }) },
  { id: "cap-camera", group: "点位拍照", name: "正在拍摄一个点位", when: "点任意鉴定点进入相机。可开闪光灯，也可从相册上传。底部可以跳过当前点位。必传点没齐时，最右侧提交保持关闭。", src: "CaptureActivity.captureControls",
    render: () => screen({ title: "Serial", back: "cap-points", flush: true, body: pointCamera(bagPoints({ front: "done", hardware: "done" }), "serial") }) },
  { id: "cap-checking", group: "点位拍照", name: "正在检查照片", when: "照片已拍下，鉴定服务还在检查清不清晰。", src: "CaptureActivity",
    render: () => screen({ title: "Serial", back: "cap-camera", flush: true, status: "Checking photo…", kind: "waiting", body: pointCamera(bagPoints({ front: "done", hardware: "done" }), "serial", { shot: true }) }) },
  { id: "cap-bad-photo", group: "点位拍照", name: "这张照片没通过", when: "检查失败。当前这张缩略图是红叉。相机中间用黑色蒙层说明原因。点蒙层或 Got it 回到相机，重新上传这一张。", src: "CaptureActivity",
    render: () => screen({ title: "Serial", back: "cap-points", flush: true, body: pointCamera(bagPoints({ front: "done", hardware: "done" }), "serial", { shot: true, rejected: true }), dialog: dialog({
      kind: "error", title: "Photo check failed", message: "The subject is out of focus.",
      ok: "Got it", okGo: "cap-camera", maskGo: "cap-camera"
    }) }) },
  { id: "cap-skip", group: "点位拍照", name: "跳过点位并写原因", when: "从相机底部进入跳过。必须写下原因才会放行。", src: "CaptureActivity.askSkip",
    render: () => screen({ title: "Serial", back: "cap-camera", flush: true, body: pointCamera(bagPoints({ front: "done", hardware: "done" }), "serial"), dialog: dialog({
      kind: "info", title: "Skip", message: "Serial",
      block: area("", "Reason for skipping"),
      ok: "Confirm", okGo: "cap-points", cancel: "Cancel", cancelGo: "cap-camera"
    }) }) },
  { id: "cap-skip-empty", group: "点位拍照", name: "跳过原因是空的", when: "不写原因不能跳过。", src: "CaptureActivity.askSkip",
    render: () => screen({ title: "Point photography", body: "", dialog: dialog({
      kind: "info", title: "Skip", message: "Interior",
      block: area("", "Reason for skipping") + err("Enter a reason to skip this point."),
      ok: "Confirm", cancel: "Cancel", cancelGo: "cap-camera"
    }) }) },
  { id: "cap-detail", group: "点位拍照", name: "鉴定点齐了，进入质检", when: "必传鉴定点都已上传。相机右侧变成 Next，进入外观拍摄，不在这里直接提交。", src: "CaptureActivity.openPointDetails",
    render: () => screen({ title: "Front", back: "cap-points", flush: true, body: pointCamera(bagPoints({
      front: "done", hardware: "done", serial: "done", logo: "done", stitch: "done", stamp: "done"
    }), "front", { shot: true, ready: true, submitLabel: "Next", submitGo: "q-camera@A0d0", reviewGo: "q-camera@A0d0" }) }) },
  { id: "cap-closed", group: "点位拍照", name: "这一轮已关闭", when: "轮次结束后不能再改照片。需重新扫转运标。", src: "CaptureActivity.loadPoints",
    render: () => screen({ title: "Point photography", back: "cap-scan", status: "This round is closed. Scan the transfer label to refresh the order.", kind: "info", body: btn("Refresh order", "cap-scan") }) },
  { id: "cap-wrong", group: "点位拍照", name: "扫到了别的订单", when: "补拍时转运标必须属于消息里那张订单。", src: "CaptureActivity.locate",
    render: () => screen({ title: "Requested photos", back: "cap-supp-scan", status: "This transfer label belongs to another order. Scan the requested package.", kind: "error", body: `<p class="plain">Order ${ORDER}</p>${btn("Use scanner", "cap-supp-scan")}` }) },
  { id: "cap-mismatch", group: "点位拍照", name: "请求已经换了轮次", when: "打开期间这张补拍请求换到了另一轮。", src: "CaptureActivity.loadPoints",
    render: () => screen({ title: "Requested photos", back: "", status: "This request now belongs to a different round. Return to Messages and reopen the request.", kind: "error", body: btn("Back", "msg-list") }) },
  { id: "cap-empty-config", group: "点位拍照", name: "没有配置拍摄点", when: "商品没有任何点位。需要仓库支持处理，不能空提交。", src: "CaptureActivity.loadPoints",
    render: () => screen({ title: "Point photography", back: "cap-scan", status: "No capture points are configured for this product. Contact warehouse support.", kind: "error", body: btn("Scan another package", "cap-scan") }) },
  { id: "cap-unavailable", group: "点位拍照", name: "点位列表取不到", when: "拍摄要求接口失败，可重试。", src: "CaptureActivity.loadPoints",
    render: () => screen({ title: "Point photography", back: "cap-scan", status: "The service could not return the required capture points.", kind: "error", body: `${btn("Retry this query", "cap-points")}${btn("Scan another package", "cap-scan")}` }) },
  { id: "cap-confirm", group: "点位拍照", name: "提交直接送出", when: "鉴定必传点和外观张数都齐了就提交，不再弹出确认。细节可以不拍。", src: "CaptureActivity.confirmSubmission",
    render: () => screen({ title: "Point photography", back: "cap-scan", result: { kind: "success", text: "Photos submitted" }, body: btn("Scan another package", "cap-scan", { primary: true }) }) },
  { id: "cap-ack", group: "点位拍照", name: "照片已提交", when: "服务确认收到。补拍会回到消息，首轮拍照回到扫描。", src: "CaptureActivity.readSubmission",
    render: () => screen({ title: "Point photography", back: "cap-scan", result: { kind: "success", text: "Photos submitted" }, body: btn("Scan another package", "cap-scan", { primary: true }) }) },
  { id: "cap-unconfirmed", group: "点位拍照", name: "提交没有确认", when: "送出后对不上回执。先重试核对，不要再拍一套。", src: "CaptureActivity.readSubmission",
    render: () => screen({ title: "Point photography", back: "", status: "Photo delivery was not confirmed. Check the request before submitting again.", kind: "unconfirmed", body: `${btn("Retry this query", "cap-ack")}${btn("Back", "cap-ready")}` }) },
  { id: "cap-group", group: "点位拍照", name: "换一组拍摄点", when: "只有 Change brand 这一个入口。确认后会清掉当前这组已拍的照片。", src: "CaptureActivity.confirmGroup",
    render: () => screen({ title: "Point photography", back: "cap-scan", tight: true, body: pointBoard(bagPoints({
      front: "done", hardware: "done", serial: "done", logo: "done", stitch: "done", stamp: "done", interior: "skip"
    }), { appearance: 3, detail: 0 }), dialog: dialog({
      kind: "unconfirmed", title: "Change brand", message: "Remove the saved photos from this point?",
      ok: "Confirm", okGo: "cap-points", cancel: "Cancel", cancelGo: "cap-ready"
    }) }) },
  { id: "cap-supp-scan", group: "点位拍照", name: "补拍：先核对包裹", when: "从消息进来。标题变成补拍，并写着要拍的订单。", src: "CaptureActivity.scan",
    render: () => screen({ title: "Requested photos", back: "msg-detail", body: `<p class="plain">Order ${ORDER}</p>${finder("Scan the Code 128 barcode on the outer transfer label.")}` }) },
  { id: "cap-supp", group: "点位拍照", name: "补拍要求的点一起提交", when: "每个补拍点保留原因、示例图和原图。必须全部拍完再一次提交。补拍不能改品牌。", src: "CaptureActivity.render",
    render: () => screen({ title: "Requested photos", back: "cap-supp-scan", tight: true, body: supplementWork() }) },
  { id: "cap-supp-confirm", group: "点位拍照", name: "确认提交补拍", when: "补拍提交会回到原来的鉴定请求，而不是新开一轮。", src: "CaptureActivity.confirmSubmission",
    render: () => screen({ title: "Requested photos", body: "", dialog: dialog({
      kind: "info", title: "Submit photos", message: "Submit all requested photos to the original appraisal?",
      ok: "Confirm", okGo: "msg-done", cancel: "Cancel", cancelGo: "cap-supp"
    }) }) },

  { id: "msg-badge", group: "消息", name: "首页入口有未读", when: "首页列出各作业入口。有未读时 Messages 露出红点。", src: "SupplementHomeReminder",
    render: () => home(true) },
  { id: "msg-badge-clear", group: "消息", name: "首页入口没有未读", when: "同一首页。没有未读时红点隐藏。", src: "SupplementHomeReminder",
    render: () => home(false) },
  { id: "msg-list", group: "消息", name: "补拍请求列表", when: "未读请求带红点。打开后才算看过。", src: "SupplementInboxActivity.load",
    render: () => screen({ title: "Messages", back: "msg-badge", body: `
      <div class="tabs">
        <button class="on">Photo requests<span class="dot"></span></button>
        <button data-go="msg-instructions">Platform instructions<span class="dot"></span></button>
      </div>
      <p class="muted">Pending photo requests: 2</p>
      <article class="msg">
        <div class="msg-row"><span class="shot" role="img" aria-label="First appraisal photo"></span><div>
        <h3>Gucci Jackie 1961</h3>
        <p class="muted">Gucci<br>Order ${ORDER}<br>Requested Dec 4, 2026, 10:24 AM</p>
        </div></div>
        <span class="dot" style="top:14px;right:14px"></span>
        ${btn("View request", "msg-detail", { primary: true })}
      </article>
      <article class="msg">
        <div class="msg-row"><span class="shot alt" role="img" aria-label="First appraisal photo"></span><div>
        <h3>Prada Re-Nylon tote</h3>
        <p class="muted">Prada<br>Order TTS-10590<br>Requested Dec 3, 2026, 4:02 PM</p>
        </div></div>
        ${btn("View request", "msg-detail", { primary: true })}
      </article>
      ${btn("Refresh", "msg-list")}
    ` }) },
  { id: "msg-empty", group: "消息", name: "没有补拍请求", when: "这一页是空的，仍可以刷新。", src: "SupplementInboxActivity.load",
    render: () => screen({ title: "Messages", back: "msg-badge", body: `
      <div class="tabs"><button class="on">Photo requests</button><button data-go="msg-instructions">Platform instructions</button></div>
      <p class="plain">No photo requests</p>
      ${btn("Refresh", "msg-list")}
    ` }) },
  { id: "msg-down", group: "消息", name: "消息列表不可用", when: "列表接口失败。上次核对过的未读角标仍保留。", src: "SupplementInboxActivity.failure",
    render: () => screen({ title: "Messages", back: "msg-badge", status: "The photo request list is unavailable.", kind: "error", body: btn("Retry this query", "msg-list") }) },
  { id: "msg-detail", group: "消息", name: "补拍详情，可以去拍", when: "未完成请求展示订单、商品、请求时间、品类、品牌、封面，以及每个点的原因和示例图。", src: "SupplementInboxActivity.photoDetail",
    render: () => screen({ title: "Photo request", back: "msg-list", body: photoRequest() }) },
  { id: "msg-done", group: "消息", name: "补拍已完成", when: "完成后显示完成时间和已提交图，不再进入拍摄。列表卡片另有完成水印。", src: "SupplementInboxActivity.photoDetail",
    render: () => screen({ title: "Photo request", back: "msg-list", body: photoRequest({ completed: true }) }) },
  { id: "msg-terminated", group: "消息", name: "补拍请求已终止", when: "订单终止后仍保留详情和已提交图，但不能再拍。", src: "SupplementInboxActivity.photoDetail",
    render: () => screen({ title: "Photo request", back: "msg-list", status: "Order terminated. No additional photos needed.", kind: "error", body: photoRequest({ terminated: true }) }) },
  { id: "msg-closed", group: "消息", name: "请求已经不在了", when: "打开详情时请求被关掉。回到列表，并在页面中间提示。", src: "SupplementInboxActivity.detail",
    render: () => screen({ title: "Messages", back: "msg-badge", result: { kind: "info", text: "This photo request is no longer available." }, body: `
      <div class="tabs"><button class="on">Photo requests</button><button data-go="msg-instructions">Platform instructions</button></div>
      <p class="plain">No photo requests</p>
    ` }) },
  { id: "msg-unread-fail", group: "消息", name: "已读状态没记下", when: "打开了详情，但未读标记保存失败。再打开一次会重试。", src: "SupplementInboxActivity.markRead",
    render: () => screen({ title: "Photo request", back: "msg-list", status: "Read status could not be saved. Open the message again to retry.", kind: "error", body: photoRequest() }) },
  { id: "msg-instructions", group: "消息", name: "平台指令列表", when: "消息的另一个页签。空的和有内容是两种情况，这里是有一条待处理指令。", src: "SupplementInboxActivity.listLayout",
    render: () => screen({ title: "Messages", back: "msg-badge", body: `
      <div class="tabs"><button data-go="msg-list">Photo requests</button><button class="on">Platform instructions</button></div>
      <article class="msg">
        <h3>Awaiting shipment</h3>
        <p class="muted">Order ${ORDER}<br>Ship to buyer<br>Requested Dec 4, 2026, 9:40 AM</p>
        ${btn("View request", "msg-instruction", { primary: true })}
      </article>
      ${btn("Load more", "msg-instructions")}
      ${btn("Refresh", "msg-instructions")}
    ` }) },
  { id: "msg-instruction-empty", group: "消息", name: "没有平台指令", when: "指令页签为空。", src: "SupplementInboxActivity.load",
    render: () => screen({ title: "Messages", back: "msg-badge", body: `
      <div class="tabs"><button data-go="msg-list">Photo requests</button><button class="on">Platform instructions</button></div>
      <p class="plain">No platform instructions.</p>
      ${btn("Refresh", "msg-instructions")}
    ` }) },
  { id: "msg-instruction", group: "消息", name: "平台指令详情", when: "展示收件人、退回地址、鉴定结果、证书和凭证。这里不直接出库。", src: "PlatformInstructionList.show",
    render: () => screen({ title: "Instruction details", back: "msg-instructions", body: `
      <h2 class="plain">Ship to buyer</h2>
      <span class="k">Order</span>
      <h3 class="plain">${ORDER}</h3>
      <p class="muted">Issued Dec 4, 2026, 9:40 AM</p>
      ${address("Recipient", ["Jane Cooper   512-555-0198", "120 Market St", "Austin, TX 78701", "US"])}
      ${address("Return address", ["Atelier North   213-555-0142", "88 Warehouse Rd", "Los Angeles, CA 90021", "US"])}
      <section class="card">
        <h3>Submission result</h3>
        <p class="plain">Appraisal passed</p>
        <p class="muted">Handbags</p>
      </section>
      <section class="card">
        <h3>Certificates 1</h3>
        <button class="doc" data-go="msg-evidence">Appraisal certificate · PDF</button>
      </section>
      <section class="card">
        <h3>Evidence photos 2</h3>
        <div class="shots"><button class="shot" data-go="msg-evidence" aria-label="Evidence photo"></button><button class="shot alt" data-go="msg-evidence" aria-label="Evidence photo"></button></div>
      </section>
    ` }) },
  { id: "msg-evidence", group: "消息", name: "查看照片凭证", when: "图片注明点位、是示例还是已提交、以及第几张。PDF 在应用内打开。", src: "InboxDetailViews.gallery",
    render: () => screen({ title: "Seal · Example", back: "msg-detail", flush: true, body: `<div class="shot big" role="img" aria-label="Seal · Example"></div><p class="evidence-meta">Seal · Example · 1 of 2</p>${btn("Close", "msg-detail")}` }) },

  { id: "hist-search", group: "作业记录", name: "按单号或运单查询", when: "可选首程运单、尾程运单、吊牌或转运标。首程还可以填承运商。", src: "HistoryActivity.search",
    render: () => screen({ title: "Order status", back: "msg-badge", body: `
      ${lab("Search by")}
      <select class="field" disabled><option>First-leg waybill</option><option>Second-leg waybill</option><option>Tag number</option><option>Print transfer label</option></select>
      ${lab("Tracking number")}
      ${field("", "Tracking number")}
      ${lab("Carrier")}
      ${field("", "Carrier (optional, helps resolve multiple matches)")}
      ${btn("Look up", "hist-result", { primary: true })}
    ` }) },
  { id: "hist-loading", group: "作业记录", name: "正在查作业记录", when: "先定位订单，再拉作业流水。", src: "HistoryActivity.lookup",
    render: () => screen({ title: "Order status", back: "hist-search", status: "Please wait…", kind: "waiting", dim: true, body: "" }) },
  { id: "hist-result", group: "作业记录", name: "当前状态和作业流水", when: "查到唯一订单。可展开单号、运单和每一次作业。", src: "HistoryActivity.result",
    render: () => screen({ title: "Order status", back: "hist-search", body: `
      <div class="card">
        <span class="k">Current status</span>
        <h2 class="plain">Awaiting photos</h2>
      </div>
      <p class="muted">Business order number</p>
      <h2 class="plain">${ORDER}</h2>
      <div class="card"><h3>Awaiting photos</h3>${fact("Reason", "Awaiting point photography")}${fact("Additional details", "Initial photos are still required")}</div>
      ${btn("Hide order details", "hist-collapsed")}
      <h3 class="plain">Product</h3>
      ${fact("Product", "Gucci Jackie 1961 small shoulder bag")}
      ${fact("Brand", "Gucci")}
      ${fact("Description", "Small shoulder bag in brown leather")}
      ${fact("Variant", "Medium / Brown")}
      <div class="shots"><span class="shot" role="img" aria-label="Product photo"></span><span class="shot alt" role="img" aria-label="Product photo"></span></div>
      ${fact("Region", "US West")}
      ${fact("Platform task", "TASK-2291")}
      <h3 class="plain">Waybills</h3>
      ${fact("First-leg waybill", "UPS · ${TRACK}")}
      ${fact("Second-leg waybill", "FedEx · ${SECOND}")}
      <h3 class="plain">Work history</h3>
      <div class="card"><h3>Inspection passed</h3>${fact("Actual time", "Dec 4, 2026, 9:12 AM")}${fact("Employee", "A17")}${fact("Additional details", "Handbags")}</div>
      <h3 class="plain">Tag binding</h3>
      <div class="card"><h3>Tag bound</h3>${fact("Tag code", TAG)}${fact("Bound at", "Dec 4, 2026, 9:14 AM")}${fact("Bound by", "A17")}</div>
      <h3 class="plain">Appraisal rounds</h3>
      <div class="card">${fact("Round no", "1")}${fact("Round id", "ROUND-19")}${fact("Submission status", "Submitted")}${fact("Result", "Awaiting appraisal")}</div>
      <h3 class="plain">Photo requests</h3>
      <div class="card">${fact("Supplement id", "SUP-3")}${fact("Round id", "ROUND-19")}${fact("Requested at", "Dec 4, 2026, 10:24 AM")}${fact("Delivery status", "Pending")}</div>
      <h3 class="plain">Platform activity</h3>
      <div class="card">${fact("Kind", "Instruction")}${fact("Type", "Ship to buyer")}${fact("At", "Dec 4, 2026, 9:40 AM")}${fact("Delivery status", "Delivered")}</div>
    ` }) },
  { id: "hist-collapsed", group: "作业记录", name: "记录收起详情", when: "默认先看状态和订单号，详情可以展开。", src: "HistoryActivity.result",
    render: () => screen({ title: "Order status", back: "hist-search", body: `
      ${notice("info", "Current status · Awaiting photos")}
      <p class="muted">Business order number</p>
      <h2 class="plain">${ORDER}</h2>
      ${btn("Order details", "hist-result")}
    ` }) },
  { id: "hist-none", group: "作业记录", name: "记录里查无此单", when: "没有任何订单匹配这次查询。", src: "HistoryActivity.lookup",
    render: () => screen({ title: "Order status", back: "hist-search", status: "No matching record was found", kind: "error", body: btn("Retry lookup", "hist-search") }) },
  { id: "hist-amb", group: "作业记录", name: "记录匹配到多张订单", when: "需要改用订单号，或把承运商写清楚。", src: "HistoryActivity.lookup",
    render: () => screen({ title: "Order status", back: "hist-search", status: "More than one order matches. Use the business order number or refine the carrier.", kind: "error", body: btn("Retry lookup", "hist-search") }) },
  { id: "hist-stopped", group: "作业记录", name: "轮次中途结束", when: "这一轮没做完订单就结束了。已有事实还在，但不能再作业。", src: "HistoryActivity.result",
    render: () => screen({ title: "Order status", back: "hist-search", body: `
      ${notice("error", "Current status · Terminated by platform")}
      <h2 class="plain">${ORDER}</h2>
      ${notice("info", "This order ended before this round was completed. Existing facts remain available; no further work is authorized.")}
      <div class="card"><h3>Inspection failed</h3>${fact("Reason", "Description mismatch")}</div>
    ` }) },
  { id: "hist-wait", group: "作业记录", name: "照片已交，还在等结果", when: "快照里首轮照片已完成，鉴定结果还没回来。", src: "HistoryActivity.result",
    render: () => screen({ title: "Order status", back: "hist-search", body: `
      ${notice("info", "Current status · Awaiting appraisal")}
      <h2 class="plain">${ORDER}</h2>
      <p class="plain">Initial photography was completed in this snapshot; waiting for this round’s result.</p>
    ` }) },

  { id: "tr-scan", group: "转运标", name: "扫描吊牌准备打转运标", when: "用已绑定的吊牌找出订单，再打当前这张转运标。", src: "TransferLabelActivity.scan",
    render: () => screen({ title: "Print transfer label", back: "msg-badge", body: `<p class="plain">Scan the bound tag to print one label for the outside of the package.</p>${finder("Scan the QR code on the physical hangtag.")}` }) },
  { id: "tr-stale", group: "转运标", name: "不是当前这张吊牌", when: "码能读，但不是这张订单现在绑定的吊牌。", src: "TransferLabelActivity.lookup",
    render: () => screen({ title: "Print transfer label", back: "tr-scan", status: "No current bound tag was confirmed for an open order. Check the tag and scan again.", kind: "error", body: btn("Use scanner", "tr-scan") }) },
  { id: "tr-terminated", group: "转运标", name: "转运标对应的订单已终止", when: "终止订单不能再打印。", src: "TransferLabelActivity.lookup",
    render: () => screen({ title: "Print transfer label", back: "", status: "Terminated by platform", kind: "error", body: btn("Back", "tr-scan") }) },
  { id: "tr-preview", group: "转运标", name: "预览并打印一张", when: "核对序号和订单号后，选蓝牙打印机打一张。", src: "TransferLabelActivity.preview",
    render: () => screen({ title: "Print transfer label", back: "tr-scan", body: `
      <h2 class="plain">${TAG}</h2>
      <p class="plain">Order ${ORDER}</p>
      <div class="label-sheet">${qr()}<strong>${TAG}</strong><span>${ORDER}</span></div>
      <p class="muted">Choose a paired 203 dpi ZPL label printer with a Bluetooth serial connection and 50 × 60 mm labels.</p>
      ${row(btn("Back", "tr-scan"), btn("Print", "tr-pick", { primary: true }))}
    ` }) },
  { id: "tr-pick", group: "转运标", name: "选择蓝牙打印机", when: "手机里有多台已配对的打印机时列出名称。", src: "TransferLabelActivity.choosePrinter",
    render: () => screen({ title: "Print transfer label", body: `<div class="label-sheet">${qr()}<strong>${TAG}</strong></div>`, dialog: dialog({
      kind: "info", title: "Choose a Bluetooth printer", message: "Pack table printer<br>Backup printer",
      ok: "Pack table printer", okGo: "tr-sent", cancel: "Cancel", cancelGo: "tr-preview"
    }) }) },
  { id: "tr-bt-off", group: "转运标", name: "蓝牙没有打开", when: "打印前发现蓝牙关闭。", src: "TransferLabelActivity.unavailable",
    render: () => screen({ title: "Print transfer label", body: "", dialog: dialog({ kind: "error", title: "Choose a Bluetooth printer", message: "Bluetooth is unavailable or turned off. Enable Bluetooth and pair a label printer.", ok: "OK", okGo: "tr-preview", danger: true }) }) },
  { id: "tr-bt-none", group: "转运标", name: "没有配对的打印机", when: "蓝牙开着，但没有可用设备。", src: "TransferLabelActivity.unavailable",
    render: () => screen({ title: "Print transfer label", body: "", dialog: dialog({ kind: "error", title: "Choose a Bluetooth printer", message: "No paired Bluetooth devices. Pair a 203 dpi ZPL label printer in Android Bluetooth settings, then try again.", ok: "OK", okGo: "tr-preview", danger: true }) }) },
  { id: "tr-bt-denied", group: "转运标", name: "没有蓝牙权限", when: "系统拒绝了蓝牙权限。", src: "TransferLabelActivity.selectPrinter",
    render: () => screen({ title: "Print transfer label", body: "", dialog: dialog({ kind: "error", title: "Choose a Bluetooth printer", message: "Nearby devices permission is required to connect to a paired label printer.", ok: "OK", okGo: "tr-preview", danger: true }) }) },
  { id: "tr-sending", group: "转运标", name: "正在发送到打印机", when: "发送过程中页面锁定。", src: "TransferLabelActivity.sendChecked",
    render: () => screen({ title: "Print transfer label", back: "tr-preview", status: "Please wait…", kind: "waiting", dim: true, body: `<h2 class="plain">${TAG}</h2>` }) },
  { id: "tr-sent", group: "转运标", name: "已发送，请核对印张", when: "发送成功后让员工看清打出来的序号。", src: "TransferLabelActivity.sendChecked",
    render: () => screen({ title: "Print transfer label", body: "", dialog: dialog({
      kind: "success", title: "Label sent",
      message: `Check that the printed label is ${TAG}。`,
      ok: "OK", okGo: "tr-scan"
    }) }) },
  { id: "tr-uncertain", group: "转运标", name: "发送结果未确认", when: "蓝牙写出去了，但不确定打印机是否打完。页上保留未确认提示。", src: "TransferLabelActivity.preview",
    render: () => screen({ title: "Print transfer label", back: "tr-scan", status: "The connection stopped while sending. Check the printer for a label before retrying.", kind: "unconfirmed", body: `
      <h2 class="plain">${TAG}</h2>
      <div class="label-sheet">${qr()}<strong>${TAG}</strong></div>
      ${row(btn("Back", "tr-scan"), btn("Print", "tr-pick", { primary: true }))}
    ` }) },
  { id: "tr-bad-image", group: "转运标", name: "这张标签生成不了", when: "二维码内容无法编码，不能发送。", src: "TransferLabelActivity.preview",
    render: () => screen({ title: "Print transfer label", back: "tr-scan", status: "Could not prepare the label. Check the paper size and print service.", kind: "error", body: btn("Use scanner", "tr-scan") }) },

  { id: "fb-all", group: "反馈", name: "五种反馈条", when: "全应用共用。等待、成功、失败、未确认、普通说明，颜色和图标固定。", src: "Feedback.Kind",
    render: () => screen({ title: "Feedback", back: "", body: `
      <div class="kinds">
        ${notice("waiting", "Please wait…")}
        ${notice("success", "Tag bound")}
        ${notice("error", "Connection failed. Retry using the original request")}
        ${notice("unconfirmed", "Unexpected service response; the result is unconfirmed")}
        ${notice("info", "Keep the parcel in the warehouse and contact the team through the group chat.")}
      </div>
      <p class="muted"></p>
    ` }) },
  { id: "fb-dialog", group: "反馈", name: "弹窗上的结果", when: "回执对话框的标题会套上同一种颜色。", src: "Feedback.dialog",
    render: () => screen({ title: "Feedback", body: "", dialog: dialog({ kind: "unconfirmed", title: "Unexpected service response; the result is unconfirmed", message: "Photo delivery was not confirmed. Check the request before submitting again.", ok: "OK" }) }) },
  { id: "fb-toast", group: "反馈", name: "居中结果", when: "已提交在页面中间显示对号和文案，失败同样居中。", src: "Feedback.toast",
    render: () => screen({ title: "Feedback", result: { kind: "success", text: "Photos submitted" }, body: "" }) },
  { id: "fb-reauth", group: "反馈", name: "登录已失效", when: "访问被拒绝时清空会话并回到登录。登录页不在这套界面源码里，这里只保留被打断时看到的说明。", src: "BusinessActivity.error",
    render: () => screen({ title: "Inspect & bind tag", back: "", status: "Session expired. Sign in again", kind: "error", body: `<p class="plain"></p>` }) }
];

const byId = Object.fromEntries(CASES.map((item) => [item.id, item]));
let current = "msg-badge";

const listEl = document.querySelector("#list");
const phoneEl = document.querySelector("#phone");
const qEl = document.querySelector("#q");

function show(id) {
  const raw = id || "msg-badge";
  const caseId = raw.split("@")[0];
  const mode = raw.includes("@") ? raw.slice(raw.indexOf("@") + 1) : "";
  const item = byId[caseId] || byId["msg-badge"];
  current = item.id;
  const hash = mode && item.id === caseId ? `#${caseId}@${mode}` : `#${item.id}`;
  if (location.hash !== hash) history.replaceState(null, "", hash);
  document.querySelector("#case-group").textContent = item.group;
  document.querySelector("#case-name").textContent = item.name;
  document.querySelector("#case-when").textContent = item.when;
  document.querySelector("#case-src").textContent = item.src;
  const previousStrip = phoneEl.querySelector(".strip-scroll");
  const previousLeft = previousStrip ? previousStrip.scrollLeft : null;
  phoneEl.innerHTML = item.render(mode);
  centerCurrentSlot(previousLeft);
  paintList();
  const active = listEl.querySelector(".case.on");
  if (active) active.scrollIntoView({ block: "nearest" });
}

function centerCurrentSlot(previousLeft) {
  const strip = phoneEl.querySelector(".strip-scroll");
  const cell = strip && strip.querySelector(".strip-cell.current");
  const pads = strip && strip.querySelectorAll(".strip-pad");
  if (!strip || !cell || !pads || pads.length < 2) return;
  const pad = Math.max(0, (strip.clientWidth - cell.offsetWidth) / 2);
  pads[0].style.width = pad + "px";
  pads[1].style.width = pad + "px";
  const delta = cell.getBoundingClientRect().left - strip.getBoundingClientRect().left;
  const target = Math.max(0, strip.scrollLeft + delta - pad);
  if (previousLeft == null) {
    strip.scrollLeft = target;
    return;
  }
  strip.scrollLeft = previousLeft;
  if (Math.abs(previousLeft - target) > 1) strip.scrollTo({ left: target, behavior: "smooth" });
}
function paintList() {
  const q = qEl.value.trim().toLowerCase();
  const visible = CASES.filter((item) => {
    const hay = `${item.group} ${item.name} ${item.when} ${item.src}`.toLowerCase();
    return !q || hay.includes(q);
  });
  document.querySelector("#count").textContent = q ? `${visible.length} / ${CASES.length} 种情况` : `共 ${CASES.length} 种情况`;
  if (!visible.length) {
    listEl.innerHTML = `<p class="empty">没有匹配的情况</p>`;
    return;
  }
  let html = "";
  let group = "";
  for (const item of visible) {
    if (item.group !== group) {
      group = item.group;
      html += `<div class="group-name">${group}</div>`;
    }
    html += `<button class="case${item.id === current ? " on" : ""}" data-go="${item.id}"><strong>${item.name}</strong><span>${item.when}</span></button>`;
  }
  listEl.innerHTML = html;
}

document.body.addEventListener("click", (event) => {
  const maskHit = event.target.closest(".mask");
  if (maskHit && event.target === maskHit && maskHit.dataset.maskGo) {
    show(maskHit.dataset.maskGo);
    return;
  }
  const dismiss = event.target.closest("[data-dismiss]");
  if (dismiss) {
    const mask = dismiss.closest(".mask");
    if (mask) mask.remove();
    return;
  }
  if (event.target.closest("[data-exit]")) return;
  const flash = event.target.closest("[data-flash]");
  if (flash) { flash.classList.toggle("on"); return; }
  const go = event.target.closest("[data-go]");
  if (!go || !go.dataset.go) return;
  const caseId = go.dataset.go.split("@")[0];
  if (byId[caseId]) show(go.dataset.go);
});

qEl.addEventListener("input", paintList);
window.addEventListener("hashchange", () => show(location.hash.slice(1)));
show(location.hash.slice(1) || "msg-badge");
