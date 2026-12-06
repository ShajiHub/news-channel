// Builds one branded PowerPoint deck per module from content.js.
const pptxgen = require("pptxgenjs");
const path = require("path");
const fs = require("fs");
// applyTheme writes the brand colours into the deck theme. Optional: set PPTX_THEME_SCRIPT to its path.
const applyTheme = process.env.PPTX_THEME_SCRIPT ? require(process.env.PPTX_THEME_SCRIPT).applyTheme : async () => {};
const modules = require("./content.js");

const OUT = process.argv[2] || path.join(__dirname, "out");
fs.mkdirSync(OUT, { recursive: true });
const A = (f) => path.join(__dirname, "assets", f);

// Shaji Creative Labs brand
const B = {
  forest: "00452B", botanical: "1C4528", leaf: "4B8B45", sage: "B8CDB9",
  gold: "BD9028", cream: "F8F1E9", emerald: "063F2E", white: "FFFFFF", mist: "EDF2EC",
};
const THEME = {
  name: "Shaji Creative Labs", headFontFace: "Calibri", bodyFontFace: "Calibri",
  colors: { dk1: B.botanical, lt1: B.white, dk2: B.forest, lt2: B.cream,
    accent1: B.forest, accent2: B.leaf, accent3: B.gold, accent4: B.sage, accent5: B.emerald, accent6: B.botanical,
    hlink: B.forest, folHlink: B.botanical },
};
const CODE_FONT = "Courier New";
const W = 13.333, H = 7.5;

