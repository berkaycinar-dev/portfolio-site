#!/usr/bin/env node
/*
  Static pages for the blog (no dependencies, Node 18+).

    node scripts/build-posts.mjs            build
    node scripts/build-posts.mjs --github   also refresh the project commit counts in content/data.js
                                            (GitHub API, no token needed for public repos)

  What it does:
    - blog/<slug>.html for every post in content/posts.js (served as /blog/<slug>):
      own <title>, description, Open Graph tags and canonical; the Turkish post text is written
      into the HTML so it can be read without JavaScript. blog.js still switches it to English.
    - removes blog/<slug>.html files whose post no longer exists
    - fills the static parts of index.html (facts, latest post, featured project) and
      blog.html (first page of the list) from data.js / posts.js, between <!-- build:x --> markers
    - writes sitemap.xml (all pages + posts, with lastmod)

  Run it after adding or editing a post (or after changing data.js), then commit the result:
  Vercel serves the repository as is, there is no build step there.
*/
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.berkaycinar.dev";
const PAGES = [
  { url: "/", file: "index.html" },
  { url: "/about", file: "about.html" },
  { url: "/projects", file: "projects.html" },
  { url: "/experience", file: "experience.html" },
  { url: "/skills", file: "skills.html" },
  { url: "/blog", file: "blog.html" },
  { url: "/contact", file: "contact.html" }
];

const rel = (...p) => path.join(ROOT, ...p);
const read = (f) => fs.readFileSync(rel(f), "utf8");
const write = (f, s) => fs.writeFileSync(rel(f), s);

/* ---------- load the content files the same way the browser does ---------- */
function load(file, key) {
  const window = {};
  vm.runInNewContext(read(file), { window }, { filename: file });
  return window[key];
}

