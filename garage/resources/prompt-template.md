# Prompt template

I wrote this template after the build, based on what worked. It isn't the exact text I used; that is in `original-prompts.md`.

Put your pictures in an empty folder, open your AI coding agent there, and send prompt 1. Replace everything in [BRACKETS].

## Prompt 1: interview and plan
```
This folder contains reference images of [OBJECT]. I want to build it in Blender as [a photoreal model for renders and animation].

Don't build anything yet.

1. Study every image. Tell me what each one shows, where they contradict each other, and what no image shows.
2. Interview me about the gaps, one question at a time, most important first. Give me options and recommend one. Cover at least: use, level of detail, what must move, which image wins in a conflict, the closest camera shot, and what you will deliver.
3. Write a plan in phases: rough shape, main surface, exterior parts, interior, materials, moving parts, final renders. Skip what doesn't apply.
4. For each phase, say how you will check it.

Rules:
- Build everything with Python scripts that run in Blender from the command line, so any change can be rebuilt.
- Keep all dimensions in one file, in real-world units.
- Never change my original images.
- Stop after every phase and wait for my OK.
```

## Prompt 2: start building
```
The plan is approved. Start with phase 1.

First work out the camera position of [MAIN IMAGE], so you can render the model from the same angle. After building, lay your render over the image, look at the result yourself, and fix clear differences before showing me.

Finish with: what to look at, what you checked, and what still differs from the images.
```

## Prompt 3: correct something
Add a screenshot with the problem circled.
```
[This part] looks [wrong in this way]. Study it in all the reference images first. Tell me what caused it, fix it, and show the images and the new version side by side. Check that nothing around it broke.
```

## Prompt 4: test the moving parts
```
Move every moving part through its full range in steps. At each step, check for parts that cut through each other. List every collision with its position, fix the real ones, and test again.
```

## Prompt 5: final renders
```
Set up a [grey photo studio]. Render one test frame and tell me how long the full job will take. Wait for my OK. Then render [5 stills at 4K and a 10-second turntable], check them at full size, and list anything that isn't right.
```

## Tips
- Good pictures: front, side, and two opposite three-quarter views.
- Start with something simpler than a car, such as a lamp, speaker or camera.
- If the AI says it matches, ask to see the overlay.
