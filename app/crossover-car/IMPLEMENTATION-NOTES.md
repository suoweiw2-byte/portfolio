# Crossover Car — narrative refinement

## Current revision — Research and iteration

The three [research illustrations](./RESEARCH-ART.md) move through the shortlist, a vehicle history check and an in-person visit. `ResearchRoute.tsx` keeps the relevant print visible as the reader moves in either direction. Each illustration appears with its own text on short screens, with reduced motion or when scripts are unavailable. The synthesis diagram links one listing to the three criteria. AutoCheck displays a light inspection sheet with a record trail and a separate price breakdown.

The story opens with a first-time buyer comparing listings and preparing for a test drive. `JourneyArt.tsx` illustrates those moments. `CaseProcess.tsx` presents the market research, illustrated buyer scenarios from `BuyerPortrait.tsx` and team synthesis. The filter sketches are reconstructions. The prototype crops in `DriveStory.tsx` link to the original digital exports. Research and earlier designs are visible without expanding a disclosure.

The original team discussion and use cases informed the two entry paths. Classroom interviews and web feedback are separate parts of the February feedback summary. The interview guide supplies prompts, while the March prompt prototype shows the initial role and budget questions. No participant counts, attributed quotes or measured improvements are claimed. Keep internal class documents out of the public site.

## Previous revision — Crossover Car product views

The active case uses `page.tsx`, `DriveStory.tsx` and `drive.css`. The coastal cover and both side views are AI-generated WebP illustrations. The three product views use responsive HTML and sample listing data. AutoMatch changes the preferred trip size in Comparison. The seat map switches once as it enters view and respects manual selection.

The research links, original design files and campus-commute video are available in expandable sections. The earlier revisions below describe previous layouts.

## Previous revision — ClipsInsight visual alignment

- Retained the shared `ProjectHero`, its information order, original cover, 2026 timeline, four-designer team, lead-design ownership, and concept/prototype status.
- Added route-scoped system-font typography, concise headings, selective emphasis on three design judgments, and white cards with subtle borders, light shadows, and 24px corners (20px on mobile).
- Replaced the automatic overview carousel with user-controlled feature switching. Put AutoMatch explanations directly above the paired original screenshots and moved its earlier-scenario walkthrough into an expandable area.
- Added full/context and detail views for AutoCheck and Comparison, using CSS crops of existing UI images. Original files remain unchanged and open at full size.
- Kept research statistics and links; clarified that broad U.S. research provides design context. Preserved illustrative-data and validation limits without adding measured outcomes.
- Verified desktop at 1440px and mobile at 390px/320px: no page overflow, missing images, or missing anchor targets. Mobile cards stack; original UI images scroll inside their own regions, including keyboard scrolling. Checked feature/detail switches, chapter navigation, and video expansion/playback readiness.
- Final production build and existing rendered-homepage test pass. Local-only revision; preview is served at `http://localhost:3002/crossover-car`.

This revision supersedes the layout and interaction descriptions below.

## Previous revision — lead designer narrative

### Source-quality video revision

- Replaced the 1716×1080, 30fps, ~1.1Mbps re-encode with a stream-copy of the first 18.2 seconds of the original desktop recording: 1716×1080, 60fps, ~2.8Mbps, approximately 6.36MB.
- Video packets are copied without re-encoding or upscaling; faststart metadata supports progressive playback. The original source and previous export are preserved.
- Replaced the JPEG poster and hero frame with a lossless PNG extracted from the original at 17.5 seconds. Versioned asset names avoid serving the old cached media.
- This removes second-generation compression loss; it cannot restore details absent from the source recording.

### Layout refinement following screenshot feedback

- Replaced the colored problem/sidebar composition with a shared reading column: concise user problem, classroom findings, then an inline design response.
- Removed repeated problem labels, numbered findings, oversized pull quote, and decorative borders. Findings remain two aligned columns on desktop and stack on mobile.
- Applied quieter typography and fewer boxes to the entry paths, AutoMatch rationale, supporting feature sections, and reflection. Research provenance and validation limits remain in the copy.
- Production build passes. Browser checks at 1440px and 390px show no horizontal document overflow or broken images; the mobile findings stack correctly. Restored the normal viewport after verification.

This section supersedes the historical implementation notes below.

