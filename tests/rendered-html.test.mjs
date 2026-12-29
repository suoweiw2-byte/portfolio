import assert from "node:assert/strict";
import test from "node:test";
import { access, readFile } from "node:fs/promises";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Suowei Wu — Product &amp; Experience Designer<\/title>/);
  assert.match(html, /Product &amp; Experience Designer/);
  assert.match(html, /Selected Work/);
  assert.match(html, /<h1 id="poster-title"><span class="sr-only">Suowei Wu<\/span>/);
  assert.match(html, /aria-label="Selected projects"/);
  assert.match(html, /aria-label="Pause carousel"/);
  assert.doesNotMatch(html, /poster-controls|Scroll to zoom|Drag to rotate/);
  assert.match(html, /aria-label="Filter selected work"/);
  assert.match(html, /aria-label="Gallery view"[^>]*aria-pressed="true"/);
  assert.match(html, /aria-label="Index view"/);
  const gallery = html.slice(html.indexOf('id="work"'), html.indexOf('id="about"'));
  assert.equal((gallery.match(/<article\b/g) ?? []).length, 7);
  assert.match(gallery, /href="\/clipsinsight"[^]*\/clipsinsight\/official-logo\.png[^]*Ranked view[^]*73\.47%/);
  assert.doesNotMatch(gallery, /clips-glass/);
  await access(new URL("../public/clipsinsight/official-logo.png", import.meta.url));
  assert.match(html, /href="\/when-the-linden-blooms"/);
  assert.match(html, /src="\/when-the-linden-blooms\/Stills\/17-homecoming.jpg"/);
  assert.match(html, /Play Cigarettes/);
  assert.match(html, /href="\/nba-attendance"/);
  assert.match(html, /id="work"/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/suowei-wu-02771b342"/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
  assert.match(html, /href="\/Suowei-Wu-Resume\.pdf"/);
  assert.match(html, /href="\/portfolio-website"/);
});

test("ClipsInsight renders the design evidence, interactive controls and case navigation", async () => {
  const response = await render("/clipsinsight");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<h1 id="ci-title">ClipsInsight<\/h1>/);
  assert.match(html, /aria-label="Reveal original interface"/);
  assert.match(html, /aria-label="Rank videos by"/);
  assert.match(html, /Views \/ followers/);
  assert.match(html, /The problem/);
  assert.match(html, /8 cards with 12 fields each/);
  assert.match(html, /The design challenge/);
  assert.match(html, /six design iterations/);
  assert.match(html, /approximately 20 creators/);
  assert.match(html, /Average search time fell from 60 seconds to 5 seconds/);
  assert.match(html.replace(/<!--.*?-->/g, ""), /≈92%/);
  assert.match(html, /partnered with an engineer to launch/);
  assert.match(html, /2\.40%/);
  assert.match(html, /1\.2 percentage points/);
  assert.match(html, /href="#reflection"/);
  assert.match(html, /id="comparable-content"[^]*id="reflection"[^]*Proposed label change[^]*href="\/srd-website-redesign"/);
  assert.doesNotMatch(html, /ci-compare-tools|ci-highlighter|ci-decisions/);
  for (const file of ["bulk-analysis-current", "single-analysis-current", "ranked-view-clean-2x",
    "dataset-overview-crisp", "bulk-performance-context-crop-crisp", "performance-context-03-crisp",
    "performance-context-01-crisp", "comparable-high-performing-prototype"]) {
    assert.ok(html.includes(`/clipsinsight/${file}.png`), `missing ${file} evidence`);
  }
  assert.match(html, /href="\/srd-website-redesign"/);
  for (const flow of ["single", "bulk"]) {
    assert.ok(html.includes(`/clipsinsight/${flow}-analysis-walkthrough.mp4`));
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of html.matchAll(/(?:href="#|aria-controls=")([^"]+)"/g)) {
    assert.ok(ids.includes(id), `missing destination for #${id}`);
  }
  for (const [, path] of html.matchAll(/src="(\/(?:clipsinsight|work)\/[^"]+)"/g)) {
    await access(new URL(`../public${path}`, import.meta.url));
  }
});