// `code` in a string becomes a monospace run
function runs(text, base, codeColor) {
  const out = [];
  const re = /``\s?(.+?)\s?``|`([^`]+)`/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ text: text.slice(last, m.index), options: { ...base } });
    out.push({ text: m[1] || m[2], options: { ...base, fontFace: CODE_FONT, color: codeColor, bold: true } });
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ text: text.slice(last), options: { ...base } });
  return out;
}
function bulletRuns(items, base, codeColor, gap = 10) {
  const all = [];
  items.forEach((t, i) => {
    const r = runs(t, base, codeColor);
    r[0].options = { ...r[0].options, bullet: { indent: 18 }, paraSpaceAfter: gap };
    if (i < items.length - 1) r[r.length - 1].options = { ...r[r.length - 1].options, breakLine: true };
    all.push(...r);
  });
  return all;
}
const shadow = () => ({ type: "outer", color: "000000", opacity: 0.12, blur: 8, offset: 2, angle: 90 });

function buildDeck(mod) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.author = "Shaji Creative Labs";
  pres.company = "Shaji Creative Labs";
  pres.title = `Module ${mod.num}: ${mod.title}`;
  pres.subject = "NB News: learn web development by building a news website";
  const C = pres.SchemeColor;
  const footer = `Module ${mod.num} · ${mod.title}`;

  pres.defineSlideMaster({
    title: "Dark", background: { color: B.emerald },
    objects: [],
  });
  pres.defineSlideMaster({
    title: "Section", background: { color: B.emerald },
    objects: [
      { image: { path: A("logo-dark.jpg"), x: 8.55, y: 1.35, w: 4.4, h: 4.4, altText: "Shaji Creative Labs logo" } },
      { placeholder: { options: { name: "label", type: "body", x: 0.8, y: 1.9, w: 7.4, h: 0.6, fontSize: 18, bold: true, color: B.gold, charSpacing: 4, margin: 0, valign: "bottom", align: "left" }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.6, w: 7.4, h: 1.9, fontSize: 40, bold: true, color: B.cream, margin: 0, valign: "top", align: "left" }, text: "" } },
      { placeholder: { options: { name: "sub", type: "body", x: 0.8, y: 4.6, w: 7.2, h: 1.2, fontSize: 18, color: B.sage, margin: 0, valign: "top", align: "left" }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "Content", background: { color: B.cream },
    margin: [0.5, 0.6, 0.8, 0.6],
    objects: [
      { image: { path: A("wordmark.png"), x: 11.55, y: 6.78, w: 1.15, h: 0.63, altText: "Shaji Creative Labs" } },
      { text: { text: footer, options: { x: 0.6, y: 6.95, w: 8, h: 0.35, fontSize: 11, color: B.botanical, margin: 0 } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.45, w: 12.1, h: 0.9, fontSize: 34, bold: true, color: B.forest, margin: 0, valign: "middle", align: "left" }, text: "" } },
    ],
    slideNumber: { x: 10.9, y: 6.95, w: 0.5, h: 0.35, fontSize: 11, color: B.botanical, align: "right" },
  });

  const sec = (t) => pres.addSection({ title: t });
  let section = "Introduction";
  sec(section);
  const add = (master) => pres.addSlide({ masterName: master, sectionTitle: section });

  // ── Title slide
  {
    const s = add("Dark");
    s.addImage({ path: A("logo-dark.jpg"), x: 0.55, y: 0.9, w: 5.7, h: 5.7, altText: "Shaji Creative Labs logo" });
    s.addText(`MODULE ${mod.num}`, { x: 6.8, y: 1.3, w: 6, h: 0.5, fontSize: 18, bold: true, color: B.gold, charSpacing: 6, margin: 0, isTextBox: true });
    s.addText(mod.title, { x: 6.8, y: 1.85, w: 6.1, h: 1.9, fontSize: 44, bold: true, color: B.cream, margin: 0, valign: "top", fit: "none", isTextBox: true });
    s.addText(mod.days, { x: 6.8, y: 3.8, w: 6, h: 0.45, fontSize: 18, color: B.sage, margin: 0, isTextBox: true });
    s.addText(mod.tagline, { x: 6.8, y: 4.35, w: 5.9, h: 1.2, fontSize: 18, color: B.cream, margin: 0, valign: "top", isTextBox: true });
    s.addText("Shaji Creative Labs  ·  Coding for Future program", { x: 6.8, y: 6.1, w: 6, h: 0.4, fontSize: 14, color: B.gold, margin: 0, isTextBox: true });
    s.addNotes(`Module ${mod.num}: ${mod.title}. ${mod.tagline}. Every lesson adds a piece to NB News, the course's news channel website.`);
  }

  // ── Roadmap
  {
    const s = add("Content");
    s.addText("What you will build", { placeholder: "title" });
    const items = mod.roadmap;
    const half = Math.ceil(items.length / 2);
    const rows = items.length > 4 ? [items.slice(0, half), items.slice(half)] : [items];
    const cardH = rows.length === 1 ? 3.0 : 2.35;
    const gap = 0.3;
    rows.forEach((row, ri) => {
      const perRow = rows[0].length;
      const w = (12.1 - gap * (perRow - 1)) / perRow;
      row.forEach(([label, lesson, build], i) => {
        const x = 0.6 + i * (w + gap);
        const y = (rows.length === 1 ? 2.0 : 1.65) + ri * (cardH + 0.3);
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: cardH, fill: { color: B.white }, rectRadius: 0.12, line: { color: B.sage, width: 0.75 }, shadow: shadow(), objectName: `card ${label}` });
        s.addText(label.toUpperCase(), { x: x + 0.25, y: y + 0.2, w: w - 0.5, h: 0.35, fontSize: 13, bold: true, color: "3D7A38", charSpacing: 3, margin: 0, isTextBox: true });
        s.addText(lesson, { x: x + 0.25, y: y + 0.6, w: w - 0.5, h: rows.length === 1 ? 1.2 : 0.85, fontSize: 18, bold: true, color: B.forest, margin: 0, valign: "top", isTextBox: true });
        const by = y + (rows.length === 1 ? 1.8 : 1.5);
        s.addText([{ text: "NB News: ", options: { bold: true, color: B.botanical } }, { text: build, options: { color: B.botanical } }],
          { x: x + 0.25, y: by, w: w - 0.5, h: cardH - (by - y) - 0.15, fontSize: 14, margin: 0, valign: "top", isTextBox: true });
      });
    });
    s.addNotes("The roadmap for this module. Each lesson ends with a step that adds to the NB News website, so learners always see where the new idea goes.");
  }

  // ── Body slides
  for (const sl of mod.slides) {
    if (sl.type === "section") { section = `${sl.label}: ${sl.title}`; sec(section); }
    const s = add(sl.type === "section" ? "Section" : sl.type === "recap" ? "Dark" : "Content");
    if (sl.type !== "section" && sl.type !== "recap") s.addText(sl.title, { placeholder: "title" });

    if (sl.type === "section") {
      s.addText(sl.label.toUpperCase(), { placeholder: "label" });
      s.addText(sl.title, { placeholder: "title" });
      s.addText(sl.sub, { placeholder: "sub" });
    }

    if (sl.type === "concept") {
      s.addText(bulletRuns(sl.bullets, { fontSize: 18, color: B.botanical }, B.forest, 12),
        { x: 0.6, y: 1.6, w: 5.6, h: 4.9, valign: "top", margin: 0, objectName: "key points", isTextBox: true });
      const lines = sl.code.split("\n"), maxLen = Math.max(...lines.map((l) => l.length));
      const codeSize = Math.max(12, Math.min(17, Math.floor(5.6 * 72 / (0.6 * maxLen)), Math.floor(4.3 * 72 / (1.22 * lines.length))));
      const panelH = Math.min(4.75, Math.max(3.0, lines.length * codeSize * 1.22 / 72 + 0.55));
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.55, y: 1.55, w: 6.15, h: panelH, fill: { color: B.emerald }, rectRadius: 0.1, shadow: shadow(), objectName: "code panel" });
      s.addText(sl.code, { x: 6.8, y: 1.78, w: 5.75, h: panelH - 0.4, fontFace: CODE_FONT, fontSize: codeSize, color: B.cream, valign: "top", margin: 0, objectName: "code", isTextBox: true });
      if (sl.caption) s.addText(sl.caption, { x: 6.55, y: 1.55 + panelH + 0.12, w: 6.15, h: 0.35, fontSize: 12, italic: true, color: B.botanical, margin: 0, isTextBox: true });
    }

    if (sl.type === "cards") {
      const n = sl.cards.length, gap = 0.35, w = (12.1 - gap * (n - 1)) / n;
      sl.cards.forEach(([h, t], i) => {
        const x = 0.6 + i * (w + gap), y = 1.75;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 4.3, fill: { color: B.white }, rectRadius: 0.12, line: { color: B.sage, width: 0.75 }, shadow: shadow(), objectName: `card ${i + 1}` });
        s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: y + 0.4, w: 0.8, h: 0.8, fill: { color: B.forest }, objectName: `badge ${i + 1}` });
        s.addText(String(i + 1), { x: x + 0.35, y: y + 0.4, w: 0.8, h: 0.8, fontSize: 24, bold: true, color: B.cream, align: "center", valign: "middle", margin: 0, isTextBox: true });
        s.addText(runs(h, { fontSize: 22, bold: true, color: B.forest }, B.forest), { x: x + 0.35, y: y + 1.45, w: w - 0.7, h: 0.9, valign: "top", margin: 0, isTextBox: true });
        s.addText(runs(t, { fontSize: 16, color: B.botanical }, B.forest), { x: x + 0.35, y: y + 2.4, w: w - 0.7, h: 1.75, valign: "top", margin: 0, isTextBox: true });
      });
    }

    if (sl.type === "cards4") {
      const gap = 0.3, w = (12.1 - gap * 3) / 4;
      sl.cards.forEach(([h, t], i) => {
        const x = 0.6 + i * (w + gap), y = 2.0;
        const dark = i % 2 === 0;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 3.4, fill: { color: dark ? B.forest : B.white }, line: { color: B.forest, width: 1 }, rectRadius: 0.12, shadow: shadow(), objectName: `tile ${h}` });
        s.addText(h.charAt(0), { x, y: y + 0.3, w, h: 1.3, fontSize: 66, bold: true, color: dark ? B.gold : B.forest, align: "center", margin: 0, isTextBox: true });
        s.addText(h, { x, y: y + 1.65, w, h: 0.6, fontSize: 24, bold: true, color: dark ? B.cream : B.forest, align: "center", margin: 0, isTextBox: true });
        s.addText(t, { x: x + 0.2, y: y + 2.4, w: w - 0.4, h: 0.6, fontFace: CODE_FONT, fontSize: 16, bold: true, color: dark ? B.sage : B.botanical, align: "center", margin: 0, isTextBox: true });
      });
      s.addText("SQL keywords are written in capitals by habit. Every statement ends with a semicolon.", { x: 0.6, y: 5.85, w: 12.1, h: 0.5, fontSize: 16, color: B.botanical, margin: 0, isTextBox: true });
    }

    if (sl.type === "compare") {
      const w = 5.9;
      const ph = Math.max(3.4, Math.min(4.85, 1.6 + 0.62 * Math.max(sl.left[1].length, sl.right[1].length)));
      [sl.left, sl.right].forEach(([h, items], i) => {
        const x = 0.6 + i * (w + 0.3), dark = i === 1;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w, h: ph, fill: { color: dark ? B.forest : B.white }, line: { color: B.forest, width: 1 }, rectRadius: 0.12, shadow: shadow(), objectName: `${h} panel` });
        s.addText(runs(h, { fontSize: 24, bold: true, color: dark ? B.cream : B.forest }, dark ? B.gold : B.forest), { x: x + 0.4, y: 1.85, w: w - 0.8, h: 0.7, margin: 0, valign: "middle", isTextBox: true });
        s.addText(bulletRuns(items, { fontSize: 17, color: dark ? B.cream : B.botanical }, dark ? B.sage : B.forest, 12),
          { x: x + 0.4, y: 2.7, w: w - 0.8, h: ph - 1.25, valign: "top", margin: 0, isTextBox: true });
      });
    }

    if (sl.type === "table") {
      const head = sl.header.map((t) => ({ text: t, options: { bold: true, color: B.cream, fill: { color: B.forest }, fontFace: CODE_FONT, fontSize: 15 } }));
      const body = sl.rows.map((r, ri) => r.map((t) => ({ text: t, options: { color: B.botanical, fill: { color: ri % 2 ? B.mist : B.white }, fontSize: 15 } })));
      s.addTable([head, ...body], { x: 0.6, y: 1.7, colW: [0.8, 2.0, 6.3, 1.2, 1.8], rowH: 0.55, border: { type: "solid", pt: 0.75, color: B.sage }, valign: "middle", margin: [0.04, 0.12, 0.04, 0.12], objectName: "stories table" });
      s.addText(runs(sl.caption, { fontSize: 16, color: B.botanical }, B.forest), { x: 0.6, y: 5.0, w: 12.1, h: 0.9, valign: "top", margin: 0, isTextBox: true });
    }

    if (sl.type === "practice" || sl.type === "build") {
      const items = sl.type === "practice" ? sl.items : sl.steps;
      const n = items.length;
      const rowH = Math.min(0.95, 4.9 / n);
      if (sl.type === "build") {
        s.addShape(pres.shapes.LINE, { x: 0.6 + 0.3, y: 1.75 + rowH / 2, w: 0, h: rowH * (n - 1), line: { color: B.sage, width: 3 }, objectName: "timeline" });
      }
      items.forEach((t, i) => {
        const y = 1.65 + i * rowH;
        if (sl.type === "build") {
          s.addShape(pres.shapes.OVAL, { x: 0.6, y: y + (rowH - 0.6) / 2, w: 0.6, h: 0.6, fill: { color: B.forest }, line: { color: B.cream, width: 2 }, objectName: `step ${i + 1}` });
        } else {
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: y + (rowH - 0.6) / 2, w: 0.6, h: 0.6, fill: { color: B.gold }, rectRadius: 0.08, objectName: `item ${i + 1}` });
        }
        s.addText(String(i + 1), { x: 0.6, y: y + (rowH - 0.6) / 2, w: 0.6, h: 0.6, fontSize: 18, bold: true, color: sl.type === "build" ? B.cream : B.emerald, align: "center", valign: "middle", margin: 0, isTextBox: true });
        s.addText(runs(t, { fontSize: 18, color: B.botanical }, B.forest), { x: 1.45, y, w: sl.type === "build" ? 7.6 : 11.2, h: rowH, valign: "middle", margin: 0, isTextBox: true });
      });
      if (sl.type === "build") {
        s.addImage({ path: A("logo-cream.png"), x: 9.6, y: 1.75, w: 3.1, h: 3.1, altText: "Shaji Creative Labs logo" });
        s.addText("Every lesson adds a piece to NB News", { x: 9.6, y: 5.0, w: 3.1, h: 0.8, fontSize: 14, italic: true, color: B.botanical, align: "center", margin: 0, isTextBox: true });
      }
    }

    if (sl.type === "recap") {
      s.addText(sl.title, { x: 0.8, y: 0.55, w: 11.7, h: 0.9, fontSize: 36, bold: true, color: B.cream, margin: 0, isTextBox: true });
      const w = 5.75;
      sl.items.forEach((t, i) => {
        const x = 0.8 + (i % 2) * (w + 0.3), y = 1.75 + Math.floor(i / 2) * 1.85;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 1.55, fill: { color: B.forest }, line: { color: "2E6B4A", width: 1 }, rectRadius: 0.1, objectName: `point ${i + 1}` });
        s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.45, w: 0.65, h: 0.65, fill: { color: B.gold }, objectName: `tick ${i + 1}` });
        s.addText("✓", { x: x + 0.3, y: y + 0.45, w: 0.65, h: 0.65, fontSize: 20, bold: true, color: B.emerald, align: "center", valign: "middle", margin: 0, isTextBox: true });
        s.addText(t, { x: x + 1.2, y: y + 0.15, w: w - 1.45, h: 1.25, fontSize: 17, color: B.cream, valign: "middle", margin: 0, isTextBox: true });
      });
      s.addText(sl.next, { x: 0.8, y: 5.6, w: 11.7, h: 0.6, fontSize: 20, bold: true, color: B.gold, margin: 0, isTextBox: true });
    }

    if (sl.notes) s.addNotes(sl.notes);
  }

  // ── Closing / credits
  section = "Credits"; sec(section);
  {
    const s = add("Dark");
    s.addImage({ path: A("logo-dark.jpg"), x: 0.8, y: 1.2, w: 4.9, h: 4.9, altText: "Shaji Creative Labs logo" });
    s.addText("Keep building NB News", { x: 6.3, y: 1.5, w: 6.4, h: 0.9, fontSize: 36, bold: true, color: B.cream, margin: 0, isTextBox: true });
    s.addText([
      { text: "Course and examples by Shaji Creative Labs for the Coding for Future program.", options: { breakLine: true, paraSpaceAfter: 12 } },
      { text: "Lessons, class files and the learner handout:", options: { breakLine: true } },
      { text: "github.com/ShajiHub/news-channel", options: { color: B.gold, bold: true, breakLine: true, paraSpaceAfter: 12 } },
      { text: "See the finished site:", options: { breakLine: true } },
      { text: "shajihub.github.io/news-channel", options: { color: B.gold, bold: true } },
    ], { x: 6.3, y: 2.6, w: 6.4, h: 3.0, fontSize: 18, color: B.sage, valign: "top", margin: 0, isTextBox: true });
    s.addText("Slides organised with help from Claude, an AI assistant. All teaching content is Shaji Creative Labs' own.", { x: 6.3, y: 5.9, w: 6.4, h: 0.6, fontSize: 12, color: B.sage, margin: 0, isTextBox: true });
  }

  const file = path.join(OUT, `module-${String(mod.num).padStart(2, "0")}-${mod.slug.replace(/^module-\d+-/, "")}.pptx`);
  return pres.writeFile({ fileName: file }).then(async () => { await applyTheme(file, THEME); return file; });
}

(async () => {
  for (const m of modules) console.log(await buildDeck(m));
})();
