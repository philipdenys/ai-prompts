# The original prompts

These are my real messages. File locations are removed, and short approvals are grouped.

## 1. The start
> make a train in blender
> work in phases... let me approve every step.
> use the following:
>
> 1. High-poly models
> 2. PBR textures
> 3. Emissive maps
> 4. Image-based lighting
> 5. Soft shadows
> 6. Planar reflection
> 7. Roughness map
> 8. Atmospheric fog
> 9. GPU particles
> 10. Bloom + ACES
>
> grill me for more info

The Reel shows the first line. The rest matters too, especially the last one.

## 2. The 16 questions
I chose from the options it offered. Long questions are shortened.

| It asked | I chose |
|---|---|
| Where does the finished train end up? | Blender render |
| What kind of train? | Steam locomotive |
| What is the scene and mood around it? | Wet station at night |
| How should I drive Blender? | Through MCP |
| What should the final output be? | Short video, 8–12 s |
| What happens in the shot? | Train arrives |
| Which look for the locomotive? | Belgian SNCB Type 12 |
| How much of the train do we build? | Locomotive, tender and 2 coaches |
| Which render engine? | EEVEE |
| What format should the video be? | 16:9, 1920 × 1080 |
| How close to the real 12.004 should the model be? | Faithful, not museum-grade |
| May I use outside assets? | Free CC0 textures and skies |
| Which station and period? | Fictional Belgian, 1939 |
| Which camera move for the arrival? | Low platform, slow push-in |
| How do you want to approve each phase? | Renders and a live look |
| Which extras should be included? | None |

It also corrected my list: Blender has no GPU particles, so it suggested another way to make steam.

## 3. The plan
The AI wrote a nine-phase plan. My answer:

> go, start phase 1

The phases are in `resources/9-phase-checklist.md`.

## 4. A later phase
Phases 5, 6 and 8 started in a new session. The AI had drafted these longer handoff messages for that. This is the core of phase 6:

> Start phase 6 (animation) of the Blender train project. Phases 0-5 are approved and committed.
>
> First read scripts/README.md (working agreement, scene facts, later notes, script warnings) and the plan it links to.
>
> Refine the arrival: TRAIN_CTRL["travel"] (0 to 30 m) drives position, wheels and rods. Brake from about 6 m/s to a stop near the lens (now frame 205), with a small settle at the end. Keep one control, so wheels cannot slip.
>
> Done when: v06 is saved, both videos are ready, and I have a short list of what to check. Then stop and ask for my approval. Do not commit or start phase 7 before I approve.

## 5. The approvals
Most of my other messages were this short:

> ok

> approved, commit phase 6

> yes, start phase 7

And the most honest one:

> approved, commit phase 7, but i don't want to render anything yet... i don't have the patience for the 2.5 hours rendering
