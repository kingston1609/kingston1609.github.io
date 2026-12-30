{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const web = v => /^https?:\/\//.test(v) ? `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(v.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a>` : "";
const mail = () => ME.email ? `<a href="mailto:${esc(ME.email)}">${esc(ME.email)}</a>` : "";
const tel = () => ME.phone ? `<a href="tel:${esc(ME.phoneLink)}">${esc(ME.phone)}</a>` : "";
const facts = rows => `<dl class="facts">${rows.filter(r => r[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} }, del(k) { try { localStorage.removeItem(k) } catch {} } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");
const KIDS = ["cookgpt", "game", "workshop", "oop", "gvcm", "vlan", "mole", "steppulse", "lab"];
let timer;

/* ---------- StepPulse screens ---------- */
const SCREENS = {
  login: ["Login", "One job per screen: sign in. The solid dark button is the main action, while Forget Password and Sign Up stay lighter. The eye icon lets people check what they typed."],
  dashboard: ["Dashboard", "The day at a glance. Four matching cards show steps, heart rate, stress and calories, each with one big number. Tap a card to open the detail behind it."],
  steps: ["Steps monitoring", "The ring shows 6,000 of 8,000 steps, so progress is clear before you read the number. Today's bar is darker than the rest of the week."],
  heartrate: ["Heart rate", "78 BPM comes with the label At Rest, so the number means something. A line chart suits a reading that changes through the day."],
  stress: ["Stress level", "The same result is shown four ways: a score, a face, a label and a marker on a scale. It still makes sense without colour."],
  calories: ["Calories burnt", "The ring works exactly as it does for steps, so there is nothing new to learn. Bars split the total by activity."],
  profile: ["User profile", "Age, height and weight sit together at the top. Edit Profile is solid and Logout is only outlined, which makes a wrong tap less likely."],
};
const TABS = [["Home", 3, 89, 20, 9, "dashboard"], ["Activity", 26, 89, 21, 9, "steps"], ["Wellness", 51, 89, 22, 9, "stress"], ["Profile", 77, 89, 20, 9, "profile"]];
const BACK = ["Back to dashboard", 2, 4.5, 13, 7, "dashboard"];
const SPOTS = {
  login: [["Login", 7, 76.5, 86, 6.5, "dashboard"]],
  dashboard: [["Profile picture", 80, 5, 15, 7, "profile"], ["Steps", 6, 43.5, 42, 18, "steps"], ["Heart rate", 52, 43.5, 42, 18, "heartrate"], ["Stress level", 6, 63, 42, 18.5, "stress"], ["Calories burnt", 52, 63, 42, 18.5, "calories"], ...TABS],
  profile: [BACK, ["Logout", 6, 81, 88, 6, "login"], ...TABS],
  steps: [BACK, ...TABS], heartrate: [BACK, ...TABS], stress: [BACK, ...TABS], calories: [BACK, ...TABS],
};

/* ---------- drawings ---------- */
const PC = (x, y, n, ip, v, f) => `<g transform="translate(${x} ${y})"><rect x="-42" y="-34" width="84" height="56" rx="7" fill="#fff" stroke="var(--ink)" stroke-width="3"/><rect x="-33" y="-25" width="66" height="38" rx="3" fill="${f}"/><path d="M-14 22h28l5 12h-38z" fill="var(--ink)"/><text y="56" class="b">${n}</text>${ip ? `<text y="76">${ip}</text>` : ""}<text y="0" class="b">${v}</text></g>`;
const NET = (full = true) => `<svg viewBox="0 0 560 430" class="net" role="img" aria-label="Router R1 connected to switch S1 by one trunk link. PC-A is in VLAN 10 and PC-B is in VLAN 20.">
<path d="M280 92V210" class="ln tr"/><path d="M280 230 110 312" class="ln"/><path d="M280 230 450 312" class="ln"/>
<g transform="translate(280 62)"><ellipse cy="16" rx="58" ry="20" fill="var(--ink)"/><rect x="-58" y="-8" width="116" height="24" fill="var(--ink)"/><ellipse cy="-8" rx="58" ry="20" fill="#fff" stroke="var(--ink)" stroke-width="3"/><path d="M-26-8h20m-6-5 6 5-6 5M26-8H6m6-5-6 5 6 5" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(280 220)"><rect x="-76" y="-20" width="152" height="40" rx="7" fill="var(--ink)"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-62 + i * 21}" y="-7" width="14" height="14" rx="2" fill="${i === 1 ? "#ffcf3f" : i === 4 ? "#ff9ec4" : "#6b6572"}"/>`).join("")}</g>
<text x="350" y="52" class="b s">Router R1</text>${full ? `<text x="350" y="72" class="s">10.1 and 20.1</text>` : ""}<text x="368" y="225" class="b s">Switch S1</text>${full ? `<text x="292" y="152" class="s">Trunk</text>` : ""}
${PC(110, 336, "PC-A", full ? "192.168.10.10" : "", "10", "#ffcf3f")}${PC(450, 336, "PC-B", full ? "192.168.20.10" : "", "20", "#ff9ec4")}
<circle r="13" class="pk" id="pk" style="transform:translate(110px,336px)" opacity="0"/></svg>`;
const MOL = `<svg viewBox="0 0 320 260" role="img" aria-label="A water molecule"><path d="M160 105 78 178M160 105l82 73" stroke="var(--ink)" stroke-width="12"/><circle cx="160" cy="100" r="62" fill="#ff5a4d" stroke="var(--ink)" stroke-width="3"/><path d="M118 82a46 46 0 0 1 34-28" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="74" cy="184" r="40" fill="#fff" stroke="var(--ink)" stroke-width="3"/><circle cx="246" cy="184" r="40" fill="#fff" stroke="var(--ink)" stroke-width="3"/><g font-family="Barlow Condensed,sans-serif" font-weight="600" text-anchor="middle" fill="#1b1820"><text x="160" y="115" font-size="42">O</text><text x="74" y="195" font-size="31">H</text><text x="246" y="195" font-size="31">H</text></g></svg>`;
const ARC = `<svg viewBox="0 0 320 220" role="img" aria-label="The curved path of a thrown ball"><path d="M20 190h284M20 190V20" stroke="var(--ink)" stroke-width="3"/><path d="M20 190Q155-90 290 190" fill="none" stroke="var(--blue)" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/><circle cx="155" cy="50" r="16" fill="#ff5a4d" stroke="var(--ink)" stroke-width="3"/><path d="M175 50h46m-12-9 12 9-12 9" stroke="var(--ink)" stroke-width="3" fill="none"/></svg>`;
const ART = {
  deck: `<img src="img/deck-01.jpg" alt="Cook.GPT pitch deck title slide" style="border-radius:12px;border:1.5px solid var(--ink)">`,
  talk: `<svg viewBox="0 0 400 220" role="img" aria-label="Two speech bubbles"><path d="M30 24h210a16 16 0 0 1 16 16v66a16 16 0 0 1-16 16H98l-36 32v-32H30a16 16 0 0 1-16-16V40a16 16 0 0 1 16-16z" fill="#fff" stroke="var(--ink)" stroke-width="3"/><path d="M44 58h170M44 86h110" stroke="var(--ink)" stroke-width="8" stroke-linecap="round" opacity=".25"/><path d="M190 96h180a16 16 0 0 1 16 16v52a16 16 0 0 1-16 16h-22v28l-34-28H190a16 16 0 0 1-16-16v-52a16 16 0 0 1 16-16z" fill="var(--field)" stroke="var(--ink)" stroke-width="3"/><path d="m254 138 16 16 34-34" fill="none" stroke="var(--ink)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  get sport() { return `<div class="four">${Object.keys(BALL).map(k => BALL[k]()).join("")}</div>` },
  code: `<svg viewBox="0 0 400 220" role="img" aria-label="A code window showing moles equals mass divided by molar mass"><rect x="20" y="16" width="360" height="188" rx="14" fill="var(--ink)"/><circle cx="46" cy="40" r="6" fill="#ff5a4d"/><circle cx="66" cy="40" r="6" fill="#ffcf3f"/><circle cx="86" cy="40" r="6" fill="#6cc5f5"/><g font-family="ui-monospace,Menlo,Consolas,monospace" font-size="19"><text x="44" y="92" fill="#cbc6d0">mass = 36.03</text><text x="44" y="124" fill="#cbc6d0">molarMass = 18.015</text><text x="44" y="164" fill="#ffcf3f">moles = mass / molarMass</text></g></svg>`,
  same: `<svg viewBox="0 0 400 220" role="img" aria-label="Three StepPulse screens side by side"><image href="img/steps.png" x="24" y="14" width="106"/><image href="img/stress.png" x="147" y="14" width="106"/><image href="img/calories.png" x="270" y="14" width="106"/></svg>`,
};
/* boxes joined by lines, for the class diagram and the database tables */
const boxes = (h, label, lines, list) => `<svg viewBox="0 0 560 ${h}" class="dia" role="img" aria-label="${label}">${lines}${list.map(([x, y, w, t, s, f]) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${s ? 58 : 44}" rx="8" fill="${f || "#fff"}" stroke="var(--ink)" stroke-width="2.5"/><text x="${w / 2}" y="${s ? 25 : 28}" class="b">${t}</text>${s ? `<text x="${w / 2}" y="46">${s}</text>` : ""}</g>`).join("")}</svg>`;
const CLASSES = () => boxes(400, "Class diagram. The main program uses CustomerController, which manages a Customer. Customer extends Membership and buys lunchboxes and tumblers.",
  `<path d="M280 62V108M280 166V212M155 241H222M250 270V300H130V334M310 270V300H430V334" class="dl"/><path d="M140 241l15-9v18z" fill="#fff" stroke="var(--ink)" stroke-width="2.5"/><text x="292" y="194" class="l">manages</text><text x="188" y="230">extends</text><text x="280" y="320">buys</text>`,
  [[165, 4, 230, "MyBubbleWareMain", "view", "#cfe6ff"], [170, 108, 220, "CustomerController", "controller", "#ffd9c4"], [222, 212, 116, "Customer", "model"], [4, 212, 136, "Membership", "model"], [55, 334, 150, "Lunchbox", "model"], [355, 334, 150, "Tumbler", "model"]]);
const TABLES = () => boxes(380, "Database tables. A faculty has team managers and athletes. A sport has events. Registration links athletes to events, and each registration can have one result. Points settings stand alone.",
  `<path d="M200 48H130V96M260 70V118M260 162V210M460 70V118M460 162V190H330V210M280 254V302" class="dl"/>`,
  [[190, 26, 140, "faculty", "", "var(--field)"], [390, 26, 140, "sport", "", "var(--field)"], [30, 96, 145, "user_account"], [195, 118, 130, "athlete"], [390, 118, 140, "sport_event"], [205, 210, 150, "registration", "", "#cfe6ff"], [205, 302, 150, "event_result", "", "#cfe6ff"], [395, 302, 150, "points_setting"]]);
const FAC = ["FTMK", "FTKE", "FTKM", "FTKEK", "FTKIP", "FPTT"], SAF = [["100m Sprint (Men)", ["FTKE", "FTMK", "FTKM"]], ["100m Sprint (Women)", ["FTMK", "FTKM", "FTKE"]], ["Futsal (Men)", ["FTMK", "FTKE", "FTKM"]]], PTS = [10, 7, 5];
const SHOP = [["Shop A", 52], ["Shop B", 55], ["Shop C", 58]];
const CHART = s => { const H = 330, y = v => H - 44 - (v - s) / (60 - s) * (H - 84), st = s > 40 ? 5 : s > 20 ? 10 : 20, tk = [s]; for (let v = Math.ceil((s + .01) / st) * st; v <= 60; v += st) if (y(s) - y(v) > 20) tk.push(v);
  return `<svg class="ch" viewBox="0 0 460 ${H}" role="img" aria-label="Bar chart of customers per day with an axis that starts at ${s}. ${SHOP.map(b => `${b[0]} ${b[1]}`).join(", ")}."><text x="50" y="20" class="t">Customers per day</text>${tk.map(v => `<path d="M50 ${y(v)}H450" stroke="var(--line)"/><text x="42" y="${y(v) + 5}" class="e">${v}</text>`).join("")}${SHOP.map(([n, v], i) => { const x = 92 + i * 128, h = y(s) - y(v); return `<path d="M${x} ${y(s)}v${4 - h}q0-4 4-4h60q4 0 4 4v${h - 4}z" fill="var(--blue)"><title>${n}: ${v}</title></path><text x="${x + 34}" y="${y(v) - 8}" class="v">${v}</text><text x="${x + 34}" y="${H - 18}">${n}</text>` }).join("")}<path d="M50 ${y(s)}H450" stroke="var(--ink)" stroke-width="2.5"/></svg>` };
const DECK = [["01", "title"], ["03", "our solution in four steps"], ["04", "identify, rescue, quantify and gamify"], ["08", "quality and risk"], ["09", "impact and feasibility"], ["11", "closing"]];
const QUAL = [
  ["Good with people", "I know how to talk to customers.", "At ALL IT in Digital Mall, Petaling Jaya, I learned how to communicate with customers and built up my sales skills.", "talk", "experience", "See my work experience"],
  ["Competitive", "I play several sports.", "Football is my main sport, and I also play pickleball, badminton and basketball. I represented my matriculation college in inter-matriculation competition.", "sport", "sports", "See my sports"],
  ["Logical", "I check answers with code.", "I wrote a mole calculator in Java to prove the calculations I was doing in chemistry.", "code", "mole", "Try the mole calculator"],
  ["Team player", "I do my part for the team.", "At UMHackathon 2026 I designed the pitch deck for our four-person team while the others built, tested and filmed Cook.GPT.", "deck", "cookgpt", "See Cook.GPT"],
  ["Consistent", "I set a pattern and keep to it.", "StepPulse detail screens share the same ring, chart style and bottom bar. Learn one screen and you know the rest.", "same", "steppulse", "See StepPulse"],
];


/* ---------- courts, balls, icons and cables ---------- */
const ICON = {
  me: `<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.6 3.6-7 8-7s7.4 2.4 8 7"/>`,
  net: `<ellipse cx="12" cy="8" rx="8.5" ry="3.5"/><path d="M3.5 8v8c0 2 3.8 3.5 8.5 3.5s8.5-1.5 8.5-3.5V8M8 14h8m-2.5-2 2.5 2-2.5 2"/>`,
  flask: `<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>`,
  cup: `<path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10.5h1.5a2.7 2.7 0 0 1 0 5.5H16M8 3v2.5M12 3v2.5"/>`,
  term: `<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="m6.5 9 3.5 3-3.5 3M12.5 15.5h5"/>`,
  pen: `<path d="M4 20l1.2-5L16 4.2a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L9 18.8zM14 6.2 17.8 10"/>`,
  slide: `<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v3M8 21l4-2 4 2M7.5 12.5l3-3.5 2.5 2 3.5-4"/>`,
  bag: `<path d="M4.5 8h15l1 13h-17zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/>`,
  cap: `<path d="M12 4 1.5 9 12 14l10.5-5zM6 11.5V17c2 2 10 2 12 0v-5.5M22 9.5V16"/>`,
  ball: `<circle cx="12" cy="12" r="9.5"/><path d="m12 7.5 4.2 3-1.6 5H9.4l-1.6-5zM12 7.5v-5M16.2 10.5l5-1.5M14.6 15.5l3 4.2M9.4 15.5l-3 4.2M7.8 10.5 2.8 9"/>`,
  chat: `<path d="M3 5h18v12H11l-5 4v-4H3zM7.5 9.5h9M7.5 12.8h5.5"/>`,
  star: `<path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>`,
  lab: `<path d="M3 20h18M3 20V4M5 18C8 5 15 5 19 18"/><circle cx="12" cy="8.3" r="1.8"/>`,
  map: `<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2.5" y="16" width="6" height="5" rx="1"/><rect x="15.5" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5.5 16v-4h13v4"/>`,
  play: `<path d="M7 7h10a5 5 0 0 1 4.8 6.5l-1 3a2.2 2.2 0 0 1-3.8.6L15 15H9l-2 2.1a2.2 2.2 0 0 1-3.8-.6l-1-3A5 5 0 0 1 7 7zM7.5 9.5v3M6 11h3M16.5 11h.01"/>`,
};
Object.assign(ICON, {
  db: `<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>`,
  blocks: `<rect x="7" y="3" width="10" height="7" rx="1"/><rect x="2.5" y="15" width="8" height="6" rx="1"/><rect x="13.5" y="15" width="8" height="6" rx="1"/><path d="M12 10v2.5M6.5 15v-2.5h11V15"/>`,
  bars: `<path d="M3 21h18M6 21v-7h3v7M11 21V9h3v12M16 21V4h3v17"/>`,
});
const icon = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const SURF = { foot: "#17753f", pick: "#1c57a0", bad: "#0b6467", bask: "#ad4a1c" };
const LINES = {
  foot: ["0 0 105 68", `<path d="M0 0H105V68H0ZM52.5 0V68M0 13.84H16.5V54.16H0M0 24.84H5.5V43.16H0M105 13.84H88.5V54.16H105M105 24.84H99.5V43.16H105M16.5 26.69A9.15 9.15 0 0 1 16.5 41.31M88.5 26.69A9.15 9.15 0 0 0 88.5 41.31"/><circle cx="52.5" cy="34" r="9.15"/><circle class="dot" cx="52.5" cy="34" r=".7"/><circle class="dot" cx="11" cy="34" r=".6"/><circle class="dot" cx="94" cy="34" r=".6"/>`],
  pick: ["0 0 44 20", `<path class="zone" d="M15 0H29V20H15Z"/><path d="M0 0H44V20H0ZM15 0V20M29 0V20M0 10H15M29 10H44"/><path class="mesh" d="M22 -.8V20.8"/>`],
  bad: ["0 0 13.4 6.1", `<path d="M0 0H13.4V6.1H0ZM0 .46H13.4M0 5.64H13.4M.76 0V6.1M12.64 0V6.1M4.72 0V6.1M8.68 0V6.1M0 3.05H4.72M8.68 3.05H13.4"/><path class="mesh" d="M6.7 -.2V6.3"/>`],
  bask: ["0 0 28 15", `<path class="zone" d="M0 5.05H5.8V9.95H0ZM28 5.05H22.2V9.95H28Z"/><path d="M0 0H28V15H0ZM14 0V15M0 5.05H5.8V9.95H0M28 5.05H22.2V9.95H28M5.8 5.7A1.8 1.8 0 0 1 5.8 9.3M22.2 5.7A1.8 1.8 0 0 0 22.2 9.3M0 .9H2.99A6.75 6.75 0 0 1 2.99 14.1H0M28 .9H25.01A6.75 6.75 0 0 0 25.01 14.1H28"/><circle cx="14" cy="7.5" r="1.8"/><circle cx="1.575" cy="7.5" r=".3"/><circle cx="26.425" cy="7.5" r=".3"/>`],
};
const court = (k, fit = "slice", label = "") => `<svg class="court" viewBox="${LINES[k][0]}" preserveAspectRatio="xMidYMid ${fit}" ${label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`}>${LINES[k][1]}</svg>`;
const shade = `<ellipse cx="50" cy="97" rx="34" ry="5" fill="#000" opacity=".28"/>`;
const pent = (x, y, r, a) => Array.from({ length: 5 }, (_, i) => { const t = (a + i * 72) * Math.PI / 180; return `${(x + r * Math.sin(t)).toFixed(1)} ${(y - r * Math.cos(t)).toFixed(1)}` }).join("L");
let clipN = 0;
const BALL = {
  foot: () => { const c = "bc" + clipN++; return `<svg class="bl" viewBox="0 0 100 104" aria-hidden="true">${shade}<clipPath id="${c}"><circle cx="50" cy="50" r="44"/></clipPath><circle cx="50" cy="50" r="44" fill="#fff"/><g clip-path="url(#${c})"><path d="M50 98A46 46 0 0 0 96 40C90 66 74 82 30 90z" fill="#c9d3cf"/><path d="M${pent(50, 48, 16, 0)}Z${[0, 72, 144, 216, 288].map(a => { const t = a * Math.PI / 180; return `M${pent(50 + 45 * Math.sin(t), 48 - 45 * Math.cos(t), 15, a + 36)}Z` }).join("")}" fill="#14211b"/><path d="${[0, 72, 144, 216, 288].map(a => { const t = a * Math.PI / 180, S = Math.sin(t), C = Math.cos(t); return `M${50 + 16 * S} ${48 - 16 * C}L${50 + 32 * S} ${48 - 32 * C}` }).join("")}" stroke="#14211b" stroke-width="3"/></g><circle cx="50" cy="50" r="44" fill="none" stroke="#14211b" stroke-width="3"/></svg>` },
  bask: () => `<svg class="bl" viewBox="0 0 100 104" aria-hidden="true">${shade}<circle cx="50" cy="50" r="44" fill="#f0812b"/><path d="M50 94A44 44 0 0 0 94 44C88 70 66 84 28 88z" fill="#cf6114"/><path d="M50 6V94M6 50H94M19 18C38 34 38 66 19 82M81 18C62 34 62 66 81 82" fill="none" stroke="#14211b" stroke-width="3.5"/><circle cx="50" cy="50" r="44" fill="none" stroke="#14211b" stroke-width="3"/></svg>`,
  pick: () => `<svg class="bl" viewBox="0 0 100 104" aria-hidden="true">${shade}<circle cx="50" cy="50" r="44" fill="#dcf03c"/><path d="M50 94A44 44 0 0 0 94 44C88 70 66 84 28 88z" fill="#b3c91c"/><g fill="#5b6a08">${[[50, 48, 7], [28, 38, 6], [72, 38, 6], [36, 66, 6], [64, 66, 6], [50, 22, 5], [16, 58, 4], [84, 58, 4], [50, 83, 5]].map(h => `<circle cx="${h[0]}" cy="${h[1]}" r="${h[2]}"/>`).join("")}</g><circle cx="50" cy="50" r="44" fill="none" stroke="#14211b" stroke-width="3"/></svg>`,
  bad: () => `<svg class="bl" viewBox="0 0 100 104" aria-hidden="true">${shade}<path d="M36 66 12 12Q22 2 32 10 41 0 50 8 59 0 68 10 78 2 88 12L64 66z" fill="#fff" stroke="#14211b" stroke-width="3" stroke-linejoin="round"/><path d="M60 66 74 8 88 12 64 66z" fill="#c9d3cf"/><path d="M41 66 32 10M50 66V8M59 66 68 10M20 30Q50 40 80 30M27 46Q50 54 73 46" fill="none" stroke="#14211b" stroke-width="2.5"/><path d="M33 66h34v10a17 17 0 0 1-34 0z" fill="#f3d9a4" stroke="#14211b" stroke-width="3"/><path d="M33 68h34v7H33z" fill="#ff5a4d" stroke="#14211b" stroke-width="3"/></svg>`,
};
const PORT = `<svg class="port" viewBox="0 0 34 30" aria-hidden="true"><path d="M2 2h30v20h-5v3h-5v3H12v-3H7v-3H2z" fill="#070d0a" stroke="#8b9a92" stroke-width="2"/><path d="M8 4v7M11 4v7M14 4v7M17 4v7M20 4v7M23 4v7M26 4v7" stroke="#e8b93c" stroke-width="1.5"/></svg>`;
const WIRES = ["#ffd024", "#ff5a4d", "#5fc3ff", "#ffffff"];

/* the starting eleven: id, name, icon, text, page, across and down in percent */
const SQUAD = [
  ["kmns", "KMNS", "flask", "Where I started: matriculation in Negeri Sembilan, finished with a PNGK of 3.75.", "education", 7, 50],
  ["java", "Java", "cup", "I wrote a mole calculator in Java to check my chemistry answers.", "mole", 29, 11],
  ["python", "Python", "term", "I made Guess the Number on my own for a UKM entry requirement.", "game", 27, 37],
  ["figma", "Figma", "pen", "I designed all seven screens of StepPulse, a health app.", "steppulse", 27, 64],
  ["canva", "Canva", "slide", "I made the pitch deck for Cook.GPT at UMHackathon 2026.", "cookgpt", 29, 90],
  ["net", "Networks", "net", "I connect separate VLANs through one router. This is what I study.", "vlan", 55, 17],
  ["me", "Kingston", "me", "Computer networking student, coder and footballer.", "about", 54, 50],
  ["allit", "ALL IT", "bag", "I served customers and sold technology at Digital Mall, Petaling Jaya.", "experience", 55, 84],
  ["utem", "UTeM", "cap", "I am studying Computer Networking here.", "education", 86, 15],
  ["sport", "Sports", "ball", "Football first, then pickleball, badminton and basketball.", "sports", 89, 50],
  ["hello", "Say hello", "chat", "Call, email or send me a message.", "contact", 86, 86],
];
const LINKS = [["kmns", "java"], ["kmns", "python"], ["kmns", "figma"], ["kmns", "canva"], ["java", "net"], ["python", "me"], ["figma", "me"], ["canva", "allit"], ["net", "me"], ["allit", "me"], ["net", "utem"], ["me", "sport"], ["allit", "hello"]];
const SPORTS = {
  foot: ["Football", "My main sport.", [["Players", "11 on each side"], ["Playing area", "Usually 105 × 68 m"], ["Played with", "A ball and two goals"], ["Like a network", "A pass goes to the next free player, the way a router sends a packet to the next hop."]]],
  pick: ["Pickleball", "Quick hands and short rallies.", [["Players", "One or two on each side"], ["Playing area", "13.4 × 6.1 m, the same as badminton doubles"], ["Played with", "Solid paddles and a plastic ball with holes"], ["Like a network", "Each fast exchange is a request and a reply, like a ping."]]],
  bad: ["Badminton", "Speed, reach and control.", [["Players", "One or two on each side"], ["Playing area", "13.4 × 6.1 m for doubles"], ["Played with", "Rackets and a shuttlecock"], ["Like a network", "Doubles partners cover for each other, like two links to the same place."]]],
  bask: ["Basketball", "Five players, one plan.", [["Players", "Five on each side"], ["Playing area", "28 × 15 m"], ["Played with", "A ball and two hoops"], ["Like a network", "Everyone shares one ball and has to take turns, like devices sharing a channel."]]],
};
let sport = "foot", cur = "home";
/* surface, badge and cable colour of each page header */
const LOOK = { about: ["foot", "me", 0], education: ["pick", "cap", 0], experience: ["bask", "bag", 2], work: ["foot", "star", 1], cookgpt: ["bask", "slide", 0], game: ["pick", "play", 1], workshop: ["foot", "db", 1], oop: ["pick", "blocks", 0], gvcm: ["bask", "bars", 2], vlan: ["bad", "net", 0], mole: ["pick", "flask", 1], steppulse: ["bad", "pen", 1], lab: ["bask", "lab", 2], sports: ["foot", "ball", 0], qualities: ["bad", "star", 0], contact: ["pick", "chat", 1], design: ["foot", "map", 2] };

/* ---------- pages ---------- */
const intro = (h, p, kid) => { const [k, ic, w] = LOOK[cur]; return `<section class="band intro s-${k}">${court(k)}<svg class="lead-in" viewBox="0 0 420 260" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><path d="M150 130C260 130 230 226 330 214S390 120 430 110" stroke="#0a120e" stroke-opacity=".35" stroke-width="13" transform="translate(4 9)"/><path d="M150 130C260 130 230 226 330 214S390 120 430 110" stroke="${WIRES[w]}" stroke-width="11"/></svg><span class="badge">${icon(ic)}</span><div>${kid ? `<nav class="crumb" aria-label="Breadcrumb"><a href="#work">Work</a> / ${h}</nav>` : ""}<h1 tabindex="-1">${h}</h1><p class="lead"><span>${p}</span></p></div></section>` };
const shots = (...n) => n.map(s => `<img src="img/${s}.png" alt="StepPulse ${SCREENS[s][0].toLowerCase()} screen" width="288" height="628">`).join("");
const num = (id, l, v, x = "") => `<div><label for="${id}">${l}</label><input type="text" inputmode="decimal" id="${id}" value="${v}" autocomplete="off" ${x}></div>`;
const range = (id, l, v, a, b, u) => `<div><label for="${id}">${l} <output id="${id}o"></output></label><input type="range" id="${id}" min="${a}" max="${b}" value="${v}" data-u="${u}"></div>`;

const PAGES = {
home: ["Home", () => `
<section class="kick s-foot">${court("foot")}<div class="hero">
  <div class="ht"><h1 tabindex="-1">${esc(ME.name)}</h1>
    <p class="lead">I study computer networking at UTeM. I write code, connect networks and play sport.</p>
    <div class="row"><a class="btn" href="#work">See my work</a><a class="btn alt" href="#contact">Contact me</a></div></div>
  <div class="hb"><div class="pitch" id="pitch" role="group" aria-label="Eleven players joined by network cables. Choose one to pass the ball to it. Arrow keys move it.">
    <svg id="cab" aria-hidden="true"></svg>
    ${SQUAD.map(n => `<button class="pl${n[0] === "me" ? " cap" : ""}" data-n="${n[0]}" aria-pressed="false"><i>${n[0] === "me" ? `<img src="${esc(ME.photo)}" alt="" draggable="false">` : icon(n[2])}</i><span>${n[1]}</span></button>`).join("")}
    <span id="fb" aria-hidden="true">${BALL.foot()}</span></div>
    <div class="hint"><span>Tap a player to pass the ball. Drag to change the formation.</span><span class="kit"><span>Kit</span><span class="sw" id="sw"></span><button class="link" id="reset">Reset</button></span></div></div>
  <div class="hs1" aria-live="polite"><p id="hop"></p><h2 id="hn"></h2><p id="hd"></p><a class="btn" id="hl" href="#about">Open page</a></div>
