# Phone controller starter

A small shooting gallery that you play by pointing your iPhone at the screen.

## Run it

```sh
npm install
npm run dev
```

1. Open the `localhost` address it prints, on your computer.
2. Scan the code with an iPhone on the same Wi-Fi.
3. Safari warns you: choose Show Details, then visit this website.
4. Press Start, allow motion, point at the middle of the screen and tap.
5. Point and tap. The mouse works too.

`npm test` runs the aiming tests, `npm run build` checks the code. The phone only works with `npm run dev`, because the relay lives there.

## Use it in your own game

Replace `src/demo.ts`. You need two things:

```ts
const input = new PhoneInput();
input.onFire = () => shoot(input.aim); // x and y from -1 to 1, up is positive
```

| File | What it does |
|---|---|
| `src/config.ts` | How far you have to turn, and smoothing |
| `src/phoneAim.ts` | From phone angles to a place on the screen |
| `src/phone.ts` | The page on the phone |
| `src/phoneInput.ts` | Receives aim and taps in your game |
| `vite/phoneRelay.ts` | Certificate, QR code and connection |

## It doesn't connect?

- **Stays on "Connecting…":** check the Wi-Fi. Guest networks often keep devices apart. On a Mac, also check System Settings > Network > Firewall > Options, and allow `node`.
- **"Motion access is off":** close the tab, scan again and choose Allow.
- **"Scan the code again":** the server was restarted, so there is a new code.
- **The aim is off:** point at the middle and press Centre.

Don't run this on public Wi-Fi: others on the network can load the project's files while it runs.
