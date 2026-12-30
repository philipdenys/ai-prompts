const part = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : null);

/** The computer's side: receives the aim (-1 to 1 on both axes, up is positive) and the taps. */
export class PhoneInput {
  readonly aim = { x: 0, y: 0 };
  readonly status = { link: '', qr: '', on: false };
  held = false;
  onStatus = () => {};
  onFire = () => {};

  constructor() {
    this.connect();
  }

  private connect() {
    const ws = new WebSocket(`ws://${location.host}/phone-relay`);
    ws.onmessage = (e) => this.receive(JSON.parse(e.data));
    ws.onclose = () => {
      this.setPhone(false);
      setTimeout(() => this.connect(), 1000);
    };
  }

  private receive(m: Record<string, unknown>) {
    if (m.t === 'link') {
      this.status.link = String(m.link);
      this.status.qr = String(m.qr);
      return this.onStatus();
    }
    if (m.t === 'phone') return this.setPhone(!!m.on);
    const [x, y] = [part(m.x), part(m.y)];
    // A shot brings its own aim along, so it goes where the phone pointed.
    if (x !== null && y !== null) Object.assign(this.aim, { x, y });
    if (m.t === 'fire') {
      this.held = true;
      this.onFire();
    }
    if (m.t === 'release') this.held = false;
  }

  private setPhone(on: boolean) {
    if (!on) this.held = false;
    this.status.on = on;
    this.onStatus();
  }
}
