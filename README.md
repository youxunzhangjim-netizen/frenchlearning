# FrenchLearning Atelier

A static French learning website with Traditional Chinese (default) and English explanations, optional Spanish comparison, original practice content and local progress storage.

## Cloud deployment / 雲端部署

Target project name: `frenchlearning-atelier`.
The intended address is `https://frenchlearning-atelier.pages.dev`; it is not active until the Cloudflare Pages project has been created and deployed. Availability is confirmed by Cloudflare at project creation. If the final hostname differs, update the canonical URL in `dist/index.html`, the sitemap URL in `dist/robots.txt`, and the URL in `dist/sitemap.xml`.

| Cloudflare Pages setting | Value |
|---|---|
| Framework preset | None |
| Production branch | main |
| Build command | exit 0 |
| Build output directory | dist |

Connect this GitHub repository to Cloudflare Pages after the first source push. Future commits to the production branch trigger deployments. You can edit text, JSON and CSS in the GitHub browser editor without keeping a full local clone.

Before changing the learner-facing hostname, export progress on the old site and import it on the new site. Browser-local progress does not transfer between origins automatically.

This repository contains the static website, including audio and attribution. It does not contain personal learner progress, recordings, platform credentials or hosting account configuration.

## Source files

The deployable website is in `dist/`; no build command or package installation is required. It must be served over HTTP(S), because lessons and practice sets are loaded as JSON. Opening `index.html` directly with `file://` is not supported.

The website can be edited directly in GitHub using the browser editor. Keep teaching audio with the matching text when updating lessons.

## Content and assessment boundaries

The graded learning path runs from A0/Pre-A1 through C2. C1 and C2 each contain 12 teaching units with vocabulary, common questions, grammar, contextual examples and five separate unit-end practice activities. Official TEF Canada and TCF Canada assess across A1–C2. Format extensions remain separately labelled. CEFR labels are pedagogical estimates, not psychometric calibration. Original practice scores cannot be converted to official TEF/TCF/CEFR/NCLC scores.

The 100 retained complete sets are grouped across A0–B2 (20 per level) and use graded, grouped passages. C1 and C2 have new lessons and unit tests; this release does not add 20 complete four-skill sets for either advanced level. Their section totals follow the published Canada formats, while the passage grouping and item timing are teaching adaptations. These sets are not replicas of confidential official examinations. A0–A2 production models deliberately scaffold tasks beyond beginner independence.

Listening transcripts, reference answers, explanations and answer audio are rendered only after submission. Timed TEF practice permits question preview. The downloaded/client-side question bank is not a secure proctoring system.

Writing, speaking and alternative translations use explicit self/teacher assessment; there is no server-side AI grading.

## Privacy

No sign-in, analytics, advertising, third-party font requests or automatic uploads are included. Progress stays in `localStorage` under `atelierFrenchV7`. Recordings use the browser microphone only after the user asks and remain in local memory until downloaded. The hosting provider may retain ordinary access logs. No progress is automatically synchronized across devices. The same website origin and browser profile share one local progress record; separate browsers/profiles keep separate records. Public lessons and teaching audio are shared, while learner notes, attempts and progress are not uploaded to a common learner database. The notes and progress pages include a collapsed explanation and export/import controls. JSON backups contain progress but not microphone recordings; learners must download recordings separately.

## Audio and attribution

Audio is synthetic French/Spanish speech generated with Piper from original lesson texts. French voice: SIWIS (fr_FR, medium); dataset attribution: Pierre-Edouard Honnet, Alexandros Lazaridis, Philip N. Garner and Junichi Yamagishi, **The SIWIS French Speech Synthesis Database**, University of Edinburgh DataShare, https://datashare.is.ed.ac.uk/handle/10283/2353 (CC BY 4.0). Spanish voice: DaveFX (es_ES, medium), dataset CC0. See `dist/ATTRIBUTIONS.txt` for source links.

The engine and model binaries are not redistributed by this project. Audio clips contain synthetic readings, not the source database recordings. French pronunciation and prosody should be checked against authentic audio and a teacher, particularly liaison, isolated letters and numbers.

## Maintenance

Release 10 extends the graded course and every relevant index to C1/C2: 84 units and 2,780 indexed entries in total. C1 adds 216 entries and C2 adds 264; each includes 48 common-question entries, 36 grammar points and 228 core quiz items. Four additional word-form cards at each level contribute linked extension questions to the relevant units. Vocabulary, phrases, questions, grammar and word-form rules remain organized by level and grammatical class. Spanish is optional and appears directly below its corresponding French text, including examples where supplied; examples in the new C1/C2 lessons have Spanish translations. French grammar formulas are paired with a Spanish counterpart or a clearly labelled French/Spanish example. Where a one-to-one equivalence would be misleading, an explanation is included.

