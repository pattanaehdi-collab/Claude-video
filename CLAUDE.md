# Claude-video

Remotion project that edits AI-generated TikTok drama ads (9:16, 1080×1920, 30fps).
The user writes in Malay; reply in Malay.

## Default editing style (the user's standing choice; use it for every new video)

The reference implementation is `src/lumgenic/Lumgenic.tsx` (composition `Lumgenic`).
Copy it for a new video unless the user asks for something different.

- **Order**: the clips follow the user's script, one clip per scene.
- **Silences cut, speed 1.3x**: `python3 scripts/cut_and_speed.py public/<project>`. It reads
  `project.json` (`speed`, `clips[{file, line}]`) and `words.json`, then writes `edited.mp4` and `edit.json`.
  Make `words.json` first with `node scripts/transcribe_clips.mjs public/<project>/words.json <clips...>`.
- **Zoom on whoever is talking** when the script says "zoom in karakter yang bercakap": in
  `TURNS`, give each speaker's turn its exact text, face position (fx, fy) and scale. Use `s: 1`
  for any scene where the user wants no zoom.
- **No motion graphics and no sound effects.** The only audio is the clips' own voices and ambience.
- **Captions**: `<Captions words={WORDS} look="clean" />` from `src/ads/kit.tsx`.
  - Montserrat 800, uppercase, 52px, centred at top 1256.
  - White text with a thin black outline and a soft shadow. The word being spoken is yellow `#FFE600`.
  - 2–3 words per page, trailing punctuation removed.
- **Watermark**: `@sifupat`, small bold caps right under the caption (top 1318, 19px).
- **Disclaimer** at the bottom: "Disclaimer ⚠️ dramatized for creative purpose. Individual result may vary."
- **B-roll**: when there is a no-dialogue clip (for example the product being used), place it over
  the matching line, muted, at playbackRate 1.3.
- **Workflow**:
  1. Send a half-scale draft first (`--scale=0.5`).
  2. Render the full version only after the user approves.
  3. Run at most about 5 Remotion stills in parallel, because memory is limited.

## Generating clips

- When the user supplies only scene images, generate clips with Higgsfield **Gemini Omni Flash 1.2**
  (`gemini_omni_flash_1_2`): image-to-video, 9:16, 720p, with the scene image as `start_image`.
  - Write the dialogue in Bahasa Melayu in the prompt.
  - Lock the camera, and say who speaks and who stays silent.
- Quote the cost first, and generate only after the user agrees. Making a single test clip first is a good default.
- Run whisper on the result to check that every line matches the script.

## Checks before delivering

- Flag claims in the user's script that must be true: price, scarcity, results.
  Add "*Hasil berbeza ikut individu" where a result is promised.
- Raw clips and `edited.mp4` are gitignored, and `out/` is not committed.
