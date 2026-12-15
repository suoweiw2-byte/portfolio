import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync(new URL("../app/useViewportPlayback.ts", import.meta.url), "utf8");

function player() {
  let intersect;
  let cleanup;
  let paused = false;
  const listeners = new Map();
  const video = { pause() { paused = true; }, webkitDisplayingFullscreen: false };
  const document = {
    visibilityState: "visible",
    fullscreenElement: null,
    addEventListener(name, handler) { listeners.set(name, handler); },
    removeEventListener(name) { listeners.delete(name); },
  };
  const playbackExports = {};
  vm.runInNewContext(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, {
    exports: playbackExports,
    require() { return { useEffect(effect) { cleanup = effect(); } }; },
    document,
    IntersectionObserver: class {
      constructor(callback) { intersect = callback; }
      observe() {}
      disconnect() {}
    },
  });
  playbackExports.useViewportPlayback({ current: video });
  return {
    video, document, listeners,
    get paused() { return paused; },
    intersect(isIntersecting, intersectionRatio = 0) {
      intersect([{ isIntersecting, intersectionRatio }]);
    },
    cleanup() { cleanup(); },
  };
}

test("manual playback is not blocked before visibility observation or with only a small visible portion", () => {
  const p = player();
  assert.equal(p.paused, false);
  p.intersect(true, 0.1);
  assert.equal(p.paused, false);
});

test("recordings pause after leaving the viewport", () => {
  const p = player();
  p.intersect(false);
  assert.equal(p.paused, true);
});

test("native fullscreen playback survives a viewport exit", () => {
  for (const safari of [false, true]) {
    const p = player();
    if (safari) p.video.webkitDisplayingFullscreen = true;
    else p.document.fullscreenElement = p.video;
    p.intersect(false);
    assert.equal(p.paused, false);
  }
});

test("background tabs and unmounted players stop playback", () => {
  const p = player();
  p.document.visibilityState = "hidden";
  p.listeners.get("visibilitychange")();
  assert.equal(p.paused, true);
  p.cleanup();
  assert.equal(p.listeners.size, 0);
});

test("walkthrough metadata precedes media data for progressive playback", () => {
  for (const name of ["single", "bulk"]) {
    const bytes = readFileSync(new URL(`../public/clipsinsight/${name}-analysis-walkthrough.mp4`, import.meta.url));
    assert.ok(bytes.indexOf("moov") > 0);
    assert.ok(bytes.indexOf("moov") < bytes.indexOf("mdat"));
  }
});

test("Linden media can start progressively within the static asset size limit", () => {
  const folder = new URL("../public/when-the-linden-blooms/", import.meta.url);
  for (const file of ["When-the-Linden-Blooms-720p.mp4", "Growing-Up-muted.mp4", "Bloom-muted.mp4"]) {
    const bytes = readFileSync(new URL(file, folder));
    assert.ok(bytes.length <= 25 * 1024 * 1024, file);
    assert.ok(bytes.indexOf("moov") > 0 && bytes.indexOf("moov") < bytes.indexOf("mdat"), file);
  }
  const timings = ["en", "zh"].map(lang => {
    const vtt = readFileSync(new URL(`When-the-Linden-Blooms.${lang}.vtt`, folder), "utf8");
    assert.match(vtt, /^WEBVTT/);
    return vtt.split(/\r?\n/).filter(line => line.includes(" --> "));
  });
  assert.ok(timings[0].length > 0);
  assert.deepEqual(timings[0], timings[1]);
});