</div></section>
<section class="courts" aria-label="Sports I play">${Object.keys(SPORTS).map(k => `<a class="s-${k}" href="#sports" data-sp="${k}">${court(k)}${BALL[k]()}<b>${SPORTS[k][0]}</b><span>${SPORTS[k][1]}</span></a>`).join("")}</section>
<section class="band"><div class="two">
  <div>${NET(false)}</div>
  <div><h2>Networks that talk to each other</h2><p class="lead">Two VLANs cannot reach each other until a router joins them. Send a ping and watch it cross.</p><div class="row"><button class="btn" id="ping">Send ping</button><a class="btn alt" href="#vlan">See each step</a></div><p id="pong" role="status">PC-A is in VLAN 10. PC-B is in VLAN 20.</p></div>
</div></section>
<section class="band rack"><div><h2>Get to know me</h2><div class="ports">${[["education", "Education", "UTeM and matriculation at KMNS"], ["experience", "Experience", "Working at ALL IT"], ["qualities", "Qualities", "What I am like to work with"], ["design", "Design notes", "The HCI thinking behind this site"]].map((x, i) => `<a href="#${x[0]}" style="--w:${WIRES[i]}">${PORT}<u></u><span class="pc1"><b>${x[1]}</b><span>${x[2]}</span></span></a>`).join("")}</div></div></section>`],

about: ["About", () => intro("About me", "I am a networking student who writes code, plays sport and has worked with customers.") + `
<section class="band"><div class="two topal ab"><div class="photo"><img src="${esc(ME.photo)}" alt="Portrait of ${esc(ME.name)}"></div>
  <div><h2 style="margin-bottom:22px">Personal details</h2>${facts([["Name", esc(ME.name)], ["Studying", esc(ME.programme)], ["University", esc(ME.university)], ["Before that", "Matriculation at KMNS, PNGK 3.75"], ["Worked at", "ALL IT, Digital Mall, Petaling Jaya"], ["Sport", "Football, pickleball, badminton and basketball"], ["GitHub", web(ME.github)], ["Languages", esc(ME.languages)], ["Based in", esc(ME.location)], ["Available", esc(ME.available)], ["Phone", tel()], ["Email", mail()]])}
  <div class="row"><a class="btn" href="#contact">Contact me</a><a class="btn alt" href="#sports">My sports</a></div></div>
