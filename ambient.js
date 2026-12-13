// A filtered surf loop and an original, sparse electric piano motif.
// Nothing is downloaded or played until the visitor enables audio.
const ambience = (() => {
  const tunes = [
    [62,69,76,78,0,73,0,0,59,66,74,0,73,69,0,0,55,62,71,73,0,74,0,0,57,64,69,0,71,0,0,0],
    [55,62,71,74,78,0,76,0,57,64,73,0,71,69,0,0,54,61,69,73,0,76,0,0,59,66,74,0,69,0,0,0],
    [47,0,66,0,78,0,76,0,50,57,0,69,0,73,0,0,43,0,62,71,0,74,0,0,45,52,0,64,0,69,0,0]
  ];
  let ctx, volume, noiseGain, filter, timer, pauseTimer, next, step, current=0;
  function setup() {
    ctx = new AudioContext();
    volume = ctx.createGain();
    volume.gain.value = 0;
    volume.connect(ctx.destination);
    const buf = ctx.createBuffer(2, ctx.sampleRate * 7, ctx.sampleRate);
    for (let ch=0; ch<2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i=0; i<data.length; i++) data[i] = Math.random()*2-1;
    }
    const waves = ctx.createBufferSource();
    waves.buffer = buf;
    waves.loop = true;
    filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    noiseGain = ctx.createGain();
    waves.connect(filter).connect(noiseGain).connect(volume);
    waves.start();
    const swell = ctx.createOscillator(), depth = ctx.createGain();
    swell.frequency.value = .127;
    depth.gain.value = .032;
    swell.connect(depth).connect(noiseGain.gain);
    swell.start();
    scene(current);
  }
  function scene(i) {
    current = i;
    step = 0;
    if (!ctx) return;
    filter.frequency.setTargetAtTime([1080,510,690][current],ctx.currentTime,.4);
    noiseGain.gain.setTargetAtTime([.108,.07,.038][current],ctx.currentTime,.4);
  }
  function playNote(midi, at) {
    const tone = ctx.createOscillator(), env = ctx.createGain();
    tone.frequency.value = 440 * 2 ** ((midi-69)/12);
    env.gain.setValueAtTime(0,at);
    env.gain.linearRampToValueAtTime(midi < 60 ? .074 : .047,at+.035);
    env.gain.exponentialRampToValueAtTime(.0001,at+4.8);
    tone.connect(env).connect(volume);
    tone.start(at);
    tone.stop(at+5);
  }
  function schedule() {
    if (next < ctx.currentTime) next = ctx.currentTime + .04;
    while (next < ctx.currentTime+.45) {
      const note = tunes[current][step];
      if (note) playNote(note,next);
      if (step % 8 === 0) playNote(note-12,next);
      step = (step+1)%32;
      next += [.56,.49,.72][current];
    }
  }
  async function start() {
    if (!ctx) setup();
    clearTimeout(pauseTimer);
    await ctx.resume();
    volume.gain.setTargetAtTime(.8,ctx.currentTime,.38);
    next = ctx.currentTime + .12;
    schedule();
    timer = setInterval(schedule,150);
  }
  function stop() {
    clearInterval(timer);
    volume.gain.setTargetAtTime(0,ctx.currentTime,.065);
    pauseTimer = setTimeout(()=>ctx.suspend(),500);
  }
  return {start,stop,scene};
})();
