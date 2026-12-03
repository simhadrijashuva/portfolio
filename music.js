// Synthesized lo-fi background music (Web Audio API, no audio files needed)
(function () {
  let ctx = null;
  let playing = false;
  let timer = null;
  let step = 0;
  let master = null;

  // Chord progression (Am - F - C - G) as frequencies in Hz
  const chords = [
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [261.63, 329.63, 392.0],
    [196.0, 246.94, 293.66],
  ];
  // Melody notes for the arpeggio (one per 8th note)
  const melody = [440, 523.25, 659.25, 523.25, 392, 440, 523.25, 392];
  const BEAT = 0.5; // seconds per beat (120 BPM)

  function ensureCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.15;
      master.connect(ctx.destination);
    }
  }

  function playTone(freq, start, dur, type, vol) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(vol, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(master);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  function scheduleBar() {
    const now = ctx.currentTime + 0.05;
    const chord = chords[Math.floor(step / 8) % chords.length];
    // Pad: sustained chord for the whole bar
    chord.forEach((f) => playTone(f / 2, now, BEAT * 4, "sine", 0.12));
    // Bass on the root note
    playTone(chord[0] / 4, now, BEAT * 4, "triangle", 0.25);
    // Arpeggio melody, 8 eighth notes
    for (let i = 0; i < 8; i++) {
      const t = now + i * (BEAT / 2);
      playTone(melody[(i + step) % melody.length], t, 0.35, "square", 0.05);
    }
    step += 8;
  }

  function start() {
    ensureCtx();
    if (ctx.state === "suspended") ctx.resume();
    playing = true;
    scheduleBar();
    timer = setInterval(scheduleBar, BEAT * 4 * 1000);
    btn.textContent = "♪ MUSIC: ON";
  }

  function stop() {
    playing = false;
    clearInterval(timer);
    if (ctx) ctx.suspend();
    btn.textContent = "♪ MUSIC: OFF";
  }

  // Button in the terminal bar
  const btn = document.createElement("button");
  btn.className = "music-btn";
  btn.textContent = "♪ MUSIC: OFF";
  btn.addEventListener("click", () => (playing ? stop() : start()));
  document.querySelector(".terminal-bar").appendChild(btn);
})();