The home page has compact level cards. Decorative headings and slogans are reduced; goals, source notes and storage guidance use collapsed disclosures. Word details expand within a compact row. Common questions that are also indexed phrase entries appear once in their unit. Flashcards reveal Spanish only when the answer is revealed. The small light/dark switch, default Traditional Chinese UI and complete English explanations are retained.

The ordering layer in `dist/learning-order.js` retains natural alphabet, number, weekday and month order. The original 2,300 entries and 100 complete sets remain available. The storage key remains `atelierFrenchV7` deliberately so an update at the same origin retains existing learner data. Theme switching does not rerender an active exercise or interrupt audio.

Keep authored content separate from browser progress. Validate bilingual fields, question options/answer indices, example coverage and audio references before release. Maintain official-source verification dates in the guide. A public release should continue to receive linguistic review, user-reported corrections and real-device accessibility/audio checks.

## Editing and publishing / 修改與部署

Editing a local file does not update the public website automatically. Publication requires a new version of this same Site. Ask the assistant to modify this existing Site and publish it; preserve its project ID and public audience. The hosted source repository belongs to the managed Sites workflow. It is not connected to a user GitHub or Vercel repository by this project.

Use the neutral link label “Atelier de français” or “法語學習室”. Changing link text or the first URL label does not remove the hosting provider's account/platform suffix. A hostname without those components requires an owned custom domain and DNS configuration, or deployment to another chosen host. No custom domain is currently configured. The portable export removes deployment-specific canonical/sitemap metadata; set these to the real hostname when deploying it elsewhere.

### File map

| Change | File |
| --- | --- |
| Navigation and page shell | `dist/index.html` |
| Layout, white/light and dark tokens | `dist/styles.css` |
| Rendering, quizzes, progress and interaction | `dist/app.js` |
| Word classes, semantic groups and natural learning order | `dist/learning-order.js` |
| Initial theme before the page loads | `dist/theme.js` |
| Shared Traditional Chinese / English UI labels | `dist/i18n.json` |
| Words, grammar, common questions and unit quizzes | `dist/data/A0.json` through `C2.json` |
| Word forms, phrase references and their source quiz templates | `dist/data/references.json` |
| Verb conjugations | `dist/data/verbs.json` |
| Level/unit index, displayed counts and release version | `dist/data/catalog.json` |
| Complete practice sets | `dist/data/exams/*.json` |
| Advanced and format modules | `dist/data/advanced.json` |
| MP3 / Ogg Opus audio | `dist/assets/audio/` |

法文內容變更後，必須同步更新相關中文、英文、例句和音檔。文字改了，舊音檔不會自動重錄。新增音檔採 10–40 字元的小寫英數 ID（不含副檔名）填入 `audio`、`exampleAudio`、`answerAudio` 等欄位；網站先查詢 `catalog.audioFormats`：標記為 `ogg` 時載入 `assets/audio/<ID>.ogg`，其餘載入 `<ID>.mp3`。請使用新 ID，以免瀏覽器重用舊的快取音訊。

After changing a French sentence, update its Chinese/English explanations and matching audio. Audio is pre-generated; editing JSON does not synthesize a new recording. The player accepts lowercase alphanumeric audio IDs of 10–40 characters. Use a new ID for changed audio so immutable caches do not reuse the old recording. Long legacy clips and new clips use Ogg Opus; short legacy clips remain MP3. Keep the ID-to-extension map in `catalog.audioFormats` synchronized. Serve `.ogg` files with an appropriate audio MIME type. Browser playback requires a current Chrome, Edge, Firefox or Safari; Safari added Ogg Opus support in version 18.4 (WebKit: https://webkit.org/blog/16574/webkit-features-in-safari-18-4/). Older browsers may fail on Opus clips. Compressed clips preserve the spoken texts and voices but compression is lossy.

Reference cards contain `unitIds` and one quiz template. Their quizzes are copied into the related unit's grammar/vocabulary section with a unique unit-prefixed ID and `referenceId`. Keep those copies and `catalog.units[].practiceCounts` synchronized when editing. A reference's level must match its linked units; do not silently insert B2 material into A0 lessons.

### Safe update workflow

1. Edit the relevant content or interface files, retaining stable entry/unit/question IDs whenever their meaning is unchanged.
2. Validate JSON, bilingual fields, answer indices, audio paths and unit mappings. Confirm that listening transcripts and answers still wait until review.
3. Preview via HTTP(S), check both themes and both interface languages, then publish the new version of the same Site.
4. Verify the public URL and keep a prior published version available for rollback. Do not clear learners' local progress as part of deployment.

No build dependencies are needed for this static site. For a separate self-hosted copy, serve the complete contents of `dist/` as a static web root with HTTPS; include `data/` and `assets/`. Relative data/audio paths are required. Opening `index.html` via `file://` is unsupported. The provided download export names this web-root folder `website/` and includes a localhost launcher.

The browser UI is a learner interface, not a content-management or deployment console. Progress export/import transfers learner records only; it does not edit or publish course content.
