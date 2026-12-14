/* World School Atlas: drawings for entries with no free picture. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    cap: h => `<path d="M110 36l62 26-62 26-62-26z" fill="hsl(${h} 50% 30%)" stroke="#06122a" stroke-width="3" stroke-linejoin="round"/><path d="M78 74v24q32 18 64 0V74" fill="hsl(${h} 50% 42%)" stroke="#06122a" stroke-width="3"/><path d="M164 66v32" stroke="#facc15" stroke-width="4"/><circle cx="164" cy="100" r="5" fill="#facc15"/>`,
    hall: h => `<path d="M58 54l52-24 52 24z" fill="hsl(${h} 30% 70%)" stroke="#06122a" stroke-width="3" stroke-linejoin="round"/><rect x="58" y="54" width="104" height="8" fill="hsl(${h} 30% 60%)" stroke="#06122a" stroke-width="3"/>${[66, 86, 106, 126, 146].map(x => `<rect x="${x}" y="64" width="8" height="46" fill="hsl(${h} 20% 85%)" stroke="#06122a" stroke-width="2"/>`).join("")}<rect x="52" y="110" width="116" height="10" fill="hsl(${h} 30% 60%)" stroke="#06122a" stroke-width="3"/>`,
    school: h => `<rect x="64" y="62" width="92" height="56" fill="hsl(${h % 30 + 5} 60% 50%)" stroke="#06122a" stroke-width="3"/><path d="M56 64l54-30 54 30z" fill="hsl(${h} 40% 35%)" stroke="#06122a" stroke-width="3" stroke-linejoin="round"/><rect x="100" y="90" width="20" height="28" fill="#f5f7ff" stroke="#06122a" stroke-width="2.5"/><rect x="74" y="74" width="16" height="14" fill="#bfdbfe" stroke="#06122a" stroke-width="2"/><rect x="130" y="74" width="16" height="14" fill="#bfdbfe" stroke="#06122a" stroke-width="2"/><circle cx="110" cy="54" r="7" fill="#f5f7ff" stroke="#06122a" stroke-width="2"/>`,
    apple: h => `<path d="M110 52q-30-16-40 14t20 54q10 8 20 0 10 8 20 0 30-24 20-54t-40-14z" fill="#ef4444" stroke="#06122a" stroke-width="3"/><path d="M110 52q0-14 10-20" stroke="#6b3a1a" stroke-width="4" fill="none"/><path d="M116 40q16-8 24 2-14 8-24-2z" fill="#22c55e" stroke="#06122a" stroke-width="2"/>`
  };
  function pick(k) { return ({ university: "cap", college: "hall", school: "school", educator: "apple" })[k] || "cap"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f5f7ff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.SchoolArt = { draw, E };
})();