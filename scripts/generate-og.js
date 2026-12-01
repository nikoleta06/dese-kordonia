/* ===== Δέσε Κορδόνια — παραγωγή OG images (κάρτες κοινοποίησης) =====

   Φτιάχνει μία μοναδική εικόνα 1200×630 ανά άρθρο και ανά γλώσσα, στα χρώματα
   του site, με τον τίτλο και την κατηγορία του άρθρου. Είναι η εικόνα που
   βλέπει κάποιος όταν του στέλνεις τον σύνδεσμο σε Facebook, WhatsApp, X κ.λπ.

   Τρέχει αυτόματα στο τέλος κάθε build (δες .eleventy.js) ή χειροκίνητα με
   `npm run og`. Οι κάρτες γράφονται στο _site/images/og/ και ΔΕΝ μπαίνουν στο
   git — παράγονται από την αρχή σε κάθε deploy.

   Τα δεδομένα (τίτλος, κατηγορία) έρχονται από το src/_data/postsData.js, οπότε
   ένα νέο άρθρο αποκτά κάρτα χωρίς καμία επιπλέον ενέργεια.

   Το ίδιο και οι αγώνες (src/_data/races.js): μία κάρτα ανά αγώνα και γλώσσα,
   images/og/agonas-<id>.png και agonas-<id>-en.png, με το είδος του αγώνα, το όνομα,
   τις αποστάσεις και τον μήνα. Ο μήνας και όχι η ημερομηνία, για να μην παλιώνει. */

const fs = require("fs");
const path = require("path");
const satori = require("satori").default || require("satori");
const { Resvg } = require("@resvg/resvg-js");
const postsData = require("../src/_data/postsData.js");
const races = require("../src/_data/races.js");

/* Αύξησε το όταν αλλάξει ο σχεδιασμός της κάρτας, ώστε να ξαναφτιαχτούν όλες. */
const TEMPLATE_VERSION = 4;

const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "_site", "images", "og");
const MANIFEST = path.join(OUT_DIR, ".manifest.json");

const C = {
  bg: "#0f1115",
  surface: "#181b22",
  accent: "#ff5722",
  accent2: "#ffa000",
  text: "#f2f3f5",
  dim: "#aab0bb",
};

/* Ίδιες γραμματοσειρές με το site: Roboto Condensed στους τίτλους, Inter στο κείμενο. */
const fonts = [
  { name: "Roboto Condensed", weight: 600, style: "normal", data: fs.readFileSync(path.join(ROOT, "build/fonts/RobotoCondensed-600.ttf")) },
  { name: "Roboto Condensed", weight: 700, style: "normal", data: fs.readFileSync(path.join(ROOT, "build/fonts/RobotoCondensed-700.ttf")) },
  { name: "Inter", weight: 400, style: "normal", data: fs.readFileSync(path.join(ROOT, "build/fonts/Inter-400.ttf")) },
];

const logoDataUri =
  "data:image/png;base64," + fs.readFileSync(path.join(ROOT, "images/logo.png")).toString("base64");

/* Ελληνικά κεφαλαία: ο τόνος φεύγει («Επιστήμη» -> «ΕΠΙΣΤΗΜΗ»), τα διαλυτικά μένουν.
   Ο browser το κάνει μόνος του με text-transform σε lang="el", το satori όχι — οπότε
   μετατρέπουμε εμείς το κείμενο πριν του το δώσουμε. */
function upper(s) {
  return s.toUpperCase().normalize("NFD").replace(/[̀́͂̈́]/g, "").normalize("NFC");
}

/* Μικροί βοηθοί για να γράφονται τα στοιχεία της κάρτας πιο ευανάγνωστα. */
const el = (type, style, children) => ({ type, props: { style, children } });
const img = (style, src) => ({ type: "img", props: { style, src } });

/* Μεγάλοι τίτλοι χρειάζονται μικρότερα γράμματα για να χωρέσουν σε 3–4 σειρές. */
function titleSize(title) {
  const n = title.length;
  if (n <= 42) return 78;
  if (n <= 60) return 70;
  if (n <= 85) return 60;
  return 52;
}

