# How it works

```text
iPhone  --- Wi-Fi --->  small relay on your computer  --->  game in the browser
"I point here, and I tapped"                                moves the crosshair, fires
```

## 1. Joining

The computer makes a secure web page on your own network and shows its address as a QR code. The link contains a random token, so only someone who scans the code can join.

## 2. Pointing

Safari reports how the phone is turned. Two angles are enough:

| Angle | Means |
|---|---|
| `alpha` | Turned left or right |
| `beta` | Tipped up or down |

Using them directly goes wrong: the numbers jump when you cross north, and flip when you roll the phone. So the code first works out **where the top edge of the phone points**, and compares that with the centre you set.

Turning 20 degrees sideways or 12 degrees up reaches the edge of the screen. A little smoothing takes out the shaking of your hand.

## 3. Firing

A tap sends the shot **together with the aim at that moment**. If the Wi-Fi is slow, the shot still goes where you pointed.

Aim updates are different: an old one is useless, so they are skipped when the connection falls behind.

## 4. Staying safe

- A wrong token is refused, and so is a second phone.
- Messages are limited in size, and every number is checked before use.
- The port is only open while the development server runs. During that time, **others on your Wi-Fi can load your project's files**, so don't use it on public Wi-Fi.

## Why Safari warns you

iPhones only share motion data with secure pages. Your computer makes its own certificate for that, and Safari doesn't know it. For your own computer on your own network you can choose Show Details, then visit this website. **Don't do that for websites you don't know.**

## Putting it online

This version is meant for one room. An online version needs a normal domain with a real certificate, and a server that connects each phone to the right game.
