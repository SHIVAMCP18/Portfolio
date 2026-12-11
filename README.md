# History Studio — animated history documentaries

Studio for an animated US-history YouTube channel, set up following the "Animated History Documentaries" guide.
House style: **Ink & Amber**. Cut-paper illustrations on newsprint, with an ink-brown, cream and molasses-amber palette. All art is drawn in code, so every video looks the same.

## What's installed (all inside this folder)
| Tool | What it does | How to run |
|---|---|---|
| HyperFrames 0.9.63 (`node_modules`) | Renders the HTML scenes to MP4 | `npx hyperframes render <project>/build -o out.mp4` |
| GSAP 3 | Scene animation (timelines are paused and seeked by HyperFrames) | bundled into each build |
| Kokoro TTS (`.venv`, `models/`) | Narration voice, local and free. **Channel voice: female blend `hf_alpha+hf_beta`, speed 1.05, lang `hi`** (chosen Dec 2026) | `.venv/bin/python tools/voice_scenes.py <project>` |
| faster-whisper (`.venv`) | Word timings. Its model is downloaded from Hugging Face, which this cloud sandbox blocks, so `voice_scenes.py` takes sentence timings straight from the synthesized audio instead | — |
| ffmpeg | Audio and video helpers | system |
| Fonts | Playfair Display, Oswald, Special Elite (`@fontsource`) | bundled into each build |

Setup on a new machine:
```
npm install
python3 -m venv .venv && .venv/bin/pip install kokoro-onnx==0.6.1 soundfile faster-whisper pillow
mkdir -p models && cd models && for f in kokoro-v1.0.onnx voices-v1.0.bin; do curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
```

## Layout
- `lib/inkamber.mjs` — the channel's illustration library: rowhouses, skyline, tank, elevated railway, people, ships, waves, maps, documents, stamps, chapter cards. Reuse it in every video.
- `lib/build.mjs` — turns `scenes.json` (narration plus timings) and `scenes.mjs` (the scene builders) into a HyperFrames composition. It inserts the chapter cards and writes `captions.srt`, `chapters.txt` and `timeline.json`.
- `lib/assets/` — paper texture, grain and vignette (made by `tools/paper.py`).
- `tools/voice_scenes.py` — voices each scene sentence by sentence and records the timings.
- `tools/music.py` — generates an original ambient music bed, the chapter sting and the sound effects with numpy.
- `<video>/` — one folder per video: `script.md`, `scenes.mjs`, `audio/`, `build/`, `output/`, `thumbnail/`, `youtube-package.md`.

## Making a video
1. Write `<video>/script.md`, with one `## sNN name` block per scene and a sources section at the end.
2. Split it into `scenes.json`; see how `molasses-flood` was split.
3. `.venv/bin/python tools/voice_scenes.py <video> hf_alpha+hf_beta 1.05 hi`
4. `.venv/bin/python tools/music.py <video>/audio <seconds>`
5. Write `<video>/scenes.mjs`. Use `A.cue('word')` to time animations to the narration.
6. `node lib/build.mjs <video>`, then storyboard it with `npx hyperframes snapshot <video>/build --at ...`
7. `npx hyperframes render <video>/build -o <video>/output/film.mp4 -q looks -w 4`

## Thumbnail rule
Thumbnails, banners and other channel graphics use **English** text (Oswald font), even when the video is in Hindi. Narration and captions stay in Hindi.

## Shorts safe zone (YouTube Shorts + Instagram Reels)
Shorts are posted on BOTH YouTube and Instagram. On phones the top of the frame
is hidden by the notch/Dynamic Island and the app's top bar, and the bottom and
right side are covered by the caption, buttons and profile row.
For every 1080×1920 Short:
- Keep all text, labels, titles and key images inside **x 90–930, y 300–1480**.
- Nothing important in the top 300 px (camera/notch + app header).
- Nothing important in the bottom 440 px (title, username, music row).
- Nothing important in the right 150 px (like/comment/share buttons).
- Burned-in captions sit around y 1250–1450, centered, max ~840 px wide.
- Backgrounds/scenery can still fill the full frame. Only the content must stay inside the safe box.
- Thumbnails/covers: keep the English title in the middle third so the
  Instagram 4:5 / 1:1 grid crop still shows it.

## Delivery checklist (every video + Short)
After rendering, always give the user, for BOTH the full video and the Short:
1. Title (English, per the thumbnail rule)
2. Description (English; chapters + sources for the full video)
3. Tags. First search online for trending/high-volume tags and keywords for the
   topic (YouTube + Instagram hashtags), then add many relevant ones (~25–40 for the
   full video within YouTube's 500-character tag limit, plus ~15–20 Instagram hashtags).
4. Captions as separately named files:
   `<Topic>-Full-Video-Hindi-Captions.srt` and `<Topic>-Short-Hindi-Captions.srt`
5. Thumbnails (English): 1280×720 for the video, 1080×1920 cover for the Short.

## Shorts cut from a finished video
`node tools/clip_short.mjs <name>-short` reads `<name>-short/short.json`
(`src`, `srt`, `lang`, `segments` [[start,end],…], `title` "line1|badge", `cta`, `out`, `captions`).
It frames the 16:9 video in the middle of a 1080×1920 canvas over a blurred copy, adds the hook title,
burned-in captions and an end card, all inside the safe zone, and writes a matching `.srt`.
Cover: `node tools/short_cover.mjs <16:9 thumb.png> "TOP TEXT" "BADGE" <out.jpg>`.