</div></section>
<section class="band rack"><div><h2>My season so far</h2><ol class="flow">${[["Matriculation", "KMNS, batch 2024/2025. Finished with a PNGK of 3.75."], ["ALL IT", "About May to August 2025. Sales and customer service in Digital Mall."], ["Guess the Number", "June 2025. A Python game for a UKM entry requirement."], ["UMHackathon", "April 2026. Pitch deck for Cook.GPT, in a team of four."], ["StepPulse", "Semester I 2026/2027 at UTeM. A health app designed in Figma."]].map(x => `<li><b>${x[0]}</b><p>${x[1]}</p></li>`).join("")}</ol></div></section>`],

education: ["Education", () => intro("Academic history", "From matriculation science to a networking degree.") + `
<section class="band"><ol class="time">${SCHOOLS.map(s => `<li><div><p class="st">${esc(s.stage)}</p><p class="small">${esc(s.years || s.now)}</p>${s.big ? `<p class="gpa">${s.big}</p><p class="small">${s.bigLabel}</p>` : ""}</div><div><h2>${esc(s.place)}</h2><p class="c">${esc(s.course)}</p><h3 class="sbt">Subjects and what I can show</h3><ul class="subs">${s.subjects.map(x => `<li><b>${x[0]}</b><a href="#${x[2]}">${x[1]}</a></li>`).join("")}</ul></div></li>`).join("")}</ol></section>`],

experience: ["Experience", () => intro("Work experience", "Learning on the shop floor, with real customers.") + `
<section class="band"><div class="two"><div><h2>${JOB.company}</h2><p class="lead">${JOB.place}</p>${JOB.years ? `<p class="small">${esc(JOB.years)}</p>` : ""}<p style="margin-top:18px">After matriculation I worked at ALL IT, a technology shop in Digital Mall. It taught me things a classroom does not, like how to communicate with customers and how to sell.</p></div><div class="panel">${ART.talk}</div></div>
<div style="margin-top:clamp(40px,5vw,64px)"><h2>What I learned</h2></div><ul class="reasons">${JOB.learned.map(l => `<li><h3>${l[0]}</h3><p>${l[1]}</p></li>`).join("")}</ul></section>
<section class="band tint"><div class="two"><h2>Why it matters for networking</h2><div><p>A network is there for the people who use it. Being able to talk to them clearly makes it easier to find out what is wrong and explain the fix.</p><div class="row"><a class="btn" href="#vlan">See my networking work</a></div></div></div></section>`],

work: ["Work", () => intro("Work", "Projects from university, matriculation and outside class, plus small practice demos you can use right here.") + `
<section class="band"><div class="filters" role="group" aria-label="Filter work">${[["all", "All work"], ["uni", "University"], ["mat", "Matriculation"], ["hack", "Outside class"], ["demo", "Practice demos"]].map(([k, t], i) => `<button class="chip" data-f="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
<div class="works" aria-live="polite">
<a class="wk big s-pick" data-k="hack" href="#cookgpt"><div class="tx"><h2>Cook.GPT</h2><p>A prototype that turns a fridge photo into meal ideas. I designed the pitch deck for our team of four.</p><p class="meta">Team project, UMHackathon 2026</p><p class="row"><span class="btn">See the project</span></p></div><div class="dk"><img src="img/deck-03.jpg" alt="Cook.GPT slide showing the solution in four steps"></div></a>
<a class="wk big ukm s-bask" data-k="hack" href="#game"><div class="tx"><h2>Guess the Number</h2><p>A Python game I made alone to meet an entry requirement for UKM.</p><p class="meta">Solo project, June 2025</p><p class="row"><span class="btn">Play the game</span></p></div><div class="dk"><img src="img/game-win.jpg" alt="Guess the Number game after a win" width="900" height="990"></div></a>
<a class="wk big saf s-foot" data-k="uni" href="#workshop"><div class="tx"><h2>SAFEMS</h2><p>A C++ and MySQL system that manages a sports event between faculties and works out the champion.</p><p class="meta">Workshop I, UTeM</p><p class="row"><span class="btn">See the project</span></p></div><div class="dk"><div class="pp2">${TABLES()}</div></div></a>
<a class="wk w3" data-k="uni" href="#oop"><div class="pic">${CLASSES()}</div><div class="tx"><h2>OOP in Java</h2><p>Six classes that work out member discounts in a shop.</p><p class="meta">Object Oriented Programming, UTeM</p></div></a>
<a class="wk w3" data-k="uni" href="#gvcm"><div class="pic">${CHART(45)}</div><div class="tx"><h2>Honest charts</h2><p>Spotting charts that mislead, and redrawing one properly.</p><p class="meta">Graphic Visualization and Computational Modelling, UTeM</p></div></a>
<a class="wk w3" data-k="uni" href="#vlan"><div class="pic">${NET(false).replace('id="pk"', "")}</div><div class="tx"><h2>Inter-VLAN routing</h2><p>Joining two separate networks through one router.</p><p class="meta">Local Area Network, UTeM</p></div></a>
<a class="wk w3" data-k="mat" href="#mole"><div class="pic">${MOL}</div><div class="tx"><h2>Mole calculator</h2><p>A Java program that proves chemistry calculations.</p><p class="meta">Chemistry, Java</p></div></a>
<a class="wk w3" data-k="uni" href="#steppulse"><div class="pic"><div class="phones">${shots("steps", "dashboard", "calories")}</div></div><div class="tx"><h2>StepPulse</h2><p>A seven-screen health app I designed in Figma.</p><p class="meta">Group project, Human Computer Interaction, UTeM</p></div></a>
<a class="wk w3" data-k="demo" href="#lab"><div class="pic">${ARC}</div><div class="tx"><h2>Practice lab</h2><p>Four working demos: subnets, projectile motion, quadratics and writing.</p><p class="meta">Practice demos made for this portfolio</p></div></a>
</div></section>`],

cookgpt: ["Cook.GPT", () => intro("Cook.GPT", "A hackathon prototype that turns a photo of your fridge into Malaysian meal ideas, so less food and money go to waste.", 1) + `
<section class="band"><div class="two topal"><div><h2>The problem</h2><p class="lead">Food gets forgotten in the fridge until it expires, and the money spent on it goes too.</p><ul class="ticks"><li>Many kitchen apps ask people to type in every ingredient, so they give up.</li><li>Ordinary recipes often need more shopping, which defeats the purpose of saving.</li><li>Turning a few mismatched ingredients into a meal takes cooking experience.</li></ul></div>
<div><h2 style="margin-bottom:20px">About the project</h2>${facts([["Event", "UMHackathon 2026"], ["Theme", "AI for economic empowerment and decision intelligence"], ["Team", "KuliahF3, four people"], ["My role", "Strategic designer, pitch deck"], ["When", "April 2026"], ["Code", `<a href="https://github.com/HowardWoon/Kuliah-F3---UM-Hackathon-2026" target="_blank" rel="noopener">Team repository and credits</a>`]])}</div></div></section>
<section class="band tint"><div><h2>How it works</h2><ol class="flow">${[["Snap", "Take a photo of the fridge or pantry."], ["Identify", "The AI model lists each ingredient, including local ones like cili padi."], ["Value", "Each item gets a price in ringgit and a label: urgent, soon or OK."], ["Rescue", "The app ranks two or three meals that use the most urgent food first, and swaps what is missing."], ["Track", "Cooking a meal adds to the money saved and earns points."]].map(x => `<li><b>${x[0]}</b><p>${x[1]}</p></li>`).join("")}</ol></div></section>
<section class="band"><div><h2>Inside the app</h2><ul class="shots">${[["scan", "Scan", "Progress stays visible while the photo is checked."], ["report", "Decision report", "Meals ranked by what they save, with a reason."], ["recipe", "Recipe", "What you have, what is missing and each step."], ["inventory", "Inventory", "Every item with its urgency and value."]].map(x => `<li><img src="img/cook-${x[0]}.jpg" alt="Cook.GPT ${x[1].toLowerCase()} screen" width="585" height="1266"><b>${x[1]}</b><p>${x[2]}</p></li>`).join("")}</ul><p class="small" style="margin-top:22px">App built by my teammates. The version in the repository runs in demo mode, so these screens show prepared sample results instead of a live AI answer.</p></div></section>
<section class="band" style="padding-top:0"><div><div class="cfh"><h2>The pitch deck I made</h2><div class="pv"><button class="chip" id="dp">Previous</button><button class="chip" id="dn">Next</button></div></div>
<ul class="deck" id="deck" tabindex="0" aria-label="Pitch deck slides">${DECK.map(d => `<li><img src="img/deck-${d[0]}.jpg" alt="Slide: ${d[1]}" width="1280" height="720"></li>`).join("")}</ul><p class="small" id="dk" role="status"></p><p style="max-width:68ch;margin-top:16px">I designed the slides in Canva for our team to present Cook.GPT. They move from the problem to the solution, then cover the technology, testing, impact and what comes next. My teammates built the app, wrote the documents and produced the video and live demo.</p></div></section>
<section class="band tint"><div class="two topal"><div><h2>The technology</h2><p class="lead">What the team chose, and what each part is for.</p></div>${facts([["React and Vite", "The app screens, made for phones first"], ["Tailwind CSS", "Styling"], ["Z.AI GLM-5.1", "The AI model planned for reading photos and writing recipes"], ["Firebase", "Hosting, with Firestore as the planned database"], ["GitHub", "Sharing and tracking the team's code"]])}</div></section>`],

game: ["Guess the Number", () => intro("Guess the Number", "Find the secret number between 1 and 100 in ten tries. I made this game alone to meet an entry requirement for UKM.", 1) + `
<section class="band"><div class="two topal"><div><h2>Play it</h2><form id="gf" class="fields" style="margin-top:20px"><div><label for="gn">Your guess, 1 to 100</label><input type="text" inputmode="numeric" id="gn" autocomplete="off"><p class="err" id="ge" role="alert"></p></div><div class="row" style="margin:0"><button class="btn" id="gs">Guess</button><button type="button" class="btn alt" id="gc">Let the computer guess</button><button type="button" class="link" id="gr">New game</button></div></form>
<div class="heat" aria-hidden="true"><i id="gh"></i></div><div class="heatl" aria-hidden="true"><span>Very cold</span><span>Extremely close</span></div></div>
<div class="panel wide"><p class="ans" id="ga" style="margin:0"></p><p id="gm" role="status" style="min-height:52px"></p><ol class="log" id="gl"></ol></div></div><p class="small" style="margin-top:26px">Web version made for this portfolio, using the same rules. The original below is written in Python.</p></section>
<section class="band tint"><div><h2>The original game</h2><ul class="gshots">${[["play", "Every wrong guess gets hints", "Too high or too low, how warm it is, odd or even, and a small range."], ["win", "Winning ends the round", "The game shows the number and offers another round."], ["computer", "The computer can play", "It guesses inside a range that shrinks. The leaderboard keeps the best scores."]].map(x => `<li><img src="img/game-${x[0]}.jpg" alt="Screenshot: ${x[1].toLowerCase()}" width="900" height="990"><b>${x[1]}</b><p>${x[2]}</p></li>`).join("")}</ul></div></section>
<section class="band"><div class="two topal"><div><h2 style="margin-bottom:20px">About the project</h2>${facts([["Type", "Solo project"], ["My role", "Developer of every part"], ["Purpose", "Entry requirement for UKM, together with a video about my background"], ["When", "June 2025"], ["Written in", "Python"], ["Built with", "Streamlit for the screens, pandas for the leaderboard"]])}</div>
<div><h2 style="margin-bottom:20px">A piece of the code</h2><pre>if ai_mode:
    if guess &lt; secret:
        st.session_state.ai_low = max(
            st.session_state.ai_low, guess + 1)
    else:
        st.session_state.ai_high = min(
            st.session_state.ai_high, guess - 1)</pre><p style="margin-top:16px">After each wrong guess, the computer throws away every number that can no longer be right. The range gets smaller, so the next guess has a better chance.</p></div></div></section>`],

workshop: ["Workshop I", () => intro("Workshop&nbsp;I: SAFEMS", "A C++ and MySQL system that runs a university sports event, from registration to the final standings.", 1) + `
<section class="band"><div class="two topal"><div><h2>The problem</h2><p class="lead">Sukan Antara Fakulti is the sports event between faculties at UTeM. It is run with online forms, spreadsheets and WhatsApp.</p><ul class="ticks"><li>Two events can be booked at the same place and time.</li><li>An athlete can be registered twice, or for the wrong category.</li><li>Points are added by hand, so mistakes are easy to make.</li></ul></div>
<div><h2 style="margin-bottom:20px">About the project</h2>${facts([["Full name", "Sukan Antara Fakulti Event Management System"], ["Subject", "Workshop I, UTeM"], ["Built with", "C++17 in Visual Studio 2022"], ["Database", "MySQL in XAMPP, eight tables"], ["Users", "Administrator and Team Manager"], ["Modules", "Login, faculty and athletes, scheduling, registration, results, reports"], ["Rules", "44 business rules, each one traced to the code"]])}</div></div></section>
<section class="band tint"><div class="two topal"><div><h2>Work out the champion</h2><p style="margin:12px 0 20px">Choose who came first, second and third. The points are 10, 7 and 5. A tie is broken by gold medals, then silver.</p>
<div class="evs">${SAF.map((e, i) => `<fieldset><legend>${e[0]}</legend>${["1st", "2nd", "3rd"].map((p, j) => `<div><label for="e${i}${j}">${p}</label><select id="e${i}${j}">${FAC.map(f => `<option${f === e[1][j] ? " selected" : ""}>${f}</option>`).join("")}</select></div>`).join("")}</fieldset>`).join("")}</div><p class="err" id="ee" role="alert"></p><div class="row"><button class="btn alt" id="er">Reset results</button></div></div>
<div class="panel wide"><div id="eo" aria-live="polite"></div><p class="small">This web version uses sample results and was made for this portfolio. SAFEMS itself is a console program.</p></div></div></section>
<section class="band"><div class="two"><div>${TABLES()}</div><div><h2>Eight tables, no repeats</h2><p class="lead">I normalised the data to third normal form, so each fact is stored in one place.</p><p style="margin-top:16px">Registration sits in the middle because one athlete can join many events, and one event has many athletes.</p></div></div></section>
<section class="band rack"><div class="two"><div><h2>It stops mistakes early</h2><p class="lead">When a booking clashes, SAFEMS explains why and saves nothing.</p></div><pre class="con">Venue : Sports Hall A
Start : 11:00
End   : 13:00

[!] Venue clash: Sports Hall A is already booked
    for "Badminton Singles (Men)"
    from 10:00 to 12:00.
[!] Event not saved. Please choose another
    venue or time.</pre></div></section>
<section class="band"><ul class="reasons" style="margin-top:0!important"><li><h3>All or nothing</h3><p>Results are saved in one transaction. If one line fails, the whole event is undone.</p></li><li><h3>Always up to date</h3><p>Points and ranks are never stored. The program works them out from the results every time.</p></li><li><h3>Safer logins</h3><p>Passwords are stored as SHA-256 hashes, and a user gets three tries before returning to the menu.</p></li></ul></section>`],

oop: ["OOP in Java", () => intro("Object Oriented Programming", "I practised OOP in Java by working through BubbleWare, a lab exercise about a shop with member discounts.", 1) + `
<section class="band"><div class="two"><div>${CLASSES()}</div><div><h2>Six classes, one job each</h2><p class="lead">The controller acts as the cashier. It asks the customer for their membership and items, then works out the price.</p><p style="margin-top:16px">I learned to read a UML diagram like this one and turn every box into a Java class.</p></div></div></section>
<section class="band tint"><div class="two topal"><div><h2>Be the customer</h2><p style="margin:12px 0 18px">Two lunchboxes cost RM 90 and two tumblers cost RM 45. You pay with RM 200.</p><div class="fields"><button class="tog" id="om" role="switch" aria-checked="true"><i></i>Member</button>${range("oy", "Years as a member", 2, 0, 15, " years")}</div><p class="small" style="margin-top:18px">This web version follows the discount table from the lab. It was made for this portfolio.</p></div>
<div class="panel wide"><div id="oo" aria-live="polite"></div></div></div></section>
<section class="band"><div class="two topal"><div><h2>The rule in Java</h2><p class="lead">First ask if the customer is a member. Only then look at the years.</p><p style="margin-top:16px">The order matters. Someone who is not a member pays full price, even with 15 years typed in.</p><p class="small" style="margin-top:18px">Example code from my study notes.</p></div><pre>int discount = 0;
if (customer.isMembership()) {
    int year = customer.getYear();
    if (year &lt; 5) {
        discount = 10;
    } else if (year &lt;= 10) {
        discount = 20;
    } else {
        discount = 30;
    }
}
return total * (100 - discount) / 100.0;</pre></div></section>
<section class="band" style="padding-top:0"><div><h2>What I practised</h2></div><ul class="reasons"><li><h3>Encapsulation</h3><p>Fields are private. Other classes use getters and setters, so nothing is changed by accident.</p></li><li><h3>Inheritance</h3><p>Customer extends Membership, so it gets the member status and years without writing them again.</p></li><li><h3>Model, view, controller</h3><p>Data, decisions and output live in separate packages, which makes the code easier to change.</p></li></ul></section>`],

gvcm: ["GVCM", () => intro("GVCM", "Graphic Visualization and Computational Modelling. I learned to tell a good chart from one that misleads.", 1) + `
<section class="band"><div class="two"><div><h2>Bend the truth</h2><p style="margin:12px 0 18px">Move the start of the axis and watch the bars. The numbers never change, but the story does.</p><div class="fields">${range("ga1", "Axis starts at", 45, 0, 50, "")}</div><div class="row"><button class="btn" id="gz">Start at zero</button></div><div id="gv" style="margin-top:24px" aria-live="polite"></div><p class="small" style="margin-top:14px">Sample numbers, made for this portfolio.</p></div><div class="plot line" id="gp"></div></div></section>
<section class="band tint"><div><h2>Good, bad or misleading</h2><p class="lead">In the labs I judged charts that had really been published, and explained what was wrong with each.</p>
<ul class="prin jud">${[["Good", "A jobs chart with each line named at its end, so you do not need a key."], ["Bad", "A chart with 51 colours. Nobody can match that many colours to a key."], ["Misleading", "Income bars that start at $50,000, so small gaps look huge."], ["Misleading", "A pie chart whose slices add up to 193%."], ["Misleading", "Daily cases with the dates out of order, so the numbers seem to fall."], ["Misleading", "A chart of gun deaths drawn upside down, so a rise looks like a drop."]].map(x => `<li><h3><span class="jd j${x[0][0]}">${x[0]}</span></h3><p>${x[1]}</p></li>`).join("")}</ul></div></section>
<section class="band"><div class="two topal"><div><h2>How I fixed one</h2><p class="lead">For Lab 1 I redrew the upside-down chart so that it tells the truth.</p></div><ul class="ticks" style="margin-top:0"><li>Zero sits at the bottom, so up means more.</li><li>One clear line replaces the filled shape.</li><li>The title says what is counted: firearm murders per year.</li><li>A dashed line marks 2005, when the law changed.</li></ul></div></section>`],

vlan: ["Inter-VLAN routing", () => intro("Inter-VLAN routing", "VLANs split one switch into separate networks. A router lets those networks talk to each other.", 1) + `
<section class="band"><div class="two lab1"><div>${NET()}</div><div><h2>Send a ping</h2><p style="margin:12px 0 18px">PC-A is in VLAN 10 and PC-B is in VLAN 20. Turn something off and see where the ping stops.</p>
<div class="sws"><button class="tog" id="tr" role="switch" aria-checked="true"><i></i>Trunk link between S1 and R1</button><button class="tog" id="ro" role="switch" aria-checked="true"><i></i>VLAN 20 gateway on R1</button></div>
<button class="btn" id="pgo">Ping PC-B from PC-A</button><ol class="steps" id="st"></ol><p class="res" id="rs" role="status"></p></div></div></section>
<section class="band tint"><div><h2>Example configuration</h2><p class="lead">The settings behind the network above, in Cisco IOS commands.</p><div class="cfg"><div><div class="cfh"><h3>Router R1</h3><button class="chip" data-cp="c1">Copy</button></div><pre id="c1">interface g0/0
 no shutdown
interface g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
interface g0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0</pre></div><div><div class="cfh"><h3>Switch S1</h3><button class="chip" data-cp="c2">Copy</button></div><pre id="c2">vlan 10
vlan 20
interface fa0/1
 switchport mode access
 switchport access vlan 10
interface fa0/2
 switchport mode access
 switchport access vlan 20
interface g0/1
 switchport mode trunk</pre></div></div><p class="small" style="margin-top:18px">This network and its addresses are an illustration made for this portfolio, not a copy of my lab work.</p></div></section>
<section class="band"><div class="two topal"><div><h2>Our group LAN project</h2><p class="lead">In class my group is building a company network in GNS3, with one router, three switches and a Debian server.</p><p style="margin-top:16px">The server gives out addresses, turns names into addresses and hosts a small website that staff can open.</p></div>${facts([["Student", "VLAN 10, room for 500 devices"], ["Staff", "VLAN 20, room for 100 devices"], ["IT", "VLAN 30, room for 30 devices"], ["Management", "VLAN 99, for the switches"], ["Services", "DHCP, DNS, web (Apache) and TFTP backup"], ["Protection", "Port security and a spare link with spanning tree"]])}</div></section>
<section class="band" style="padding-top:0"><ul class="reasons" style="margin-top:0!important"><li><h3>Why use VLANs</h3><p>They keep groups apart on the same switch, so traffic stays where it belongs.</p></li><li><h3>Why use a trunk</h3><p>One cable carries both VLANs. A tag on each frame says which VLAN it came from.</p></li><li><h3>Why use a router</h3><p>Each VLAN is its own network, so moving between them needs a gateway in each one.</p></li></ul></section>`],

mole: ["Mole calculator", () => intro("Mole calculator", "I wrote a mole calculator in Java to prove my chemistry calculations. This web version shows the idea.", 1) + `
<section class="band"><div class="two topal"><div><h2 style="margin-bottom:20px">Try it</h2><div class="fields"><div><label for="mf">Chemical formula</label><input type="text" id="mf" value="H2O" autocomplete="off" spellcheck="false"></div>
<div class="filters" id="mp" role="group" aria-label="Example formulas" style="margin:0!important">${["H2O", "NaCl", "CO2", "C6H12O6", "Ca(OH)2", "CuSO4.5H2O"].map(f => `<button class="chip" data-m="${f}">${f.replace(/(?<=[A-Za-z)])(\d+)/g, "<sub>$1</sub>").replace(".", "·")}</button>`).join("")}</div>
<div><label for="mk">I know the</label><select id="mk"><option value="g">Mass in grams</option><option value="n">Amount in moles</option></select></div>${num("mv", "Value", "36.03")}<p class="err" id="me" role="alert"></p></div></div>
<div class="panel wide"><div id="mo" aria-live="polite"></div></div></div><p class="small" style="margin-top:26px">Web demo made for this portfolio. The original program is written in Java.</p></section>
<section class="band tint"><div class="two"><div class="mol">${MOL}</div><div><h2>How the calculation works</h2><p class="lead">Moles = mass ÷ molar mass</p><p style="margin-top:14px">Add up the mass of every atom in the formula to get the molar mass. Divide the mass of your sample by it, and you have the number of moles. One mole always holds 6.022 × 10<sup>23</sup> particles.</p></div></div></section>`],