- Reframed ownership as lead designer for AutoMatch, AutoCheck, and Comparison within a four-person team, based on the user's explicit clarification.
- Replaced the three-round testing narrative with the supplied in-class paper-prototype feedback. Interview/test counts and round-specific claims are omitted from this revision because the supplied record does not establish them.
- Reframed the problem around used-car buyers as a group rather than a fictional persona or storyboard scenario.
- New sequence: overview and actual AutoMatch frame → scenario and classroom feedback → task-based entry paths → AutoMatch rationale and walkthrough → AutoCheck → Comparison → delivered / feedback / validation.
- Removed the emotional journey curve and mandatory sequential funnel implication. Entry paths describe designed use cases, not measured behavior.
- The hero uses the existing, unmodified AutoMatch poster; the main chapter uses the existing video with playback controls.
- Missing assets return null instead of showing export instructions or oversized placeholders. AutoCheck results and Comparison images remain wired to their manifest entries for future real exports.
- No paper-prototype images or additional final screens were supplied. The early/final comparison is explicitly a text summary of feedback and design rationale, not visual evidence or a measured improvement.
- No new score-validity, anxiety-reduction, or end-to-end context-persistence claims were added. These remain validation questions.
- Changes target the local webpage files and preview; this revision does not publish the hosted site.
- Verification: production build passes. Browser checks at 390px and 1440px found no document horizontal overflow; all internal anchor targets resolve, the hero image loads, and the walkthrough reports readyState 4 with controls. Mobile problem content stacks into one column; desktop rationale uses two columns. Temporary viewport override was reset after checking.

## Historical revision (superseded)

## Scope and status

Timeline remains the existing `2026`. The local preview continues at `/crossover-car`. AutoMatch now has a real product walkthrough; the remaining media slots are placeholders until their approved exports arrive.

## Story and editorial changes

Hero → The Decision Gap → What Research Changed → Round One / AutoMatch → Round Two / AutoCheck → Round Three / Comparison → Outcome & Reflection → existing Next Project.