test("UW SRD renders the redesign, working demo entry points and case navigation", async () => {
  const response = await render("/srd-website-redesign");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<h1 id="uw-title">UW Survey/);
  const chapters = ["problem", "design-challenge", "decisions", "research", "contact-design", "iteration", "outcome", "reflection"];
  const article = html.slice(html.indexOf("<article>"), html.indexOf("</article>"));
  let previous = -1;
  for (const id of chapters) {
    const index = article.indexOf(`id="${id}"`);
    assert.ok(index > previous, `missing or out of order SRD chapter ${id}`);
    assert.ok(html.includes(`href="#${id}"`));
    previous = index;
  }
  assert.match(article, /The problem[^]*six current projects[^]*426 families[^]*id="original-work"[^]*The design challenge/);
  assert.match(article, /11 px type · 44 px rows[^]*14 px type · 50 px rows/);
  assert.match(article, /id="reflection"[^]*Proposed project preview[^]*<summary>[^]*Annual interviews with 426 families/);
  const studies = await readFile(new URL("../public/srd/demo/projects.html", import.meta.url), "utf8");
  const partners = await readFile(new URL("../public/srd/demo/partners.html", import.meta.url), "utf8");
  assert.ok(article.includes(`<dt>Study profiles</dt><dd>${studies.match(/data-project-id="/g).length}</dd>`));
  assert.ok(article.includes(`<dt>Partner cards</dt><dd>${partners.match(/class="pp-card"/g).length}</dd>`));
  assert.doesNotMatch(html, /aria-label="Website sections"|<button[^>]*>(?:Before|After|Reset)<\/button>/);
  for (const section of ["Home", "About", "Services", "Why SRD", "Contact"]) {
    assert.ok(html.includes(`aria-label="Compare ${section}"`));
    assert.ok(html.includes(`aria-label="Enlarge ${section} comparison"`));
  }
  assert.equal((html.match(/class="uw-reveal"/g) ?? []).length, 5);
  const layers = html.match(/class="uw-new">[^]*?<img\b[^>]*loading="eager"[^>]*>/g) ?? [];
  assert.equal(layers.length, 5, "load the redesigned images even while clipped");
  assert.match(html, /aria-label="Explore research experience"/);
  assert.match(html, /title="Interactive SRD partners demo"/);
  assert.match(html, /title="Interactive SRD projects demo"/);
  assert.match(html, /quad-spring\.webp/);
  assert.match(html, /id="original-work"/);
  assert.doesNotMatch(html, /href="\/srd\/srd-original-/, "do not open raw captures with the browser scrollbar");
  const originals = [...html.matchAll(/<img\b[^>]*src="\/srd\/srd-original-[^"]+\.png"[^>]*>/g)];
  assert.equal(originals.length, 11, "five comparisons with enlarged views, plus the project list");
  for (const image of originals) {
    const style = image[0].match(/style="([^"]+)"/)?.[1] ?? "";
    const width = Number(style.match(/(?:^|;)width:([\d.]+)%/)?.[1]);
    const left = Number(style.match(/(?:^|;)left:(-?[\d.]+)%/)?.[1]);
    assert.ok((100 - left) / width * 1912 < 1897, "original screenshot must exclude the final 15 pixels");
  }
  assert.match(html, /href="https:\/\/depts\.washington\.edu\/sdrg\/survey-research-division\//);
  assert.match(html, /href="\/crossover-car"/);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of html.matchAll(/(?:href="#|aria-controls="|aria-labelledby=")([^"]+)"/g)) {
    assert.ok(ids.includes(id), `missing destination for #${id}`);
  }
  assert.ok(ids.includes("experience"), "the partners demo links to #experience");
  for (const [, path] of html.matchAll(/src="(\/(?:srd|work)\/[^"]+)"/g)) {
    await access(new URL(`../public${path}`, import.meta.url));
  }
  for (const path of ["demo/projects.html", ...["home", "work", "services", "about", "contact"].map(page => `srd-original-${page}.png`)]) {
    await access(new URL(`../public/srd/${path}`, import.meta.url));
  }
});

test("Linden screens locally with two subtitle tracks and two silent studies", async () => {
  const response = await render("/when-the-linden-blooms");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>When the Linden Blooms — Suowei Wu<\/title>/);
  assert.match(html, /Inspired by Linden Digital Marketing/);
  assert.match(html, /I’ll be right here, waiting for you\./);
  assert.match(html, /My turn to wait for you\./);
  assert.match(html, /<video\b[^>]*controls[^>]*When-the-Linden-Blooms-720p\.mp4/);
  for (const code of ["en", "zh"]) {
    assert.match(html, new RegExp(`<track[^>]*When-the-Linden-Blooms[.]${code}[.]vtt`));
  }
  for (const name of ["Growing-Up", "Bloom"]) {
    assert.ok(html.includes(`/${name}-muted.mp4`));
  }
  for (const [, path] of html.matchAll(/(?:src|poster)="(\/when-the-linden-blooms\/[^"]+)"/g)) {
    await access(new URL(`../public${path}`, import.meta.url));
  }
});

test("the new portfolio case renders with reachable chapter and evidence links", async () => {
  const response = await render("/portfolio-website");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Personal Portfolio Website/);
  assert.match(html, /AI collaboration/);
  assert.match(html, /Reader comprehension and hiring impact remain unmeasured/);

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, "chapter and control IDs must be unique");
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(id), `missing destination for #${id}`);
  }
  for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="(\/[^"?]+)"/g)) {
    await access(new URL(`../public${src}`, import.meta.url));
  }
});