steppulse: ["StepPulse", () => intro("StepPulse", "A daily health companion that shows steps, heart rate, stress and calories without making people work to understand them.", 1) + `
<section class="band"><div class="demo"><div class="dev"><div class="scr" id="scr"></div></div>
  <div><h2>Try the prototype</h2><p style="margin:12px 0 26px">Tap the phone like a real app. Start with Login.</p><div class="note" aria-live="polite"><h3 id="sn"></h3><p id="sd"></p></div><div class="row"><button class="btn alt" id="hot" aria-pressed="false">Show tap areas</button><button class="btn alt" id="again">Start again</button></div></div></div></section>
<section class="band tint"><div class="two"><div><h2>Watch the walkthrough</h2><p class="lead">A short video of all seven screens, in the order a new user meets them. It has captions and no sound.</p></div>
  <video controls playsinline preload="none" poster="img/poster.jpg" aria-label="StepPulse walkthrough video"><source src="img/walkthrough.mp4" type="video/mp4"></video></div></section>
<section class="band"><div><h2>All seven screens</h2><ul class="strip">${Object.keys(SCREENS).map(k => `<li><button data-s="${k}" aria-label="Show ${SCREENS[k][0]} in the prototype"><img src="img/${k}.png" alt="" width="288" height="628"></button><span>${SCREENS[k][0]}</span></li>`).join("")}</ul></div></section>
<section class="band" style="padding-top:0"><div class="two topal"><div><h2 style="margin-bottom:20px">About the project</h2><dl class="facts">${[["Type", "Group project"], ["Course", "BITM 2313 Human Computer Interaction"], ["When", "Semester I 2026/2027"], ["Made with", "Figma"], ["Stage", "Greyscale wireframes"], ["My role", "UI designer"]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>
<div><h2 style="margin-bottom:20px">My role</h2><p style="margin-bottom:26px">I was in charge of the design in Figma. That covered all seven screens, from Login and the Dashboard to User Profile, Steps, Heart Rate, Stress Level and Calories Burnt, with the rings, charts and bottom menu shared between them.</p><h2 style="margin-bottom:20px">The idea</h2><p>Health apps often show a lot of numbers at once. StepPulse starts with one simple overview, then lets people open steps, heart rate, stress or calories only when they want more.</p><p style="margin-top:14px">The screens are greyscale wireframes, which keeps attention on layout, order and wording.</p></div></div>
<ul class="reasons"><li><h3>See progress first</h3><p>Rings show how far along you are before you read a number.</p></li><li><h3>Same place, every time</h3><p>Home, Activity, Wellness and Profile stay at the bottom, within reach of a thumb.</p></li><li><h3>Detail on request</h3><p>The dashboard stays short because each card opens its own page.</p></li></ul></section>`],


