# The prompts

## What I really typed

**1. The start**

```text
research this:
[link to an existing iPhone lightgun app]

see if we can use this for our game
```

The AI found that the app's computer program had no Mac version. It offered to build our own instead.

**2. Two choices**

- How should the game get phone aiming? **Build our own**
- What can you test with? **iPhone, no PC**

**3. A plan**

The AI wrote a plan and I approved it. The best part of that plan was step one: *prove the connection first*, because Safari might refuse it.

**4. The result**

```text
it connects, commit the phone controller
```

43 minutes passed between the first message and this one. The game already existed. Only the phone controller was new.

## A prompt you can reuse

**This one was written afterwards**, with what we learned. It is not the prompt that built the original. Fill in the parts in brackets.

```text
Add an iPhone as motion controller to my browser game.

My game: [what it is, and which framework or build tool it uses]
It now reads aim and fire from: [file or function]

What the player does:
1. Clicks "Use your iPhone" in the game and scans a QR code.
2. Presses Start on the phone and allows motion access.
3. Points at the middle of the screen and taps to set the centre.
4. Points to aim, taps to fire. The mouse keeps working.

Requirements:
- The phone page is a normal web page. No app.
- iPhone motion sensors need HTTPS and a tap before asking permission.
- Run a relay on my computer that passes WebSocket messages from the phone to the game. Use a self-signed certificate for local use.
- Put a random token in the QR link. Refuse a wrong token and a second phone.
- Turn the angles into the direction the phone's top edge points. Rolling the phone must not move the aim, and crossing north must not make it jump.
- 20 degrees left or right and 12 degrees up or down reach the edges of the screen. Keep these numbers in one config file.
- Send the aim along with every shot. Skip aim updates when the connection is behind.
- Add a Centre button against drift. Pause the game when the phone disconnects.
- Only open a port to the network in a separate development command.

Work in this order:
1. Show me a short plan and ask what you need to know.
2. Prove first that a real iPhone can connect. Stop and tell me if it can't.
3. Write the aim as a separate function without any page code, with tests for left, right, up, down, crossing north, rolling and the edges.
4. Connect it to the game.
5. Test the relay with a scripted phone, then tell me exactly what to check on my iPhone.
```

## Why it worked

- **Start with "can we use this?"** The AI may find that the answer is no, and suggest something better.
- **Test the scary part first.** Here that was the connection, not the aiming.
- **Ask what only you can test.** An AI can fake a phone, but not feel whether aiming is pleasant.
