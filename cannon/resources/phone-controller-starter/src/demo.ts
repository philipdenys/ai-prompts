import './style.css';
import { PhoneInput } from './phoneInput';

// A tiny shooting gallery. Replace this file with your own game: all you need is input.aim and input.onFire.
const canvas = document.querySelector('canvas')!;
const c = canvas.getContext('2d')!;
const input = new PhoneInput();
const targets = [0, 1, 2].map(() => ({ x: 0, y: 0 }));
let hits = 0;
let flash = 0;

const place = (t: { x: number; y: number }) => Object.assign(t, { x: Math.random() * 1.6 - 0.8, y: Math.random() * 1.4 - 0.7 });
targets.forEach(place);
const toScreen = (p: { x: number; y: number }) => ({ x: ((p.x + 1) / 2) * innerWidth, y: ((1 - p.y) / 2) * innerHeight });
const size = () => Math.min(innerWidth, innerHeight) * 0.07;

function fire() {
  flash = 1;
  const a = toScreen(input.aim);
  const hit = targets.find((t) => Math.hypot(toScreen(t).x - a.x, toScreen(t).y - a.y) < size());
  if (!hit) return;
  hits++;
  document.getElementById('score')!.textContent = `Hits: ${hits}`;
  place(hit);
}
input.onFire = fire;

input.onStatus = () => {
  const { on, qr } = input.status;
  document.getElementById('join')!.hidden = on;
  if (qr) (document.getElementById('qr') as HTMLImageElement).src = qr;
};

// The mouse works too, so you can try it without a phone.
addEventListener('pointermove', (e) => Object.assign(input.aim, { x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 }));
canvas.addEventListener('pointerdown', fire);

function draw() {
  const ratio = devicePixelRatio;
  if (canvas.width !== innerWidth * ratio || canvas.height !== innerHeight * ratio) {
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
  }
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  c.clearRect(0, 0, innerWidth, innerHeight);
  for (const t of targets) {
    const p = toScreen(t);
    c.fillStyle = '#d9483b';
    c.beginPath();
    c.arc(p.x, p.y, size(), 0, 7);
    c.fill();
    c.fillStyle = '#f5f1e8';
    c.beginPath();
    c.arc(p.x, p.y, size() * 0.45, 0, 7);
    c.fill();
  }
  const a = toScreen(input.aim);
  c.strokeStyle = '#ca9962';
  c.lineWidth = 5;
  c.beginPath();
  c.arc(a.x, a.y, 20 + flash * 18, 0, 7);
  c.moveTo(a.x - 34, a.y);
  c.lineTo(a.x + 34, a.y);
  c.moveTo(a.x, a.y - 34);
  c.lineTo(a.x, a.y + 34);
  c.stroke();
  flash *= 0.85;
  requestAnimationFrame(draw);
}
draw();
