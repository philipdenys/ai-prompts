# Prompt template

I wrote this template after the build, based on what worked. It isn't the exact text I used; that is in `original-prompts.md`.

Open your AI coding agent in an empty folder and send prompt 1. Replace everything in [BRACKETS].

## Prompt 1: interview and plan
```
Make [a vintage tram arriving in the rain] in Blender.

Don't build anything yet.

1. Interview me first. Ask about the gaps in rounds of up to four questions, most important first. Give me options and recommend one. Cover at least: final output, place and period, what happens in the shot, camera, level of detail, outside assets, and how long a render may take.
2. If I ask for something Blender can't do, say so and suggest what to use instead.
3. Write a plan in phases: rough shapes, main model, surroundings, materials, animation, lighting, effects, final look. Skip what doesn't apply.
4. For each phase, say what I will see and how you will check it.

Rules:
- Build with Python scripts that I can run again.
- Use real-world sizes.
- Use only assets with a licence that allows my use, and list every source.
- Save a new .blend file for each phase. Never overwrite an earlier one.
- Stop after every phase and wait for my OK.
```

## Prompt 2: start building
```
The plan is approved. Start with phase 1: simple shapes at real size, the camera, and rough timing.

Show me the first, middle and last frame. Look at them yourself first and fix clear mistakes. Finish with a short list of what I should check.
```

## Prompt 3: motion
```
Animate [the arrival]. Drive all connected movement from one control, so parts can't drift apart. Check it with numbers on every frame, then render a small preview video and look at frames across it before showing me.
```

## Prompt 4: test the risky part
```
Before you build the [steam / water / reflections] in full, test it on three small frames. Tell me whether it looks convincing, what it adds to the render time per frame, and what the alternative is.
```

## Prompt 5: hand over to a new session
```
Write a handoff file for a new session that knows nothing about this project. Include our working agreement, what is finished, facts about the scene, known flaws, how to run each script, and what must not be done. Then write the message I should send to start the next phase.
```

## Prompt 6: final render
```
Render three full-quality frames from different moments and measure the time per frame. Tell me how long the whole job will take, and wait for my OK. Save frames separately, so the render can stop and continue.
```

## Tips
- Think of one shot, not a film. Eight to twelve seconds is plenty.
- Need a vertical video? Say so in the interview. I chose widescreen and had to set up a vertical camera later.
- Night and fog help a scene feel big, and hide what you didn't build.
