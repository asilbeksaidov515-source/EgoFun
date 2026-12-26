// Amir Temur: 1370 — Buyuk Imperiya (Ovoz tizimi — Web Audio API + Nutq)
window.TEMUR_AUDIO = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type = "sine", vol = 0.08, delay = 0, slideTo = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function noise(dur = 0.12, vol = 0.06, filterFreq = 900, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, now);
    const gain = c.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
  }

  function speak(text) {
    if (!enabled || !("speechSynthesis" in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "uz-UZ";
      u.rate = 0.96;
      u.pitch = 0.9;
      u.volume = 0.85;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      if (!enabled && "speechSynthesis" in window) window.speechSynthesis.cancel();
      if (enabled) this.click();
      return enabled;
    },
    click: () => tone(520, 0.06, "triangle", 0.06, 0, 640),
    build: () => {
      tone(190, 0.12, "square", 0.06, 0, 120);
      noise(0.09, 0.05, 600, 0.06);
      tone(280, 0.14, "triangle", 0.07, 0.14, 340);
    },
    order: () => {
      tone(340, 0.08, "sine", 0.06, 0, 520);
      tone(520, 0.1, "triangle", 0.05, 0.06, 680);
    },
    sword: () => {
      noise(0.14, 0.09, 2600, 0);
      tone(1200, 0.09, "sawtooth", 0.04, 0, 420);
    },
    arrow: () => {
      noise(0.09, 0.05, 1900, 0);
      tone(680, 0.07, "sine", 0.03, 0, 260);
    },
    hooves: () => {
      for (let i = 0; i < 4; i++) {
        noise(0.05, 0.05, 320 + (i % 2) * 90, i * 0.11);
      }
    },
    siege: () => {
      tone(95, 0.35, "sawtooth", 0.11, 0, 42);
      noise(0.32, 0.12, 260, 0.03);
    },
    victory: () => {
      tone(261.63, 0.25, "sawtooth", 0.06, 0);
      tone(329.63, 0.25, "sawtooth", 0.06, 0.18);
      tone(392.0, 0.32, "sawtooth", 0.07, 0.36);
      tone(523.25, 0.65, "sawtooth", 0.08, 0.56);
    },
    defeat: () => {
      tone(293.66, 0.35, "triangle", 0.07, 0, 260);
      tone(220.0, 0.55, "triangle", 0.07, 0.28, 170);
    },
    speak
  };
})();
