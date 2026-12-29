# How it worked

## 1. Build
- One 2D image went into Gemini, which drew a five-view character sheet.
- Claude measured the sheet and wrote Python scripts that build the character in Blender: body, helmet, wings, armour, skeleton and cartoon shading.
- The first posable model was ready about **17 minutes** after the request. That includes a few minutes for my answers to its questions.
- It matched the outline of the sheet by about 92%, by the AI's own measurement.

## 2. Judge
- A second session of the same model got the audit brief. It inspected the Blender file directly and bent the character into 14 test poses.
- Verdict after about four and a half minutes: **FAIL, 16 defects**. Five were high severity.

| Fault | What you saw |
|---|---|
| Stray line | A skin line stretched from the chest to the arm |
| Shoulder armour | Plates sank into the raised arm |
| Armpits | Skin stretched like a bat wing |
| Shorts | Thighs swallowed them in a deep crouch |
| Gloves | They swelled when the fingers curled |

When the building session read the report, it wrote: "I was too positive earlier."

## 3. Repair
Each round was the same: change the scripts, rebuild, repeat the same tests, compare the numbers and pictures, then approve or reject.

- **Repairs can break things.** Fixing the hips made the thighs burst through the shin armour. The next round caught it.
- **Improve the checker too.** The automatic check had skipped the stray line completely. After the update, it found 23 failures in the old model.
- **People still see things AI misses.** I circled a jagged wing edge that four rounds had missed.
- **The owner decides.** In round 12 I accepted the last two medium faults as limits, and the model passed.

## The honest result
Three extra rounds brought it to 22 logged defects: 16 fixed and verified, 6 small ones accepted. It is approved for still poses, not for animation.

## Use the pattern anywhere
1. Build it.
2. Open a fresh session with a strict brief and a clear intended use.
3. Get a list of faults with evidence.
4. Fix one thing, then repeat the same tests.
5. Stop when nothing serious is open, and write down what you accepted.
