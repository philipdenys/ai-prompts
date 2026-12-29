# Technical breakdown

## In one minute
The AI never "drew" the car. It wrote Python that calculates every surface, and Blender ran it. Change a number, run it again, and you get a changed car.

| | |
|---|---|
| Input | 6 pictures, 1344 × 756 |
| Code | 3,600+ lines of Python |
| Model | 1,879,234 faces |
| Output | Five 4K stills and a 10-second turntable |
| Computer | MacBook-class M1 Pro chip, 32 GB memory |

## 1. Find the camera
The script marks 36 recognisable points, such as wheel centres and window corners, in two pictures. It then searches for the camera positions and 3D points that explain both pictures best.

**Why it helps:** you can render the model from the same angle and lay it over the picture. Mistakes become visible. The average miss was about 11 and 13 pixels, because AI-made pictures don't fully agree with each other.

## 2. Build one smooth body
The body is a set of smooth curves joined into a surface. Doors, hood and windows are cut out of that surface.

**Why it helps:** gaps stay even, and reflections flow from one panel to the next.
**The cost:** the mesh is dense and hard to edit by hand. You change the script instead.

## 3. Check it with zebra stripes
The car is rendered with a black and white striped reflection. Smooth stripes mean a smooth body. A wobble means a dent.

## 4. Connect the moving parts
One control has settings for distance, steering, ride height and each door.

- **Rolling:** wheel rotation = distance ÷ tyre radius.
- **Steering:** the inner front wheel turns more than the outer one. At 28°, they turn 32.1° and 24.8°.
- **Doors:** glass, trim and stickers move with the door.

## 5. Test it like a machine
| Test | Result |
|---|---|
| Travel one tyre circumference | Wheel turns 360.000° |
| 15 combinations of steering and ride height | Left wheels touch nothing |
| Open the left door in steps | Clear from 6° to 60° |
| Look for holes and stray geometry | None found |

The door test found a real mistake: the hinge was in the wrong place and cut into the fender.

## 6. Render
Large soft lights, a seamless grey background and Blender's Cycles engine. The 300 video frames took roughly 2 hours.

## What isn't perfect
- The doors slightly overlap the roof trim in the first 3° of opening.
- The side window's lower edge sits 2–3 cm too high at the front.
- 33 parts still have a few tiny faces with inconsistent shading. I couldn't see it in the renders.