lab: ["Practice lab", () => intro("Practice lab", "Four small demos that match subjects from my studies. Change the values and watch the answer move.", 1) + `
<section class="band"><div class="two topal"><div><h2>Subnet calculator</h2><p class="tag">Networking</p><div class="fields">${num("ip", "IPv4 address", "192.168.10.77", 'spellcheck="false"')}${range("px", "Prefix length", 26, 0, 32, "/")}<p class="err" id="ipe" role="alert"></p></div></div><div id="ipo"></div></div></section>
<section class="band tint"><div class="two topal"><div><h2>Projectile motion</h2><p class="tag">Physics</p><div class="fields">${range("ps", "Launch speed", 20, 5, 30, " m/s")}${range("pa", "Launch angle", 45, 10, 80, "°")}</div><div id="po" style="margin-top:22px"></div></div><div class="plot" id="pp"></div></div></section>
<section class="band"><div class="two topal"><div><h2>Quadratic grapher</h2><p class="tag">Mathematics</p><div class="fields abc">${num("qa", "a", "1")}${num("qb", "b", "-2")}${num("qc", "c", "-3")}</div><div id="qo" style="margin-top:22px" aria-live="polite"></div></div><div class="plot line" id="qp2"></div></div></section>
<section class="band tint"><div class="two topal"><div><h2>Writing checker</h2><p class="tag">English</p><div class="fields"><div><label for="wt">Your text</label><textarea id="wt">A good report is easy to read. Short sentences help the reader follow each point. When a sentence keeps going and adds more and more ideas without stopping, the reader can lose the main point before reaching the end.</textarea></div></div></div><div id="wo"></div></div><p class="small" style="margin-top:26px">All four are practice demos made for this portfolio. Projectile motion ignores air resistance and uses g = 9.81 m/s².</p></section>`],

sports: ["Sports", () => intro("Sports", "Football is my main sport. I also play pickleball, badminton and basketball.") + `
<section class="band"><div><div class="filters pick" role="group" aria-label="Choose a sport">${Object.keys(SPORTS).map(k => `<button class="chip" data-sp="${k}" aria-pressed="false">${BALL[k]()}${SPORTS[k][0]}</button>`).join("")}</div>
<div class="arena"><div id="ar"></div><div aria-live="polite"><h2 id="an"></h2><p class="lead" id="al" style="margin-bottom:22px"></p><div id="af"></div></div></div></div></section>
<section class="band s-foot pen"><div class="two topal"><div><h2>Take a penalty</h2><p class="lead">You have five shots. Pick a spot. The keeper guesses left, middle or right.</p><p class="ans" id="ps1" style="margin:26px 0 6px">0 goals</p><p id="pm" role="status">Five shots left.</p><ul class="dots" id="pd" aria-hidden="true"></ul><div class="row"><button class="btn" id="pr">New round</button></div></div>
<div class="goal" id="goal"><svg viewBox="0 0 600 380" aria-hidden="true"><path d="M0 268H600V380H0Z" fill="#12653a"/><path d="M0 268H600M70 268 20 380M530 268 580 380" stroke="#fff" stroke-width="4" fill="none"/><path d="M60 40 100 76H500L540 40M100 76V250M500 76V250M100 250H500M60 268 100 250M540 268 500 250" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/><path d="${Array.from({ length: 15 }, (_, i) => `M${74 + i * 32} 48V264`).join("")}${Array.from({ length: 7 }, (_, i) => `M62 ${66 + i * 30}H538`).join("")}" stroke="#fff" stroke-width="1.5" opacity=".38"/><path d="M60 270V40H540V270" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round"/>
<g id="kp"><path d="M282 214 276 262M318 214 324 262" stroke="#14211b" stroke-width="15" stroke-linecap="round"/><path d="M272 158 236 128M328 158 364 128" stroke="var(--field)" stroke-width="17" stroke-linecap="round"/><circle cx="232" cy="124" r="12" fill="#ff5a4d"/><circle cx="368" cy="124" r="12" fill="#ff5a4d"/><path d="M268 146h64l-6 74h-52z" fill="var(--field)"/><circle cx="300" cy="126" r="20" fill="#c98d62"/><path d="M280 122a20 20 0 0 1 40 0q-20-10-40 0" fill="#14211b"/></g></svg>${[["left", "top"], ["middle", "top"], ["right", "top"], ["left", "bottom"], ["middle", "bottom"], ["right", "bottom"]].map(([a, b]) => `<button data-z="${a} ${b}" aria-label="Shoot ${b} ${a}"></button>`).join("")}<span id="pb" aria-hidden="true">${BALL.foot()}</span></div></div></section>
<section class="band"><div class="two"><div class="panel">${ART.sport}</div><div><h2>Playing for my college</h2><p class="lead">I represented my matriculation college in inter-matriculation competition.</p><div class="row"><a class="btn" href="#qualities">See my qualities</a></div></div></div></section>`],

qualities: ["Qualities", () => intro("Personal qualities", "Pick a quality to see where it comes from.") + `
<section class="band"><div class="ql"><div class="tabs" role="tablist" aria-label="Personal qualities" aria-orientation="vertical">${QUAL.map((q, i) => `<button role="tab" id="t${i}" aria-controls="qp" aria-selected="${!i}" tabindex="${i ? -1 : 0}"><b>${q[0]}</b><span>${q[1]}</span></button>`).join("")}</div><div class="panel" id="qp" role="tabpanel" aria-labelledby="t0"></div></div></section>
<section class="band" style="padding-top:0"><div><h2>Skills</h2><ul class="skills">${SKILLS.map(s => `<li><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join("")}</ul></div></section>`],

contact: ["Contact", () => intro("Contact me", "For internships, projects or a question about my work.") + `
<section class="band"><div class="two topal"><div><h2 style="margin-bottom:20px">Contact details</h2><p class="ph">${tel()}</p><p class="em">${mail()}</p><div class="row" style="margin:18px 0 28px"><button class="btn alt" id="cpp">Copy number</button>${ME.email ? `<button class="btn alt" id="cpe">Copy email</button>` : ""}</div>${facts([["Name", esc(ME.name)], ["LinkedIn", web(ME.linkedin)], ["GitHub", web(ME.github)], ["University", esc(ME.university)], ["Based in", esc(ME.location)]])}</div>
<div><h2 style="margin-bottom:20px">Write a message</h2><form id="form" novalidate>
<div><label for="cn">Your name</label><input type="text" id="cn" autocomplete="name"><p class="err" id="cn-e"></p></div>
<div><label for="ce">Your email</label><input type="email" id="ce" autocomplete="email"><p class="err" id="ce-e"></p></div>
<div><label for="cr">What is it about?</label><select id="cr"><option>Internship</option><option>Project</option><option>A question</option></select></div>
<div><label for="cm">Message</label><textarea id="cm"></textarea><p class="err" id="cm-e"></p></div>
<div><button class="btn">Prepare message</button><p class="small" style="margin-top:10px">This prepares the message for you to send from your own ${ME.email ? "email" : "phone"}.</p></div></form><div id="out" tabindex="-1" hidden></div></div></div></section>`],

design: ["Design notes", () => intro("Design notes", "How this site puts Human Computer Interaction ideas into practice.") + `
<section class="band"><div><h2>How it is organised</h2><p class="lead">Eighteen pages, never more than two levels below Home. The menu holds the eight main pages and the footer lists them all.</p>
<div class="map"><a class="root" href="#home">Home</a><ul>${[["about"], ["education"], ["experience"], ["work", KIDS], ["sports"], ["qualities"], ["contact"], ["design"]].map(([p, c]) => `<li><a href="#${p}">${PAGES[p][0]}</a>${c ? `<ul>${c.map(k => `<li><a href="#${k}">${PAGES[k][0]}</a></li>`).join("")}</ul>` : ""}</li>`).join("")}</ul></div></div></section>
<section class="band" style="padding-top:0"><div><h2>Colour and type</h2><div class="pal"><div class="s-foot"><b>Pitch</b>Football</div><div class="s-pick"><b>Court blue</b>Pickleball</div><div class="s-bad"><b>Court teal</b>Badminton</div><div class="s-bask"><b>Hardwood</b>Basketball</div><div style="background:var(--field)"><b>Kit</b>Main buttons and highlights. You can change it.</div><div style="background:var(--ink);color:#fff"><b>Rack</b>Text and network equipment</div></div>
<div class="type"><div><p class="a">Barlow Condensed</p><p>For headings. Tall and narrow, like the lettering on a jersey or an equipment label.</p></div><div><p class="b">Barlow</p><p>For reading. The wider version of the same family, at 17 pixels with generous line spacing.</p></div></div></div></section>
<section class="band tint"><div><h2>Five ways to interact</h2><ul class="prin">${[["Direct manipulation", "Drag the players on the home page and the cables follow at once.", "home"], ["Menu selection", "Use the main menu, or filter projects by where they come from.", "work"], ["Form fill-in", "Type a formula or write a message. Labels stay visible and errors explain the fix.", "mole"], ["Command language", "Press / and type a command such as open vlan or colour pink.", "ask:open mole"], ["Natural language", "Ask a plain question such as where does Kingston study?", "ask:where does Kingston study?"]].map(p => `<li><h3>${p[0]}</h3><p>${p[1]}</p><button data-go="${p[2]}" aria-label="Try ${p[0].toLowerCase()}">Try it</button></li>`).join("")}</ul></div></section>
<section class="band"><div><h2>Design principles</h2><ul class="prin">${[["Metaphor", "Pages are players and links are cables, so the home page works like a team and a network at once.", "home"], ["Visibility of status", "The ping shows each step as it happens, and the menu marks the page you are on.", "vlan"], ["Consistency", "Every page opens with a court and a player badge, and ends with links to the page before and after.", "about"], ["User control", "Reset undoes every change on the home page, and Escape closes the search window.", "home"], ["Error prevention", "The contact form checks each field and keeps your draft if you leave the page.", "contact"], ["Immediate feedback", "The demos answer while you type or slide, with no button to press.", "lab"], ["Accessibility", "Large targets, strong contrast, keyboard control and support for reduced motion.", "qualities"]].map(p => `<li><h3>${p[0]}</h3><p>${p[1]}</p><a href="#${p[2]}">See ${PAGES[p[2]][0]}</a></li>`).join("")}</ul></div></section>`],
};
const ORDER = Object.keys(PAGES);

/* ---------- colour ---------- */
const COLOURS = { yellow: ["#ffd024", "#fff3c4"], sky: ["#7fd0ff", "#dcf1ff"], orange: ["#ff9a57", "#ffe6d3"], pink: ["#ffa3cb", "#ffe5f0"] };
const paint = c => { const v = COLOURS[c] || COLOURS.yellow, s = document.documentElement.style; s.setProperty("--field", v[0]); s.setProperty("--tint", v[1]); store.set("kns-kit", c); $$("#sw button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === c)) };
let toastT; const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2600) };
const copy = async (text, ok) => { try { await navigator.clipboard.writeText(text); toast(ok) } catch { toast("Copy is blocked here. Select the text instead.") } };

/* ---------- calculations ---------- */
const MASS = Object.fromEntries("H1.008 He4.0026 Li6.94 Be9.0122 B10.81 C12.011 N14.007 O15.999 F18.998 Ne20.180 Na22.990 Mg24.305 Al26.982 Si28.085 P30.974 S32.06 Cl35.45 Ar39.95 K39.098 Ca40.078 Sc44.956 Ti47.867 V50.942 Cr51.996 Mn54.938 Fe55.845 Co58.933 Ni58.693 Cu63.546 Zn65.38 Ga69.723 Ge72.630 As74.922 Se78.971 Br79.904 Kr83.798 Rb85.468 Sr87.62 Y88.906 Zr91.224 Nb92.906 Mo95.95 Ag107.87 Cd112.41 In114.82 Sn118.71 Sb121.76 Te127.60 I126.90 Xe131.29 Cs132.91 Ba137.33 W183.84 Pt195.08 Au196.97 Hg200.59 Pb207.2 Bi208.98 U238.03".split(" ").map(x => [x.match(/^[A-Za-z]+/)[0], +x.match(/[\d.]+$/)[0]]));
const atoms = f => { const total = {};
  for (const part of f.replace(/\s/g, "").split(/[.·*]/)) {
    const [, k, body] = part.match(/^(\d*)(.*)$/); if (!body) throw "Enter a formula such as H2O.";
    const st = [{}], re = /([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/y; let p = 0;
    while (p < body.length) { re.lastIndex = p; const m = re.exec(body); if (!m) throw `I can't read "${body.slice(p, p + 3)}". Use capitals for elements, like NaCl.`;
      p = re.lastIndex;
      if (m[1]) { if (!MASS[m[1]]) throw `${m[1]} is not an element in this calculator.`; st.at(-1)[m[1]] = (st.at(-1)[m[1]] || 0) + +(m[2] || 1) }
      else if (m[3]) st.push({});
      else { if (st.length < 2) throw "There is a closing bracket without an opening one."; const g = st.pop(); for (const e in g) st.at(-1)[e] = (st.at(-1)[e] || 0) + g[e] * +(m[4] || 1) } }
    if (st.length > 1) throw "A bracket is not closed.";
    for (const e in st[0]) total[e] = (total[e] || 0) + st[0][e] * +(k || 1);
  } return total };