- Removed the old hero cover's three-part diagram by replacing the route's CaseHero usage with one dominant walkthrough slot. The shared CaseHero component remains unchanged.
- Removed separate Problem/Decision columns, five-step matching row, numbered annotations, AutoCheck micro-step outline, comparison workflow, long priority lists, How Might We callout, and unsupported Honda/Mazda example.
- Merged research findings, internal information grouping, product strategy, and testing transition into the research chapter. No separate persona, IA, process, low-fi, testing, final-experience, or deliverables chapters were added.
- Rewrote chapter headings and supporting copy around the supplied research → design response narrative. AutoCheck has the largest product chapter and a connected judgment/evidence presentation.
- Corrected the research synthesis: no quotation marks or participant attribution. Information categories are explicitly organized by the team, not user card sorting.
- States six interviews and three rounds of usability testing with five participants total. Does not imply five participants in each round.
- Preserves concept/prototype status, Figma Make as the latest prototype, and the unvalidated scoring limitation. Adds no impact metrics, integrations, or launch claims.
- References studied: [Stardog](https://sierrahopkins.com/stardog) for research-led turning points and [Dishcovery](https://sierrahopkins.com/dishcovery) for concise iteration-to-final-design pacing. No reference branding or UI was copied.

## Components

- Reused `SiteHeader`, `CaseNavigation`, `SiteFooter`, and the existing Next Project markup/styles.
- Created route-local `ChapterHeading`, `CaseMedia`, and its `MotionMedia` player.
- Added a typed `carMedia` manifest. The AutoMatch source and poster point to approved local exports; absent files retain null sources and are never requested.
- Replaced the former synthetic five-stage journey with a focused, qualitative Compare → Confusion → AI-Assisted Selection diagram. No original Journey Map asset was found; the diagram is an editorial simplification of the supplied conclusions, not a reproduction of an original research artifact or a measured confidence outcome.

## Media inventory

The supplied `automatch.mp4` is now displayed in the AutoMatch chapter. It was trimmed to 18.2 seconds so the chapter ends on the recommendation state before the recording enters AutoCheck. The source recording remains untouched on the desktop. Its verified 1716 × 1080 ratio is reflected in the media manifest, and the poster comes from the recommendation state at 17.5 seconds. Other Crossover Car media is still pending. Available product media for ClipsInsight and SRD was not reused.

## Required exports

Place approved exports in `public/crossover-car/`, then set the matching `src` in `media.ts` to `/crossover-car/<filename>`. Every video also requires its `poster` entry. Dropping a file into the directory alone does not enable it.

| Filename | Ratio | Duration / content |
| --- | --- | --- |
| `crossover-hero-walkthrough.mp4` | 16:9 | 20–30s; AutoMatch → AutoCheck → Comparison |
| `automatch-flow.mp4` | 143:90 | Supplied and integrated; 18.2s, life need to explained recommendations |
| `autocheck-analysis.mp4` | 16:9 | 12–15s; overall score, risk level, one-sentence interpretation |
| `comparison-flow.mp4` | 16:9 | 8–12s; select two saved vehicles, workspace, priorities, updated trade-off summary |
| `automatch-recommendations.png` | 16:9 | Three explained vehicle recommendations |
| `autocheck-results.png` | 4:3 | Large final results screen |
| `autocheck-score-detail.png` | 4:3 | Score breakdown and evidence crop |
| `autocheck-risk-actions.png` | 4:3 | Critical risks and recommended actions crop |
| `comparison-results.png` | 16:9 | Final two-vehicle comparison |
| `comparison-tradeoff-summary.png` | 2:1 | Actual trade-off summary detail |

Three additional poster exports are required: `crossover-hero-walkthrough-poster.jpg`, `autocheck-analysis-poster.jpg`, and `comparison-flow-poster.jpg` (16:9, representative readable frames from their videos). `automatch-flow-poster.jpg` has been generated from the supplied recording.

Export from the latest Figma Make prototype. Use legible framing rather than an entire desktop with tiny UI. Aim for 1920×1080 for landscape videos/images, 1600×1200 for 4:3 details, and 1600×800 for the trade-off crop; inspect actual readability before wiring. Use silent H.264 MP4, trim pauses, and match start/end states for smooth loops. Do not substitute invented UI. Adapt the manifest ratio to a verified export if cropping would lose important content.

On narrow screens, placeholder text may use extra vertical space while still labeling the target export ratio. Actual image/video elements preserve intrinsic aspect ratio. Screenshots open full-size for closer inspection.

## Motion and accessibility

The video is muted, looping, inline, poster-backed, and plays only while at least half visible in the viewport. It pauses when scrolled away or the tab is hidden. With `prefers-reduced-motion: reduce`, it remains on the poster frame. There are no player controls. Route-local smooth scrolling and animations are disabled for reduced motion. No missing video is rendered as an empty or broken player.

Runtime video playback, actual loop continuity, durations, and final screenshot readability cannot be verified until the real media arrives. The current placeholders are static. Motion behavior has been inspected in source, not claimed as a live-media test.

## Verification

- Reviewed all six chapters and the hero/ending in browser; checked chapter links and content facts.
- Desktop 1440px, tablet 768px, mobile 390px, and narrow mobile 320px: no document horizontal overflow. Small-screen placeholder overflow was fixed.
- Only the main header and horizontal chapter navigation are sticky. Body headings scroll normally.
- All ten labeled media slots are present. No broken-image requests; no product screens are invented.
- AutoCheck remains taller than AutoMatch and Comparison on desktop and mobile.
- `npm run build`: passes.
- `node --test tests/rendered-html.test.mjs`: passes (existing homepage smoke test).
- `npx eslint app/crossover-car --max-warnings 0`: passes. `npx eslint app --quiet`: no application lint errors.
- Existing `npm run lint`: fails because it includes historical/generated temporary copies (103 errors and 12,473 warnings overall); not fixed by changing unrelated files.
- No existing type-check script. Ran `npx tsc --noEmit`: fails on existing Cloudflare worker declarations (`cloudflare:workers`, `Fetcher`, `D1Database`), including old `tmp` copies. Scoped strict type-check of the new route and its imports passes.

## Files modified or added

- `app/crossover-car/page.tsx` — rewritten narrative and structure.
- `app/crossover-car/crossover-story.css` — new route-scoped layout and responsive styles.
- `app/crossover-car/CaseMedia.tsx` — new placeholder / image / video component.
- `app/crossover-car/media.ts` — new media manifest and briefs.
- `app/crossover-car/IMPLEMENTATION-NOTES.md` — this handoff and media checklist.