/* ---------- --github: refresh commit counts in data.js ---------- */
async function countCommits(repo) {
  const r = await fetch("https://api.github.com/repos/" + repo + "/commits?per_page=1", {
    headers: { "User-Agent": "portfolio-build", Accept: "application/vnd.github+json" }
  });
  if (!r.ok) throw new Error(repo + ": HTTP " + r.status);
  const last = (r.headers.get("link") || "").match(/[?&]page=(\d+)[^>]*>;\s*rel="last"/);
  return last ? +last[1] : (await r.json()).length;
}
async function refreshCommits() {
  let src = read("content/data.js");
  const repos = (load("content/data.js", "SITE").projects || [])
    .map((p) => (p.github || "").match(/^https:\/\/github\.com\/([^\/"]+\/[^\/"#?]+)$/))
    .filter(Boolean).map((m) => m[1]);
  for (const repo of repos) {
    let n;
    try { n = await countCommits(repo); } catch (e) { console.warn("  skipped " + e.message); continue; }
    const url = "https://github.com/" + repo;
    const esc = url.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&");
    // drop an old count, then write the new one right after the github line
    src = src.replace(new RegExp('(github: "' + esc + '"),\\n\\s*commits: \\d+(,?)'), "$1$2");
    src = src.replace(new RegExp('(\\n(\\s*)github: "' + esc + '")(,?)'), (m, a, ind, comma) => a + ",\n" + ind + "commits: " + n + comma);
    console.log("  " + repo + ": " + n + " commits");
  }
  write("content/data.js", src);
}

/* ---------- helpers ---------- */
const escText = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => escText(s).replace(/"/g, "&quot;");
const tr = (v) => (v == null ? "" : typeof v === "string" ? v : v.tr != null ? v.tr : "");
const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
const postUrl = (p) => "/blog/" + encodeURIComponent(p.slug);
const today = () => {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
/* replace what is between <!-- build:name --> and <!-- /build:name --> */
function fillMarker(html, name, inner, file) {
  const re = new RegExp("(<!-- build:" + name + " -->)[\\s\\S]*?(<!-- /build:" + name + " -->)");
  if (!re.test(html)) throw new Error(file + ": marker build:" + name + " not found");
  return html.replace(re, (m, a, b) => a + inner + b);
}

/* ---------- the same markup site.js / blog.js render (Turkish) ---------- */
const meta = (p) =>
  '<div class="meta">' + (p.issue ? "<span>Hafta " + p.issue + "</span>" : "") +
  "<span>" + fmtDate(p.date) + "</span><span>" + p.tag + "</span></div>";

const card = (p, h) =>
  '<a class="post" href="' + postUrl(p) + '">' + meta(p) +
  "<h" + h + ' class="ttl">' + p.title + "</h" + h + ">" +
  "<p>" + p.summary + "</p>" +
  '<span class="more">Yazıyı oku →</span></a>';

function pager(cur, total) {
  if (total < 2) return "";
  const url = (n) => (n === 1 ? "/blog" : "/blog?page=" + n);
  const nums = [];
  let last = 0;
  for (let n = 1; n <= total; n++) {
    if (n === 1 || n === total || Math.abs(n - cur) <= 1) {
      if (last && n - last > 1) nums.push('<span class="gap">…</span>');
      nums.push(n === cur ? '<span class="cur" aria-current="page">' + n + "</span>" : '<a href="' + url(n) + '">' + n + "</a>");
      last = n;
    }
  }
  return '<nav class="pager" aria-label="Sayfalar">' +
    (cur > 1 ? '<a href="' + url(cur - 1) + '" rel="prev">← Önceki</a>' : '<span class="off">← Önceki</span>') +
    nums.join("") +
    (cur < total ? '<a href="' + url(cur + 1) + '" rel="next">Sonraki →</a>' : '<span class="off">Sonraki →</span>') +
    "</nav>";
}

function projItem(p, i, h) {
  const ext = (url, label) => '<a class="lnk" href="' + url + '" target="_blank" rel="noopener">' + label + "</a>";
  let links = "";
  if (p.demo) links += ext(p.demo, "Canlı demo ↗");
  if (p.github) links += ext(p.github, "GitHub ↗");
  const badge = p.live || p.demo ? '<span class="badge">Canlı</span>' : "";
  return '<article class="proj"><span class="n">' + String(i + 1).padStart(2, "0") + "</span><div>" +
    "<h" + h + ' class="ttl">' + tr(p.name) + badge + "</h" + h + ">" +
    (p.summary ? '<p class="desc-short">' + tr(p.summary) + "</p>" : "") +
    '<p class="desc-full">' + tr(p.desc) + "</p>" +
    (p.tech ? '<span class="st">' + p.tech + "</span>" : "") +
    '</div><div class="links">' + links + "</div></article>";
}
function sortedProjects(list) {
  return list.map((p, i) => ({ p, i }))
    .sort((a, b) => (b.p.commits != null ? b.p.commits : -1) - (a.p.commits != null ? a.p.commits : -1) || a.i - b.i)
    .map((x) => x.p);
}

/* ---------- post page ---------- */
function postPage(template, p, older, newer) {
  const url = SITE + postUrl(p);
  let h = template;
  const rep = (re, to, label) => {
    if (!re.test(h)) throw new Error("blog.html template: " + label + " not found");
    h = h.replace(re, to);
  };
  rep(/https:\/\/www\.berkaycinar\.dev\/blog(\?lang=en)?"/g, (m, q) => url + (q || "") + '"', "blog URL");
  rep(/<meta property="og:type" content="website">/, '<meta property="og:type" content="article">\n<meta property="article:published_time" content="' + p.date + '">', "og:type");
  rep(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + escAttr(p.title) + '">', "og:title");
  rep(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + escAttr(p.summary) + '">', "og:description");
  rep(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + escAttr(p.summary) + '">', "description");
  rep(/<title>[^<]*<\/title>/, "<title>" + escText(p.title) + " — Berkay Çınar</title>", "title");
  rep(/<script src="\/content\/data\.js" defer><\/script>\n/, "", "data.js script");
  const article =
    '<article id="post" class="article" data-slug="' + escAttr(p.slug) + '" data-dyn>' +
    meta(p) +
    '<h1 class="page">' + p.title + "</h1>" +
    '<div class="prose">' + p.body + "</div>" +
    '<nav class="pn">' +
      (older ? '<a href="' + postUrl(older) + '"><small>← Önceki yazı</small>' + older.title + "</a>" : "<span></span>") +
      (newer ? '<a class="r" href="' + postUrl(newer) + '"><small>Sonraki yazı →</small>' + newer.title + "</a>" : "<span></span>") +
    "</nav>" +
    '<p><a class="more" href="/blog">← Tüm yazılar</a></p>' +
    "</article>";
  rep(/<main class="wrap" id="main">[\s\S]*?<\/main>/, '<main class="wrap" id="main">\n' + article + "\n</main>", "main");
  return h;
}

/* ---------- lastmod: last commit date of the file, today if it has uncommitted changes ---------- */
function fileDate(file) {
  try {
    const dirty = execFileSync("git", ["-C", ROOT, "status", "--porcelain", "--", file], { encoding: "utf8" }).trim();
    if (dirty) return today();
    const d = execFileSync("git", ["-C", ROOT, "log", "-1", "--format=%cs", "--", file], { encoding: "utf8" }).trim();
    return d || today();
  } catch (e) {
    return today();
  }
}

/* ---------- main ---------- */
async function main() {
  if (process.argv.includes("--github")) {
    console.log("Refreshing commit counts from GitHub…");
    await refreshCommits();
  }

  const SITEDATA = load("content/data.js", "SITE");
  const posts = load("content/posts.js", "POSTS").slice().sort((a, b) => b.date.localeCompare(a.date));
  const seen = new Set();
  for (const p of posts) {
    if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error("slug must be lowercase letters, digits and '-': " + p.slug);
    if (seen.has(p.slug)) throw new Error("duplicate slug: " + p.slug);
    seen.add(p.slug);
  }

  /* blog list (first page) */
  let blog = read("blog.html");
  const per = (SITEDATA.settings && SITEDATA.settings.postsPerPage) || 10;
  const total = Math.ceil(posts.length / per);
  blog = fillMarker(blog, "posts",
    posts.length ? posts.slice(0, per).map((p) => card(p, 2)).join("") + pager(1, total)
      : '<p class="empty">Henüz yazı yok. İlk yazı yakında burada olacak.</p>', "blog.html");
  write("blog.html", blog);

  /* home page */
  let home = read("index.html");
  const facts = ((SITEDATA.profile && SITEDATA.profile.facts) || []).map((f) => "<dt>" + tr(f.label) + "</dt><dd>" + tr(f.value) + "</dd>").join("");
  const projects = sortedProjects(SITEDATA.projects || []);
  /* every project needs a one-sentence summary for phones next to the full desc */
  for (const p of projects) {
    const s = p.summary;
    if (!s || !tr(s) || (typeof s === "object" && !s.en)) {
      console.warn("WARNING: project \"" + tr(p.name) + "\" has no summary" + (s && tr(s) ? " in English" : "") +
        " (content/data.js); phones will show the full desc.");
    }
  }
  let fi = projects.findIndex((p) => p.featured);
  if (fi < 0) fi = 0;
  home = fillMarker(home, "facts", facts, "index.html");
  home = fillMarker(home, "latest", posts.length ? card(posts[0], 3) : '<p class="empty">Henüz yazı yok. İlk yazı yakında burada olacak.</p>', "index.html");
  home = fillMarker(home, "featured", projects.length ? projItem(projects[fi], 0, 3) : "", "index.html");
  write("index.html", home);

  /* post pages */
  fs.mkdirSync(rel("blog"), { recursive: true });
  const template = blog;
  posts.forEach((p, i) => {
    write(path.join("blog", p.slug + ".html"), postPage(template, p, posts[i + 1], posts[i - 1]));
  });
  for (const f of fs.readdirSync(rel("blog"))) {
    if (f.endsWith(".html") && !seen.has(f.slice(0, -5))) {
      fs.unlinkSync(rel("blog", f));
      console.log("removed old page blog/" + f);
    }
  }

  /* sitemap */
  const newest = posts.length ? posts[0].date : "";
  const max = (a, b) => (a > b ? a : b);
  const urls = PAGES.map((pg) => {
    let d = fileDate(pg.file);
    if (pg.url === "/" || pg.url === "/blog") d = max(d, newest);
    return { loc: SITE + pg.url, lastmod: d };
  }).concat(posts.map((p) => ({ loc: SITE + postUrl(p), lastmod: p.date })));
  write("sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => "  <url><loc>" + u.loc + "</loc><lastmod>" + u.lastmod + "</lastmod></url>").join("\n") +
    "\n</urlset>\n");

  /* the CSP in vercel.json allows inline scripts only by hash: warn if a page has one it does not list */
  const csp = JSON.stringify(JSON.parse(read("vercel.json")).headers || []);
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"))
    .concat(fs.readdirSync(rel("blog")).filter((f) => f.endsWith(".html")).map((f) => "blog/" + f));
  for (const f of htmlFiles) {
    for (const m of read(f).matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
      const attrs = m[1] || "";
      if (/\ssrc=/.test(attrs) || /application\/ld\+json/.test(attrs)) continue;
      const hash = "sha256-" + createHash("sha256").update(m[2], "utf8").digest("base64");
      if (!csp.includes(hash)) console.warn("WARNING: " + f + " has an inline script whose hash is not in the CSP (vercel.json): '" + hash + "'");
    }
  }

  console.log("Built " + posts.length + " post page(s) in blog/, updated index.html, blog.html and sitemap.xml.");
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