test("Crossover Car renders the new visuals, linked decision tools and original evidence", async () => {
  const response = await render("/crossover-car");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /href="\/portfolio-website"/);
  for (const asset of [
    "coast.webp", "telluride.webp", "rav4.webp", "automatch-flow-source-quality.mp4",
    "shortlist.webp", "records.webp", "visit.webp",
    "flow-concerns.png", "flow-summary.png", "flow-recommendation.png",
    "autocheck-assessment-focused.png", "comparison-your-fit.png",
    "autocheck-full-page.svg", "comparison-full-page.svg",
  ]) {
    assert.ok(html.includes("/crossover-car/" + asset), asset);
    await access(new URL("../public/crossover-car/" + asset, import.meta.url));
  }
  assert.match(html, /Preferred seats for occasional trips/);
  assert.match(html, /href="#gap">Read the case study/);
  const sections = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(sections, ["gap", "research", "synthesis", "iterations", "match", "check", "compare", "outcome", "reflection"]);
  for (const section of sections) assert.ok(html.includes(`href="#${section}"`), `missing chapter link for ${section}`);
  const process = html.slice(html.indexOf('id="gap"'), html.indexOf('id="match"'));
  assert.match(process, /The problem[^]*\$13,300 more[^]*\$24,500 Toyota[^]*\$37,800 Kia[^]*id="research"/);
  const problem = process.slice(0, process.indexOf('id="research"'));
  const decisions = [...problem.matchAll(/<li>([^]*?)<\/li>/g)].map(match => match[1]);
  assert.equal(decisions.length, 3);
  assert.match(decisions[0], /34%[^]*Gen Z[^]*capitalone\.com[^]*extra seats optional[^]*href="#match">AutoMatch/);
  assert.match(decisions[1], /61%[^]*frequent repairs[^]*experian\.com[^]*missing inspection[^]*href="#check">AutoCheck/);
  assert.match(decisions[2], /44%[^]*compare vehicles[^]*cargurus\.com[^]*seat map[^]*href="#compare">Comparison/);
  assert.match(process, /The design challenge[^]*Paper prototype[^]*Web prototype/);
  assert.doesNotMatch(process, /<details/);
  assert.doesNotMatch(process, /\bbus\b|late arrival/i);
  assert.equal((process.match(/class="drv-face"/g) ?? []).length, 3);
  assert.doesNotMatch(html, /drv-(?:dial|surveys|needle|gauge)\b/);
  assert.equal((process.match(/class="drv-print"/g) ?? []).length, 3);
  assert.equal((process.match(/class="drv-finding"/g) ?? []).length, 3);
  for (const source of ["53%", "47%", "98%", "86%", "64%", "CarGurus", "Deloitte", "Experian", "Cox Automotive"]) {
    assert.ok(process.includes(source), source);
  }
  for (const detail of ["Working personas", "Financials", "History &amp; trust", "Core specs", "Paper prototype", "Web prototype", "CarMax", "VIN"]) {
    assert.ok(process.includes(detail), detail);
  }
  assert.equal((html.match(/class="drv-draft"/g) ?? []).length, 3);
  assert.equal((html.match(/class="drv-choice"/g) ?? []).length, 3);
  const shortlist = html.slice(html.indexOf('id="match"'), html.indexOf('id="check"'));
  assert.equal((shortlist.match(/class="drv-pick"/g) ?? []).length, 2);
  assert.match(shortlist, /Kia Telluride SX[^]*\$37,800[^]*Fits 6 on trips[^]*Inspection missing/);
  assert.match(shortlist, /Toyota RAV4 XLE[^]*\$24,500[^]*1 seat short on trips[^]*Tires due soon/);
  const outcome = html.slice(html.indexOf('id="outcome"'), html.indexOf('id="reflection"'));
  assert.match(outcome, /Prototype outcome/);
  const benefits = [...outcome.matchAll(/<li>([^]*?)<\/li>/g)].map(match => match[1]);
  assert.equal(benefits.length, decisions.length);
  assert.match(benefits[0], /href="#match">AutoMatch[^]*\$37,800[^]*\$24,500[^]*One search, two cars/);
  assert.match(benefits[1], /href="#check">AutoCheck[^]*Inspection missing[^]*5 clear history checks[^]*inspection report/);
  assert.match(benefits[2], /href="#compare">Comparison[^]*aria-label="People on occasional trips"[^]*See who fits[^]*one seat short for six[^]*\$13,300 more/);
  assert.match(html, /id="reflection"[^]*href="#match">AutoMatch to show both cars[^]*Earlier AutoMatch/);
  assert.doesNotMatch(html, /Added by you|One candidate from the shortlist|Proposed first screen/);
  assert.match(html, /What I’d test next/);
  assert.match(html, /Inspection still needed/);
  assert.match(html, /aria-label="Trip type"/);
  assert.match(html, /\$13,300/);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
});