const fx = (n, d = 2) => (Object.is(+n.toFixed(d), -0) ? 0 : +n.toFixed(d)).toLocaleString("en", { maximumFractionDigits: d });
const sig = n => n && (n < .001 || n >= 1e6) ? sci(n) : n >= 100 ? fx(n, 2) : +n.toPrecision(4) + "";
const sci = n => { const [a, b] = n.toExponential(3).split("e"); return `${a} × 10<sup>${+b}</sup>` };
const val = id => { const v = $("#" + id).value.trim(); return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(v) ? +v : NaN };
const dots = n => [24, 16, 8, 0].map(s => Math.floor(n / 2 ** s) % 256).join(".");

/* ---------- behaviour per page ---------- */
const RUN = {
  home() {
    const box = $("#pitch"), svg = $("#cab"), fb = $("#fb"), pls = $$(".pl", box), P = {}, el = k => pls.find(p => p.dataset.n === k), of = k => SQUAD.find(n => n[0] === k);
    let at = "me", W, H, moved = false, run = 0;
    const tall = () => W < 560;
    const wire = (a, b, i) => { const p = P[a], q = P[b], dx = q[0] - p[0], dy = q[1] - p[1], s = i % 2 ? .13 : -.13; return `M${p[0]} ${p[1]}C${p[0] + dx * .35 - dy * s} ${p[1] + dy * .35 + dx * s} ${p[0] + dx * .65 - dy * s} ${p[1] + dy * .65 + dx * s} ${q[0]} ${q[1]}` };
    const rest = k => { const o = el(k).firstElementChild.offsetWidth * .4; return [P[k][0] + o, P[k][1] + o] };
    const ball = (x, y, a = 0) => fb.style.transform = `translate(${x}px,${y}px) rotate(${a}deg)`;
    const cables = () => { svg.innerHTML = LINKS.map(([a, b], i) => { const d = wire(a, b, i); return `<path d="${d}" class="sh"/><path d="${d}" class="wr" id="w${i}" stroke="${WIRES[i % 4]}"/><path d="${d}" class="gl"/>` }).join("");
      svg.insertAdjacentHTML("beforeend", LINKS.map(([a, b], i) => { const w = $("#w" + i), L = w.getTotalLength(); return [[a, 1], [b, 0]].map(([k, s]) => { const r = el(k).firstElementChild.offsetWidth / 2 + 7; if (L < r * 2) return ""; const u = w.getPointAtLength(s ? r : L - r), v = w.getPointAtLength(s ? r + 3 : L - r - 3); return `<g transform="translate(${u.x} ${u.y}) rotate(${Math.atan2(v.y - u.y, v.x - u.x) * 180 / Math.PI})"><rect x="-9" y="-6.5" width="19" height="13" rx="2.5" class="jk"/><path d="M-6 -3h6M-6 0h6M-6 3h6" class="pin"/></g>` }).join("") }).join("")) };
    const put = (k, x, y) => { P[k] = [Math.max(28, Math.min(W - 28, x)), Math.max(28, Math.min(H - 44, y))]; el(k).style.transform = `translate(${P[k][0]}px,${P[k][1]}px)` };
    const lay = () => { W = box.clientWidth; H = box.clientHeight; if (!W) return; SQUAD.forEach(n => tall() ? put(n[0], n[6] / 100 * W * .94 + W * .03, (100 - n[5]) / 100 * H) : put(n[0], n[5] / 100 * W, n[6] / 100 * H)); cables(); ball(...rest(at)) };
    const tell = (k, way) => { const n = of(k); pls.forEach(p => p.setAttribute("aria-pressed", p.dataset.n === k)); $("#hn").textContent = n[1]; $("#hd").textContent = n[3]; $("#hl").href = "#" + n[4]; $("#hl").textContent = `Open ${PAGES[n[4]][0]}`;
      $("#hop").textContent = way.length < 2 ? k === "me" ? "The captain has the ball" : `${n[1]} has the ball` : `${way.length - 1} ${way.length === 2 ? "pass" : "passes"}: ${way.map(w => of(w)[1]).join(" to ")}` };
    const find = (a, b) => { const from = { [a]: null }, line = [a]; while (line.length) { const x = line.shift(); if (x === b) break; for (const [p, q] of LINKS) { const y = p === x ? q : q === x ? p : 0; if (y && !(y in from)) { from[y] = x; line.push(y) } } } const w = [b]; while (from[w[0]]) w.unshift(from[w[0]]); return w };
    const pass = to => { const way = find(at, to), me = ++run; at = to; if (way.length < 2 || calm.matches) { ball(...rest(to)); tell(to, way); return }
      $("#hop").textContent = "Passing"; let i = 0, t0;
      const step = t => { if (me !== run || !box.isConnected) return; t0 ??= t; const a = way[i], b = way[i + 1], n = LINKS.findIndex(l => l.includes(a) && l.includes(b)), w = $("#w" + n), L = w.getTotalLength(), k = Math.min(1, (t - t0) / 460), e = k * k * (3 - 2 * k), u = w.getPointAtLength(LINKS[n][0] === a ? L * e : L * (1 - e)), o = rest(a)[0] - P[a][0], z = rest(b)[0] - P[b][0], g = o + (z - o) * e; ball(u.x + g, u.y + g, (i + e) * 300);
        if (k === 1) { i++; t0 = t } if (i < way.length - 1) requestAnimationFrame(step); else { ball(...rest(to)); tell(to, way) } };
      requestAnimationFrame(step) };
    pls.forEach(p => { const k = p.dataset.n; let d;
      p.onpointerdown = e => { p.setPointerCapture(e.pointerId); d = [e.clientX - P[k][0], e.clientY - P[k][1], e.clientX, e.clientY]; moved = false };
      p.onpointermove = e => { if (!d || (!moved && Math.hypot(e.clientX - d[2], e.clientY - d[3]) < 6)) return; if (!moved) { moved = true; run++; p.classList.add("up") } put(k, e.clientX - d[0], e.clientY - d[1]); cables(); ball(...rest(at)) };
      p.onpointerup = p.onpointercancel = () => { d = null; p.classList.remove("up") };
      p.onclick = () => { if (moved) { moved = false; return } pass(k) };
      p.onkeydown = e => { const m = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (m) { e.preventDefault(); run++; put(k, P[k][0] + m[0], P[k][1] + m[1]); cables(); ball(...rest(at)) } } });
    $("#sw").innerHTML = Object.keys(COLOURS).map(c => `<button data-c="${c}" style="background:${COLOURS[c][0]}" aria-label="${c} kit" aria-pressed="false"></button>`).join("");
    $("#sw").onclick = e => { const c = e.target.dataset.c; if (c) paint(c) };
    paint(store.get("kns-kit") || "yellow");
    lay(); tell("me", ["me"]); let last = W; new ResizeObserver(() => { if (box.clientWidth !== last) { last = box.clientWidth; lay() } }).observe(box);
    $("#reset").onclick = () => { run++; at = "me"; lay(); tell("me", ["me"]); paint("yellow"); toast("Back to how it was") };
    $$("[data-sp]").forEach(a => a.addEventListener("click", () => sport = a.dataset.sp));
    const pk = $("#pk"), go = ([x, y], t) => { pk.style.transitionDuration = t + "ms"; pk.style.transform = `translate(${x}px,${y}px)` };
    $("#ping").onclick = () => { clearTimeout(timer); go([110, 336], 0); pk.setAttribute("opacity", 1); void pk.getBoundingClientRect(); $("#pong").textContent = "Sending"; const q = [[280, 220], [280, 62], [280, 220], [450, 336]], t = calm.matches ? 0 : 420; let i = 0;
      const next = () => { if (i === q.length) { $("#pong").textContent = "PC-B says hello from VLAN 20."; return } go(q[i++], t); timer = setTimeout(next, t + 40) }; next() };
  },
  sports() {
    const show = k => { sport = k; $$(".pick .chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.sp === k)); const v = SPORTS[k]; $("#ar").className = "s-" + k; $("#ar").innerHTML = court(k, "meet", `${v[0]} playing area from above`) + BALL[k](); $("#an").textContent = v[0]; $("#al").textContent = v[1]; $("#af").innerHTML = facts(v[2]) };
    $(".pick").onclick = e => { const b = e.target.closest("button"); if (b) show(b.dataset.sp) }; show(sport);
    const X = { left: 20, middle: 50, right: 80 }, Y = { top: 27, bottom: 58 }, zs = $$("#goal button"), pb = $("#pb"), kp = $("#kp"); let shots, goals;
    const back = () => { pb.style.left = "50%"; pb.style.top = "88%"; pb.classList.remove("in"); kp.style.transform = "" };
    const draw = () => { $("#ps1").textContent = `${goals} ${goals === 1 ? "goal" : "goals"}`; $("#pd").innerHTML = Array.from({ length: 5 }, (_, i) => `<li class="${i < shots.length ? shots[i] ? "g" : "m" : ""}"></li>`).join("") };
    const start = () => { clearTimeout(timer); shots = []; goals = 0; back(); draw(); $("#pm").textContent = "Five shots left."; zs.forEach(z => z.disabled = false) };
    zs.forEach(z => z.onclick = () => { if (shots.length > 4) return; clearTimeout(timer); const [a, b] = z.dataset.z.split(" "), g = ["left", "middle", "right"][Math.floor(Math.random() * 3)], hit = g !== a; shots.push(hit); goals += hit; draw(); zs.forEach(q => q.disabled = true);
      pb.style.left = X[a] + "%"; pb.style.top = Y[b] + "%"; pb.classList.add("in"); kp.style.transform = g === "middle" ? "translateY(-16px)" : `translate(${g === "left" ? -150 : 150}px,${b === "top" ? -6 : 34}px) rotate(${g === "left" ? -52 : 52}deg)`;
      const left = 5 - shots.length; $("#pm").textContent = `${hit ? "Goal." : "Saved."} ${left ? `${left} ${left === 1 ? "shot" : "shots"} left.` : `You scored ${goals} out of 5.`}`;
      if (left) timer = setTimeout(() => { back(); zs.forEach(q => q.disabled = false); if (document.activeElement === document.body) z.focus({ preventScroll: true }) }, calm.matches ? 500 : 1300) });
    $("#pr").onclick = start; start();
  },
  work() {
    $(".filters").onclick = e => { const f = e.target.dataset.f; if (!f) return; $$(".chip").forEach(c => c.setAttribute("aria-pressed", c === e.target)); $$(".wk").forEach(w => w.hidden = f !== "all" && w.dataset.k !== f) };
  },
  vlan() {
    const A = [110, 336], S = [280, 220], R = [280, 62], B = [450, 336], pk = $("#pk"), on = id => $("#" + id).getAttribute("aria-checked") === "true";
    const plan = () => { const s = [[S, "PC-A sees that 192.168.20.10 is on another network, so it sends the ping towards its gateway, 192.168.10.1."]];
      if (!on("tr")) return [s.concat([[S, "S1 has no trunk to R1, so VLAN 10 cannot reach its gateway."]]), "Ping failed. Turn the trunk link on."];
      s.push([R, "S1 adds a VLAN 10 tag and sends the frame over the trunk to R1."]);
      if (!on("ro")) return [s.concat([[R, "R1 has no gateway in VLAN 20, so it does not know where to send the ping."]]), "Ping failed. Turn the VLAN 20 gateway on."];
      return [s.concat([[S, "R1 routes it from network 10 to network 20 and sends it back with a VLAN 20 tag."], [B, "S1 removes the tag and delivers the ping to PC-B."], [A, "PC-B replies, and the reply crosses R1 the same way back."]]), "Ping successful. The two VLANs can talk."] };
    const list = (s, n) => $("#st").innerHTML = s.map((x, i) => `<li class="${i < n ? "done" : ""}">${x[1]}</li>`).join("");
    const move = (p, t) => { pk.style.transitionDuration = t + "ms"; pk.style.transform = `translate(${p[0]}px,${p[1]}px)` };
    const idle = () => { clearTimeout(timer); pk.setAttribute("opacity", 0); move(A, 0); const [s] = plan(); list(s, 0); $("#rs").textContent = ""; $("#rs").className = "res"; $(".tr").classList.toggle("off", !on("tr")) };
    for (const id of ["tr", "ro"]) $("#" + id).onclick = e => { e.currentTarget.setAttribute("aria-checked", !on(id)); idle() };
    $("#pgo").onclick = () => { idle(); const [s, r] = plan(), t = calm.matches ? 60 : 900; pk.setAttribute("opacity", 1); void pk.getBoundingClientRect(); let i = 0;
      const next = () => { if (i === s.length) { $("#rs").textContent = r; $("#rs").classList.add(r.includes("failed") ? "bad" : "good"); return } move(s[i][0], calm.matches ? 0 : 700); list(s, ++i); timer = setTimeout(next, t) }; next() };
    $$("[data-cp]").forEach(b => b.onclick = () => copy($("#" + b.dataset.cp).textContent, "Configuration copied"));
    idle();
  },
  cookgpt() {
    const d = $("#deck"), at = () => Math.round(d.scrollLeft / d.clientWidth), say = () => { const i = at(); $("#dk").textContent = `Slide ${i + 1} of ${DECK.length}`; $("#dp").disabled = !i; $("#dn").disabled = i === DECK.length - 1 };
    const by = n => d.scrollTo({ left: Math.max(0, Math.min(DECK.length - 1, at() + n)) * d.clientWidth, behavior: calm.matches ? "auto" : "smooth" });
    $("#dp").onclick = () => by(-1); $("#dn").onclick = () => by(1); d.onscroll = say;
    d.onkeydown = e => { const m = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (m) { e.preventDefault(); by(m) } }; say();
  },
  game() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), msg = (t, m, h) => { $("#ga").textContent = t; $("#gm").textContent = m; $("#gh").style.width = h + "%" };
    let n, tries, last, lo, hi, over;
    const start = () => { n = R(1, 100); tries = 0; last = null; lo = 1; hi = 100; over = false; $("#gl").innerHTML = ""; $("#ge").textContent = ""; $("#gn").value = ""; $("#gs").disabled = $("#gc").disabled = false; msg("10 tries left", "Type a number to begin.", 0) };
    const guess = (g, who) => { tries++; const d = Math.abs(n - g), left = 10 - tries; let line;
      if (!d) { over = true; line = "Correct"; msg("You found it", `${who} guessed ${n} in ${tries} ${tries === 1 ? "try" : "tries"}.`, 100) }
      else { const low = g < n, warm = d <= 2 ? "Extremely close." : d <= 5 ? "Very warm." : d <= 10 ? "Warm." : d <= 20 ? "Cold." : "Very cold.", trend = last === null || d === last ? "" : d < last ? " Getting warmer." : " Getting colder.", div = [3, 5, 7].find(k => n % k === 0);
        if (low) lo = Math.max(lo, g + 1); else hi = Math.min(hi, g - 1);
        line = `${low ? "Too low" : "Too high"}. ${warm}${trend}`; last = d; over = !left;
        msg(over ? "Out of tries" : `${left} ${left === 1 ? "try" : "tries"} left`, over ? `The number was ${n}.` : `${line} It is ${n % 2 ? "odd" : "even"}${div ? `, divisible by ${div}` : ""} and between ${Math.max(1, n - R(3, 7))} and ${Math.min(100, n + R(3, 7))}.`, d <= 2 ? 92 : d <= 5 ? 74 : d <= 10 ? 55 : d <= 20 ? 34 : 12) }
      $("#gl").insertAdjacentHTML("afterbegin", `<li><b>${g}</b><span>${line}</span></li>`); $("#gs").disabled = $("#gc").disabled = over };
    $("#gf").onsubmit = e => { e.preventDefault(); if (over) return; const v = $("#gn").value.trim(), good = /^\d{1,3}$/.test(v) && +v >= 1 && +v <= 100; $("#ge").textContent = good ? "" : "Enter a whole number from 1 to 100."; $("#gn").setAttribute("aria-invalid", !good); if (good) { guess(+v, "You"); $("#gn").value = "" } $("#gn").focus() };
    $("#gc").onclick = () => { if (!over) guess(R(lo, hi), "The computer") }; $("#gr").onclick = () => { start(); $("#gn").focus() }; start();
  },
  workshop() {
    const S = $$(".evs select"), go = () => { const f = Object.fromEntries(FAC.map(n => [n, [0, 0, 0]])), t = S.slice(6).map(x => x.value), dup = new Set(t).size < 3; S.forEach((x, i) => { f[x.value][0] += PTS[i % 3]; if (i % 3 < 2) f[x.value][1 + i % 3]++; x.setAttribute("aria-invalid", dup && i > 5) });
      $("#ee").textContent = dup ? "A faculty has one futsal team, so it can only take one place." : ""; if (dup) { $("#eo").innerHTML = "<p>Fix the futsal results to see the standings.</p>"; return }
      const cmp = (a, b) => b[1][0] - a[1][0] || b[1][1] - a[1][1] || b[1][2] - a[1][2], L = Object.entries(f).sort(cmp); let k = 0; const R = L.map((x, i) => k = i && !cmp(L[i - 1], x) ? k : i + 1), top = L.filter((x, i) => R[i] === 1).map(x => x[0]);
      $("#eo").innerHTML = `<p class="ans">${top.join(" and ")} ${top.length > 1 ? "share the title" : "wins"}</p><table class="tb"><thead><tr><th>Rank</th><th>Faculty</th><th>Points</th><th>Gold</th><th>Silver</th></tr></thead><tbody>${L.map((x, i) => `<tr><td>${R[i]}</td><td>${x[0]}</td>${x[1].map(n => `<td>${n}</td>`).join("")}</tr>`).join("")}</tbody></table>` };
    S.forEach(x => x.onchange = go); $("#er").onclick = () => { S.forEach((x, i) => x.value = SAF[Math.floor(i / 3)][1][i % 3]); go() }; go();
  },
  oop() {
    const m = $("#om"), y = $("#oy"), rm = n => "RM " + n.toFixed(2), go = () => { const on = m.getAttribute("aria-checked") === "true", v = +y.value; $("#oyo").textContent = v + (v === 1 ? " year" : " years"); const t = !on ? 0 : v < 5 ? 1 : v <= 10 ? 2 : 3, l = 90 * (100 - t * 10) / 100, u = 45 * (100 - t * 5) / 100;
      $("#oo").innerHTML = `<p class="ans">${rm(200 - l - u)} change</p>${facts([["Lunchboxes", `${t * 10}% off, ${rm(l)}`], ["Tumblers", `${t * 5}% off, ${rm(u)}`], ["Total", rm(l + u)], ["Why", ["Not a member, so there is no discount.", "Member for under 5 years.", "Member for 5 to 10 years.", "Member for over 10 years."][t]]])}` };
    m.onclick = () => { m.setAttribute("aria-checked", m.getAttribute("aria-checked") !== "true"); go() }; y.oninput = go; go();
  },
  gvcm() {
    const s = $("#ga1"), go = () => { const v = +s.value, k = (58 - v) / (52 - v); $("#ga1o").textContent = v; $("#gp").innerHTML = CHART(v); $("#gv").innerHTML = facts([["Really", "Shop C has 1.12 times as many as Shop A"], ["Looks like", `${fx(k, 2)} times as many`], ["Verdict", v ? k > 1.5 ? "Misleading" : "Slightly stretched" : "Honest. Bar length matches the number."]]) };
    s.oninput = go; $("#gz").onclick = () => { s.value = 0; go() }; go();
  },
  mole() {
    const go = () => { const f = $("#mf").value.trim(), k = $("#mk").value, v = val("mv"); let err = "", a;
      $$("#mp .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.m === f));
      try { a = atoms(f) } catch (e) { err = typeof e === "string" ? e : "I can't read that formula." }
      const bf = !!err; if (!err && !(v >= 0)) err = "Enter a number that is zero or more.";
      $("#me").textContent = err; $("#mf").setAttribute("aria-invalid", bf); $("#mv").setAttribute("aria-invalid", !!err && !bf);
      if (err) { $("#mo").innerHTML = "<p>Fix the highlighted box to see the answer.</p>"; return }
      const M = Object.entries(a).reduce((t, [e, n]) => t + MASS[e] * n, 0), n = k === "g" ? v / M : v, m = k === "g" ? v : v * M;
      $("#mo").innerHTML = `<p class="ans">${k === "g" ? sig(n) + " mol" : sig(m) + " g"}</p>${facts([...Object.entries(a).map(([e, c]) => [e, `${c} × ${MASS[e]} = ${fx(MASS[e] * c, 3)}`]), ["Molar mass", fx(M, 3) + " g/mol"], ["Working", k === "g" ? `${sig(m)} g ÷ ${fx(M, 3)} = ${sig(n)} mol` : `${sig(n)} mol × ${fx(M, 3)} = ${sig(m)} g`], ["Particles", n ? sci(n * 6.02214076e23) : "0"]])}` };
    for (const id of ["mf", "mk", "mv"]) $("#" + id).oninput = go;
    $("#mp").onclick = e => { const b = e.target.closest("button"); if (b) { $("#mf").value = b.dataset.m; go() } };
    go();
  },
  lab() {
    const out = id => { const e = $("#" + id), u = e.dataset.u; $(`#${id}o`).textContent = u === "/" ? "/" + e.value : e.value + u; return +e.value };
    const ip = () => { const p = out("px"), t = $("#ip").value.trim(), o = t.split("."), good = o.length === 4 && o.every(x => /^\d{1,3}$/.test(x) && +x < 256); $("#ip").setAttribute("aria-invalid", !good); $("#ipe").textContent = good ? "" : "Enter four numbers from 0 to 255, like 192.168.10.77."; if (!good) { $("#ipo").innerHTML = ""; return }
      const n = o.reduce((a, x) => a * 256 + +x, 0), size = 2 ** (32 - p), net = Math.floor(n / size) * size, end = net + size - 1, bits = n.toString(2).padStart(32, "0");
      $("#ipo").innerHTML = `<div class="bits" role="img" aria-label="${p} network bits and ${32 - p} host bits">${[...bits].map((b, i) => `<i class="${i < p ? "n" : ""}">${b}</i>`).join("")}</div><p class="small" style="margin:8px 0 18px">Dark bits name the network. Light bits name the host.</p>` + facts([["Network", `${dots(net)}/${p}`], ["Subnet mask", dots(2 ** 32 - size)], ["Host range", p === 32 ? dots(net) : p === 31 ? `${dots(net)} to ${dots(end)}` : `${dots(net + 1)} to ${dots(end - 1)}`], ["Broadcast", p > 30 ? "Not used at this size" : dots(end)], ["Usable hosts", p === 32 ? "1" : p === 31 ? "2" : (size - 2).toLocaleString("en")]]) };
    const proj = () => { const v = out("ps"), d = out("pa"), r = d * Math.PI / 180, g = 9.81, T = 2 * v * Math.sin(r) / g, X = v * Math.cos(r) * T, Y = (v * Math.sin(r)) ** 2 / (2 * g);
      const W = 560, H = 330, k = Math.min((W - 80) / 95, (H - 70) / 46), x = m => 40 + m * k, y = m => H - 40 - m * k;
      const pts = Array.from({ length: 41 }, (_, i) => { const t = T * i / 40; return `${x(v * Math.cos(r) * t).toFixed(1)},${y(v * Math.sin(r) * t - g * t * t / 2).toFixed(1)}` }).join(" ");
      $("#pp").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Path of the projectile">${[0, 20, 40, 60, 80].map(m => `<path d="M${x(m)} 16V${H - 40}" stroke="var(--line)"/><text x="${x(m)}" y="${H - 18}">${m} m</text>`).join("")}<path d="M40 ${H - 40}H${W - 14}" stroke="var(--ink)" stroke-width="3"/><polyline points="${pts}" fill="none" stroke="var(--blue)" stroke-width="4"/><path d="M${x(X / 2)} ${y(Y)}V${H - 40}" stroke="var(--ink)" stroke-dasharray="4 5"/><circle cx="${x(X / 2)}" cy="${y(Y)}" r="9" fill="#ff5a4d" stroke="var(--ink)" stroke-width="2.5"/></svg>`;
      $("#po").innerHTML = facts([["Range", fx(X, 1) + " m"], ["Highest point", fx(Y, 1) + " m"], ["Time in air", fx(T, 2) + " s"]]) };
    const quad = () => { const [a, b, c] = ["qa", "qb", "qc"].map(val), bad = [a, b, c].some(isNaN); ["qa", "qb", "qc"].forEach((i, j) => $("#" + i).setAttribute("aria-invalid", isNaN([a, b, c][j])));
      if (bad || a === 0) { $("#qo").innerHTML = `<p class="err">${bad ? "Enter a number in each box." : "a cannot be 0, or it is not a quadratic."}</p>`; $("#qp2").innerHTML = ""; return }
      const D = b * b - 4 * a * c, vx = -b / (2 * a), vy = c - b * b / (4 * a), rt = D > 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q) : D === 0 ? [vx] : [];
      const h = Math.max(rt.length > 1 ? (rt[1] - rt[0]) * .85 : 0, D < 0 ? Math.sqrt(-D) / Math.abs(a) : 0, 2 / Math.sqrt(Math.abs(a)), .001), f = x => a * x * x + b * x + c, ys = [f(vx - h), vy, 0], lo = Math.min(...ys), hi = Math.max(...ys), W = 560, H = 330, X = x => 20 + (x - vx + h) / (2 * h) * (W - 40), Y = y => H - 24 - (y - lo) / (hi - lo) * (H - 48);
      const near = X(0) > 10 && X(0) < W - 10;
      $("#qp2").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Graph of the quadratic"><path d="M10 ${Y(0)}H${W - 10}${near ? `M${X(0)} 10V${H - 10}` : ""}" stroke="var(--ink)" stroke-width="2"/><polyline points="${Array.from({ length: 61 }, (_, i) => { const x = vx - h + 2 * h * i / 60; return X(x).toFixed(1) + "," + Y(f(x)).toFixed(1) }).join(" ")}" fill="none" stroke="var(--blue)" stroke-width="4"/>${rt.map(r => `<circle cx="${X(r)}" cy="${Y(0)}" r="8" fill="#ff5a4d" stroke="var(--ink)" stroke-width="2.5"/>`).join("")}<circle cx="${X(vx)}" cy="${Y(vy)}" r="7" fill="#ffcf3f" stroke="var(--ink)" stroke-width="2.5"/></svg>`;
      $("#qo").innerHTML = facts([["Roots", rt.length ? rt.map(r => "x = " + fx(r, 3)).join(" and ") : "No real roots"], ["Discriminant", fx(D, 3)], [a > 0 ? "Lowest point" : "Highest point", `(${fx(vx, 3)}, ${fx(vy, 3)})`]]) };
    const words = s => s.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || [];
    const write = () => { const t = $("#wt").value.trim(), w = words(t).length, s = (t.match(/[^.!?]+[.!?]*/g) || []).filter(x => words(x).length), l = s.reduce((a, b) => words(b).length > words(a).length ? b : a, "");
      $("#wo").innerHTML = w ? facts([["Words", w], ["Sentences", s.length], ["Average", fx(w / s.length, 1) + " words per sentence"], ["Longest", words(l).length + " words"]]) + `<h3 style="margin:22px 0 8px">Longest sentence</h3><p>${esc(l.trim())}</p><p style="margin-top:12px;font-weight:600">${words(l).length > 25 ? "Over 25 words. Try splitting it into two." : "Under 26 words, so it should read easily."}</p>` : "<p>Type some text to see the results.</p>" };
    $("#ip").oninput = $("#px").oninput = ip; $("#ps").oninput = $("#pa").oninput = proj; $("#qa").oninput = $("#qb").oninput = $("#qc").oninput = quad; $("#wt").oninput = write;
    ip(); proj(); quad(); write();
  },
  steppulse() {
    const scr = $("#scr"), show = (k, focus) => {
      scr.innerHTML = `<img src="img/${k}.png" alt="${SCREENS[k][0]} screen">` + SPOTS[k].map(s => `<button class="hs" data-s="${s[5]}" aria-label="${s[0]}" style="left:${s[1]}%;top:${s[2]}%;width:${s[3]}%;height:${s[4]}%"></button>`).join("");
      $("#sn").textContent = SCREENS[k][0]; $("#sd").textContent = SCREENS[k][1];
      $$(".strip button").forEach(b => b.dataset.s === k ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
      if (focus) $(".hs", scr).focus({ preventScroll: true });
    };
    scr.onclick = e => { const k = e.target.dataset.s; if (k) show(k, e.detail === 0) };
    $(".strip").onclick = e => { const b = e.target.closest("button"); if (b) { show(b.dataset.s); $(".demo").scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }) } };
    $("#hot").onclick = e => { const on = scr.classList.toggle("show"); e.target.setAttribute("aria-pressed", on); e.target.textContent = on ? "Hide tap areas" : "Show tap areas" };
    $("#again").onclick = () => show("login");
    show("login");
  },
  qualities() {
    const tabs = $$('[role=tab]'), pick = (i, focus) => { const q = QUAL[i]; tabs.forEach((t, j) => { t.setAttribute("aria-selected", i === j); t.tabIndex = i === j ? 0 : -1 }); if (focus) tabs[i].focus();
      const p = $("#qp"); p.setAttribute("aria-labelledby", "t" + i);
      p.innerHTML = `${ART[q[3]]}<p>${q[2]}</p><p><a href="#${q[4]}">${q[5]}</a></p>` };
    tabs.forEach((t, i) => { t.onclick = () => pick(i); t.onkeydown = e => { const m = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (m) { e.preventDefault(); pick((i + m + tabs.length) % tabs.length, true) } } });
    pick(0);
  },
  contact() {
    if ($("#cpe")) $("#cpe").onclick = () => copy(ME.email, "Email copied");
    $("#cpp").onclick = () => copy(ME.phone, "Phone number copied");
    const f = $("#form"), ids = ["cn", "ce", "cr", "cm"], msgs = { cn: "Enter your name.", ce: "Enter an email like name@example.com.", cm: "Write a short message." };
    const bad = id => id === "ce" ? !/^\S+@\S+\.\S+$/.test($("#ce").value.trim()) : !$("#" + id).value.trim();
    const mark = id => { const b = bad(id), el = $("#" + id); el.setAttribute("aria-invalid", b); el.setAttribute("aria-describedby", id + "-e"); $(`#${id}-e`).textContent = b ? msgs[id] : ""; return b };
    try { const d = JSON.parse(store.get("kns-draft")); if (d) ids.forEach(i => { if (d[i]) $("#" + i).value = d[i] }) } catch {}
    f.oninput = e => { store.set("kns-draft", JSON.stringify(Object.fromEntries(ids.map(i => [i, $("#" + i).value])))); if (e.target.getAttribute("aria-invalid") === "true") mark(e.target.id) };
    f.onsubmit = e => { e.preventDefault(); const wrong = ["cn", "ce", "cm"].filter(mark), out = $("#out"); if (wrong.length) { out.hidden = true; $("#" + wrong[0]).focus(); return }
      const text = `${$("#cm").value.trim()}\n\n${$("#cn").value.trim()}\n${$("#ce").value.trim()}`, sub = $("#cr").value;
      out.innerHTML = `<h3 style="margin-top:28px">Your message is ready</h3><div class="out">${esc(text)}</div><div class="row">${ME.email ? `<a class="btn" href="mailto:${esc(ME.email)}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(text)}">Open in email</a>` : `<a class="btn" href="sms:${ME.phoneLink}?&body=${encodeURIComponent(sub + ": " + text)}">Send as SMS</a>`}<button class="btn alt" id="cp">Copy message</button><button class="link" id="clr">Clear form</button></div>`;
      out.hidden = false; out.focus(); $("#cp").onclick = () => copy(text, "Message copied"); $("#clr").onclick = () => { f.reset(); store.del("kns-draft"); out.hidden = true; $("#cn").focus() } };
  },
  design() {
    $$("[data-go]").forEach(b => b.onclick = () => { const g = b.dataset.go; g.startsWith("ask:") ? openAsk(g.slice(4)) : location.hash = g });
  },
};

