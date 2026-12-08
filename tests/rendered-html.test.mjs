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
  assert.match(html, /<h1 id="orbit-hero-title"><b>From first glance<\/b> <span>to first click\.<\/span><\/h1>/);
  assert.match(html, /aria-label="Explore three work categories"/);
  assert.match(html, /id="work"/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/suowei-wu-02771b342"/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
  assert.match(html, /href="\/Suowei-Wu-Resume\.pdf"/);
  assert.match(html, /href="\/portfolio-website"/);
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
