import assert from "node:assert/strict";
import test from "node:test";
import { access } from "node:fs/promises";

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
  assert.match(html, /approximately 20 people/);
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

test("Crossover Car continues to the fourth case", async () => {
  const response = await render("/crossover-car");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /href="\/portfolio-website"/);
});