/* ---------- navigation ---------- */
const NAV = ["home", "about", "education", "experience", "work", "sports", "qualities", "contact"];
$("#nav").innerHTML = NAV.map(p => `<a href="#${p}">${PAGES[p][0]}</a>`).join("");
$("#fnav").innerHTML = ORDER.map(p => `<a href="#${p}">${PORT}${PAGES[p][0]}</a>`).join("");
const menu = o => { $("#nav").classList.toggle("open", o); $("#burger").setAttribute("aria-expanded", o); $("#burger").textContent = o ? "Close" : "Menu" };
$("#burger").onclick = () => menu(!$("#nav").classList.contains("open"));
let first = true;
const route = () => {
  const p = PAGES[location.hash.slice(1)] ? location.hash.slice(1) : "home", i = ORDER.indexOf(p), a = ORDER[i - 1], b = ORDER[i + 1], m = $("#main");
  cur = p; m.innerHTML = `<div class="enter">${PAGES[p][1]()}</div><nav class="pn" aria-label="Previous and next page">${a ? `<a href="#${a}"><span>Previous</span><b>${PAGES[a][0]}</b></a>` : "<i></i>"}<a href="#${b || "home"}"><span>${b ? "Next" : "Back to start"}</span><b>${PAGES[b || "home"][0]}</b></a></nav>`;
  document.title = p === "home" ? ME.name : `${PAGES[p][0]}, ${ME.name}`;
  $$("#nav a,#fnav a").forEach(l => { const h = l.hash.slice(1); h === p || (KIDS.includes(p) && h === "work" && l.closest("#nav")) ? l.setAttribute("aria-current", h === p ? "page" : "true") : l.removeAttribute("aria-current") });
  menu(false); if ($("#ask").open) $("#ask").close();
  clearTimeout(timer); RUN[p]?.();
  if (!first) { scrollTo(0, 0); $("h1", m).focus({ preventScroll: true }) } first = false;
};
$("#skip").onclick = () => $("#main").focus();