function card({ title, category, meta }) {
  return el("div", {
    display: "flex", flexDirection: "column", width: "1200px", height: "630px",
    backgroundColor: C.bg, color: C.text, fontFamily: "Roboto Condensed", position: "relative",
  }, [
    /* Πορτοκαλί λωρίδα στο αριστερό άκρο — το σήμα κατατεθέν του site */
    el("div", {
      position: "absolute", left: 0, top: 0, width: "14px", height: "630px",
      backgroundImage: `linear-gradient(180deg, ${C.accent} 0%, ${C.accent2} 100%)`,
    }),
    /* Απαλή λάμψη πάνω δεξιά, για να μη μοιάζει επίπεδο σκέτο ορθογώνιο */
    el("div", {
      position: "absolute", right: "-200px", top: "-210px", width: "620px", height: "620px",
      borderRadius: "310px", backgroundColor: C.accent, opacity: 0.11,
    }),
    el("div", {
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "1200px", height: "630px", padding: "62px 76px 58px 82px",
    }, [
      /* Κεφαλίδα: λογότυπο + λεκτικό σήμα */
      el("div", { display: "flex", alignItems: "center" }, [
        img({ width: "62px", height: "58px", marginRight: "20px" }, logoDataUri),
        el("div", { display: "flex", fontSize: "34px", fontWeight: 700, letterSpacing: "1.5px" }, [
          el("span", {}, upper("Δέσε")),
          el("span", { color: C.accent }, "."),
          el("span", {}, upper("Κορδόνια")),
        ]),
      ]),
      /* Σώμα: κατηγορία και τίτλος */
      el("div", { display: "flex", flexDirection: "column" }, [
        el("div", {
          display: "flex", fontSize: "23px", fontWeight: 700, color: C.accent,
          letterSpacing: "3.5px", marginBottom: "22px",
        }, upper(category)),
        el("div", {
          display: "flex", fontSize: `${titleSize(title)}px`, fontWeight: 700,
          lineHeight: 1.17, letterSpacing: "-0.4px", color: "#ffffff",
        }, title),
        /* Αγώνες: αποστάσεις και μήνας κάτω από το όνομα */
        ...(meta ? [el("div", {
          display: "flex", fontFamily: "Inter", fontSize: "30px", color: C.dim, marginTop: "22px",
        }, meta)] : []),
      ]),
      /* Υποσέλιδο */
      el("div", { display: "flex", alignItems: "center" }, [
        el("div", { width: "46px", height: "3px", backgroundColor: C.accent, marginRight: "18px" }),
        el("div", { display: "flex", fontFamily: "Inter", fontSize: "24px", color: C.dim, letterSpacing: "0.4px" }, "desekordonia.com"),
      ]),
    ]),
  ]);
}

async function render(spec, outFile) {
  const svg = await satori(card(spec), { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  fs.writeFileSync(outFile, png);
  return png.length;
}

/* Όλες οι κάρτες που πρέπει να υπάρχουν: κάθε άρθρο × 2 γλώσσες. */
function allCards() {
  const list = [];
  for (const p of postsData.posts) {
    for (const lang of ["el", "en"]) {
      list.push({
        file: p.slug + (lang === "en" ? "-en" : "") + ".png",
        title: p.feed[lang].title,
        category: postsData.cats[p.cat][lang],
      });
    }
  }
  /* Αγώνες: «ΑΓΩΝΑΣ ΔΡΟΜΟΥ · ΓΕΡΜΑΝΙΑ», το όνομα, «42,2 χλμ · Άσφαλτος · Σεπτέμβριος» */
  const kind = {
    road: { el: "Αγώνας δρόμου", en: "Road race" },
    mountain: { el: "Ορεινός αγώνας", en: "Mountain race" },
    ultra: { el: "Υπερμαραθώνιος", en: "Ultra" },
  };
  for (const r of races.list) {
    for (const lang of ["el", "en"]) {
      list.push({
        file: "agonas-" + r.id + (lang === "en" ? "-en" : "") + ".png",
        title: r.name[lang],
        category: kind[r.type][lang] + (r.country ? " · " + r.country[lang] : ""),
        meta: r.specs[lang] + " · " + races.monthNames[lang][r.month - 1],
      });
    }
  }
  return list;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let manifest = {};
  try { manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8")); } catch (e) { /* πρώτη φορά */ }

  const next = {};
  let made = 0, kept = 0, bytes = 0;

  for (const c of allCards()) {
    const key = JSON.stringify([TEMPLATE_VERSION, c.title, c.category, c.meta || ""]);
    next[c.file] = key;
    const target = path.join(OUT_DIR, c.file);
    if (manifest[c.file] === key && fs.existsSync(target)) { kept++; continue; }
    bytes += await render(c, target);
    made++;
  }

  /* Καθάρισμα καρτών από άρθρα που δεν υπάρχουν πια */
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (f.endsWith(".png") && !next[f]) fs.unlinkSync(path.join(OUT_DIR, f));
  }

  fs.writeFileSync(MANIFEST, JSON.stringify(next, null, 2));
  const avg = made ? ` (~${Math.round(bytes / made / 1024)}KB η καθεμία)` : "";
  console.log(`[og] ${made} νέες κάρτες, ${kept} αμετάβλητες${avg}`);
}

module.exports = main;

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
