# Copy this: the self-playing test prompt

*I wrote this template afterwards, based on what worked in my project. It isn't one of my original prompts, and it hasn't been tested on other games.*

## Step 1: make the game testable
Replace the parts in [brackets].

```
I'm making [a card game / fighting game / racing game] in [Godot / Unity / the browser].

Before we make any graphics, build only the rules:
- Keep the rules completely separate from graphics and sound.
- The rules must run without a window, as fast as possible.
- Put all balance numbers, such as [health, damage, speed], in simple data files.
- Randomness must use a seed, so the same seed gives exactly the same match.

Ask me about anything that's unclear, then show me a plan before you build.
```

## Step 2: let it play itself
```
Now make the game test itself:
1. Write a simple computer player that only uses the same inputs as a person,
   with a realistic reaction delay and some randomness.
2. Let it play both sides for [60] full matches without graphics.
3. Use a different fixed seed for every match, and swap sides each match.
4. Report: wins per side, draws, average length, longest combo or streak,
   and which moves or cards are never used.
5. Fail the test if a match never ends, a player gets stuck, or the rules are broken.

Show me the results. Don't change any balance numbers yet.
```

## Step 3: make it fair
```
The result is [45–15]. I want it closer to [50/50].

Try three small changes to the balance numbers, one setting at a time,
and run the full test for each. Show a table with the changes and results.
Keep the character's personality: [TITAN must stay slower and stronger].
Recommend one and explain why. Then run it again with 500 new seeds
to check that it wasn't luck.
```

## Checklist
- [ ] The rules work without graphics
- [ ] Running the same test twice gives exactly the same result
- [ ] Sides are swapped
- [ ] The computer player doesn't cheat
- [ ] Every move or card is used at least once
- [ ] The final setting also works with new seeds
- [ ] A real person has played it

## Ideas for other games
| Game | Let it play | Watch for |
|---|---|---|
| Card game | Deck against deck | One deck that always wins |
| Strategy | Two identical armies | An advantage for whoever starts |
| Racing | Every car on every track | A car that's never the best choice |
| Platformer | One level, many attempts | Places where the player gets stuck |