/* ---------- ask or jump ---------- */
const ask = $("#ask"), q = $("#q"); let sel = 0, hits = [];
const go = p => () => { ask.close(); location.hash === "#" + p ? scrollTo(0, 0) : location.hash = p };
const CMDS = [...ORDER.map(p => ({ t: PAGES[p][0], d: "Open page", w: `open go to ${p} ${PAGES[p][0]}`, f: go(p) })),
  ...Object.keys(COLOURS).map(c => ({ t: `Colour ${c}`, d: "Change kit colour", w: `colour color kit theme ${c}`, f: () => { paint(c); ask.close(); toast(`Kit changed to ${c}`) } })),
  { t: "Copy phone number", d: "Contact", w: "copy phone number contact", f: () => copy(ME.phone, "Phone number copied") },
  { t: "Copy email", d: "Contact", w: "copy email address contact", f: () => copy(ME.email, "Email copied") }];
const ANS = [
  [/workshop|safems|mysql|database|sql/, () => "SAFEMS is Kingston's Workshop I project: a C++ and MySQL system for a sports event between faculties.", "workshop"],
  [/oop|object|bubbleware|inherit|encapsul/, () => "Kingston practised Object Oriented Programming in Java with a shop discount program.", "oop"],
  [/gvcm|graph|chart|visual|model/, () => "In Graphic Visualization and Computational Modelling, Kingston learned to spot and fix misleading charts.", "gvcm"],
  [/subject/, () => "Subjects shown here are Workshop I, OOP, GVCM, Local Area Network and Human Computer Interaction.", "education"],
  [/matric|kmns|foundation|pngk|cgpa|result/, () => "Kingston completed matriculation at KMNS with a PNGK of 3.75.", "education"],
  [/study|universit|degree|programme|course|school|education/, () => `Kingston studies the ${ME.programme} at ${ME.university}.`, "education"],
  [/vlan|network|router|switch|lan\b/, () => "Kingston can set up inter-VLAN routing. Send a ping through the example network.", "vlan"],
  [/mole?\b|chem|java|calculator/, () => "Kingston wrote a mole calculator in Java to check chemistry calculations.", "mole"],
  [/sport|hobb|activit|football|badminton|basketball|pickleball/, () => "Football is the main one, plus pickleball, badminton and basketball.", "sports"],
  [/game|ukm|python/, () => "Kingston made Guess the Number alone, in Python, for a UKM entry requirement.", "game"],
  [/hackathon|cook|pitch|slide|deck|canva/, () => "Kingston designed the pitch deck for Cook.GPT at UMHackathon 2026.", "cookgpt"],
  [/steppulse|step pulse|health|app\b|figma/, () => "StepPulse is a seven-screen health app design, made as a group project in Figma.", "steppulse"],
  [/physic|math|english|subnet|demo|quadratic/, () => "The Practice lab has four small working demos.", "lab"],
  [/job|company|all it|experience|sales|customer|worked/, () => "Kingston worked at ALL IT in Digital Mall, Petaling Jaya, from about May to August 2025.", "experience"],
  [/contact|phone|call|email|reach|hire/, () => `You can call ${ME.phone} or write to ${ME.email}.`, "contact"],
  [/project|work|made|portfolio/, () => "Projects include Cook.GPT, SAFEMS, a Python game, inter-VLAN routing, a mole calculator and StepPulse.", "work"],
  [/skill|good at|qualit|strength|github|cod/, () => "Coding, networking, customer service and sport.", "qualities"],
  [/hci|principle|design|font/, () => "The Design notes page explains the choices behind this site.", "design"],
  [/who|about|name|kingston/, () => `${ME.name} studies computer networking at UTeM.`, "about"]];
const draw = () => { $("#hits").innerHTML = hits.map((h, i) => `<li><button data-i="${i}" class="${i === sel ? "sel" : ""}">${esc(h.t)}<span>${h.d}</span></button></li>`).join(""); $("#hits .sel")?.scrollIntoView({ block: "nearest" }) };
const look = () => {
  const s = q.value.toLowerCase().replace(/[^\w\s]/g, "").trim(), words = s.split(/\s+/).filter(Boolean); sel = 0;
  hits = CMDS.filter(c => words.every(w => c.w.toLowerCase().split(/\s+/).some(x => x.startsWith(w))));
  let a = "";
  if (s && !hits.length) { const m = ANS.find(r => r[0].test(s)); if (m) { a = m[1](); hits = [{ t: PAGES[m[2]][0], d: "Read more", f: go(m[2]) }] } else { a = "I don't have an answer for that. These pages may help."; hits = CMDS.slice(0, ORDER.length) } }
  $("#answer").textContent = a; draw();
};
const openAsk = (t = "") => { if (!ask.open) ask.showModal(); q.value = t; look(); q.focus() };
$("#find").onclick = () => openAsk(); $("#askx").onclick = () => ask.close(); q.oninput = look;
ask.onclick = e => { if (e.target === ask) ask.close() };
$("#hits").onclick = e => { const b = e.target.closest("button"); if (b) hits[b.dataset.i].f() };
q.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); hits[sel]?.f() } else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length; draw() } };
addEventListener("keydown", e => { if (((e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) || (e.key === "k" && (e.ctrlKey || e.metaKey))) && !ask.open) { e.preventDefault(); openAsk() } if (e.key === "Escape") menu(false) });

paint(store.get("kns-kit") || "yellow");
addEventListener("hashchange", route); route();
}
