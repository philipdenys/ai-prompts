# Technical breakdown

## The short version
The AI wrote Python. Blender ran it and built the scene. After every phase I looked at pictures and said yes or no.

## The numbers
| | |
|---|---|
| First message to finished scene | 3 h 31 min |
| Objects | 474 |
| Triangles | About 9.9 million, of which 8 million in the station |
| Script code | 2,052 lines, including checks |
| Shot | 240 frames at 24 fps |

## The parts
**Train.** The locomotive and tender follow the real 21.19 m length. All shapes come from code; photos were used only to look at.

**Textures.** Brick, rust, wood and stone are free CC0 textures from ambientCG. The night sky is a CC0 image from Poly Haven.

**Wheels.** One number says how far the train has travelled. Each wheel turns by that distance divided by its radius, and the rods follow. That's why nothing slips.

**Puddles.** One mask decides where water lies. Wet areas get a smooth, reflective surface and the stone around them stays rough.

**Steam.** Each puff knows when it was born, and its place is calculated from the frame number. There's no slow smoke simulation, and any frame can be rendered alone.

**Colour.** Frames are saved without colour grading. The final look is added later in under a second per frame, so changing it doesn't mean rendering again.

## What went wrong
| Problem | Fix |
|---|---|
| Puddles didn't show the fog | Used a different reflection method |
| Steam looked like black smoke | Gave it a little sky-coloured light |
| Thick steam had straight, boxy edges | Added a "Voxelize Grid" node |
| Two renders at once weren't faster | Rendered one at a time |
| The end frame hid the coaches | Compared two cameras and chose the wider one |

## How new sessions kept up
Long projects outgrow one conversation. The AI kept a handoff file with the working agreement, scene facts, known flaws and script warnings. Each new session read that first.
