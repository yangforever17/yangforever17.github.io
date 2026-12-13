// Original ambient animation in the 1672 x 941 coordinate space of the three covers.
(() => {
  const hero = document.querySelector('#home');
  const button = hero.querySelector('.motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {sin, cos, PI} = Math;
  const tau = PI * 2;
  const clamp = x => Math.max(0, Math.min(1, x));
  const envelope = (p, ramp) => clamp(Math.min(p, 1 - p) * ramp);
  let seed = 17;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  // Positions are sampled once, never per frame. Each reflection has its own period.
  const samples = Array.from({length: 175}, () => ({
    u: random(), v: random(), phase: random(), speed: random(), size: random()
  }));
  function glow(x, y, radius, color, strength) {
    const g = ctx.createRadialGradient(x,y,0,x,y,radius);
    g.addColorStop(0,color);
    g.addColorStop(1,'transparent');
    ctx.globalAlpha = strength;
    ctx.fillStyle = g;
    ctx.fillRect(x-radius, y-radius, radius*2, radius*2);
  }
  function glint(x, y, size, brightness, color) {
    if (brightness < .04) return;
    ctx.fillStyle = color;
    ctx.globalAlpha = brightness;
    ctx.beginPath();
    ctx.moveTo(x-size, y);
    ctx.quadraticCurveTo(x, y, x, y-size*1.28);
    ctx.quadraticCurveTo(x, y, x+size, y);
    ctx.quadraticCurveTo(x, y, x, y+size*1.28);
    ctx.quadraticCurveTo(x, y, x-size, y);
    ctx.fill();
  }
  function water(t, dusk) {
    for (const {u,v,phase,speed,size} of samples) {
      const p = (phase + t * (.38 + speed * .52)) % 1;
      const a = sin(PI * p) ** 6;
      if (a < .035) continue;
      // Follow the shore and leave the ferry, rails, and foreground grasses untouched.
      // A sliver of sea to the left of the cat remains visible in portrait mode.
      const distant = !dusk && speed < .19;
      let x = distant ? 680 + 184*u : (dusk ? 920 : 650) * u;
      const y = distant ? 679 + 12*v :
          dusk ? 647 + v * (129 - 47*u) : 680 + v * (94 - 74*u);
      if (dusk && ((x>405 && x<590 && y<688) || (x>765 && y>660))) continue;
      if (!dusk && !distant && (x>382 && y>750-0.25*(x-382))) continue;
      x += (p-.5) * (distant ? 7 : 12 + v*16);
      const color = dusk ? (speed>.42 ? '#ffbe81' : '#ffeec3') : '#edffff';
      ctx.fillStyle = color;
      ctx.globalAlpha = a * (dusk ? .62 : .8);
      const radius = (1.5 + size*4 + 2*v) * (.6+.4*a) * (distant ? .66 : 1);
      ctx.beginPath();
      ctx.ellipse(x, y, radius, .55+size*.75, 0, 0, tau);
      ctx.fill();
      if (size > .9) {
        glow(x,y,11,color,.29*a);
        glint(x,y,(distant ? 2.7 : 4.2)*a,a,'#fff');
      }
    }
  }

  // The wing tips fold in slightly on the upstroke. The flock glides between beats.
  function gull(t, x, y, size, phase) {
    const beat = sin(6.3*t+phase) * clamp(2*cos(1.05*t+phase)-.24);
    const lift = 4.3 + 5.7*beat;
    const span = 14 - Math.abs(beat)*2;
    ctx.save();
    ctx.translate(x, y + .48*beat);
    ctx.rotate(-.08+.1*sin(.8*t+phase));
    ctx.scale(size,size);
    ctx.globalAlpha = .94;
    for (const side of [1,-1]) {
      ctx.fillStyle = side === 1 ? '#fff' : '#e6f6ff';
      ctx.beginPath();
      ctx.moveTo(-.7,1.1);
      ctx.quadraticCurveTo(5,-6,span,-lift);
      ctx.quadraticCurveTo(6,-3,1.3,2);
      ctx.closePath();
      ctx.fill();
      ctx.scale(-1,1);
    }
    ctx.restore();
  }
  // A slight roll about the long axis alternates the lit and shaded faces of each leaf.
  function leaf(x,y,size,angle,roll,dusk,opacity) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(size, size*roll);
    ctx.globalAlpha = opacity;
    ctx.fillStyle = dusk ? '#97382c' : '#438746';
    ctx.beginPath();
    ctx.moveTo(-10,0);
    ctx.quadraticCurveTo(-1,-7,10,0);
    ctx.quadraticCurveTo(2,6,-10,0);
    ctx.fill();
    ctx.fillStyle = dusk ? '#ffae4b' : '#c3ec58';
    ctx.beginPath();
    ctx.moveTo(-10,0);
    ctx.quadraticCurveTo(-1,-7,10,0);
    ctx.quadraticCurveTo(0,-2,-10,0);
    ctx.fill();
    ctx.restore();
  }
  function summer(t) {
    water(t,false);
    const portrait = canvas.width < canvas.height * 1.12;
    const p = portrait ? ((t+6.5)%23)/23 : ((t+19)%42)/42;
    const x = portrait ? 660+p*570 : 38+p*1300;
    const y = (portrait ? 227 : 186) + 18*sin(t*.26) - p*50;
    if (p > .01 && p < .99) {
      // A slow bank across the open part of the sky.
      const fade = envelope(p,12);
      gull(t,x,y,(portrait ? 1.1 : .86)*fade,0);
      gull(t,x-58+7*sin(.54*t),y+22+6*sin(.39*t),(portrait ? .78 : .59)*fade,1.3);
    }
    for(let i=0; i<4; i++) {
      const u = (t/(12+i*.7) + [.45,.12,.69,.93][i])%1;
      const wave = t*1.42+i*2;
      const lx = 80 + u*1640;
      const ly = 856 - u*(405+i*33) + 37*sin(.009*lx+i*3.7) + 10*sin(wave);
      leaf(lx,ly,.63+.16*i,-.32+.42*cos(.009*lx+i*3.7)+.32*cos(wave),
           sin(wave*1.43+i),false,.93*envelope(u,7));
    }
    glow(1523,361,28,'#ff4429',.2+.17*cos(3*t));
  }
  function evening(t) {
    water(t,true);
    const light = .26 + .055*sin(1.8*t) + .035*sin(.8*t);
    glow(1577,207,84,'#ffd17b',light);
    for(let i=0; i<5; i++) {
      const p = (t/(15+i) + [.18,.6,.05,.81,.43][i])%1;
      const swing = t*(1.18-.08*i)+i*2;
      const x = [860,1034,1180,1290,1600][i] - p*574 + 41*sin(swing);
      const y = 30 + 771*p + 12*cos(2*swing);
      leaf(x,y,.8+i*.15, .6+sin(swing)*1.05,cos(1.55*swing),true,.93*envelope(p,6));
    }
  }
  function night(t) {
    for (let i=0;i<84;i++) {
      const {u,v,phase,speed,size} = samples[i];
      const x = 20+u*1480, y = 14+v*518;
      if ((x>1030 && y>275) || (x>1280 && y>158)) continue;
      const a = (.5+.5*cos(t*(1.1+speed*1.45)+phase*tau)) ** 4;
      if (a < .03) continue;
      glow(x,y,4+size*5,'#6dbaff',.46*a);
      glint(x,y,(1.5+size*2.5)*(.6+.4*a),a,'#effaff');
    }
    glow(881,270,23,'#8de8ff',.32+.16*sin(2*t));
    // Short-lived secondary streak, roughly parallel to the painted meteor.
    const progress = ((t+13.5)%17)/1.55;
    if (progress < 1) {
      const x = 978-progress*433, y = 32+progress*269;
      const a = sin(PI*progress)**2;
      const trail = ctx.createLinearGradient(x,y,x+118,y-73);
      trail.addColorStop(0,'#f8ffff');
      trail.addColorStop(1,'transparent');
      ctx.globalAlpha = .83*a;
      ctx.fillStyle = trail;
      ctx.beginPath();
      ctx.moveTo(x-1,y);
      ctx.lineTo(x+118,y-73);
      ctx.lineTo(x+1,y+1.5);
      ctx.fill();
      glow(x,y,12,'#85dfff',a*.8);
      glint(x,y,3.4,a,'white');
    }
    for (let i=0;i<16;i++) {
      const {u,v,speed,phase} = samples[i];
      const x = 1640*u + 25*sin(.65*t+i);
      const y = 679 + 231*v + 12*cos(.88*t+i) - 18*sin(t*.4);
      const a = (.5+.5*sin(t*(.86+speed)+phase*tau)) ** 2;
      glow(x,y,10+7*speed,'#e0ff6e',.48*a);
      ctx.globalAlpha = a;
      ctx.fillStyle = '#fffca1';
      ctx.beginPath();
      ctx.arc(x,y,1.25+speed*.8,0,tau);
      ctx.fill();
    }
  }

  const draw = [summer, evening, night];
  const clocks = [0,0,0];
  let scene, visible = false, paused = reduced.matches, frameId = 0, previous = 0;
  let scale, dx, dy;
  function paint() {
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (paused && reduced.matches) return;
    ctx.setTransform(scale,0,0,scale,dx,dy);
    draw[scene](clocks[scene]);
  }
  function fit() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    // Match CSS object-fit: cover, including the mobile crop. Limit fill cost on Retina.
    const density = Math.min(devicePixelRatio,1.75,Math.sqrt(2200000/(w*h)));
    canvas.width = Math.round(w*density);
    canvas.height = Math.round(h*density);
    const [px,py] = getComputedStyle(canvas).objectPosition.split(' ').map(parseFloat);
    scale = Math.max(canvas.width/1672, canvas.height/941);
    dx = (canvas.width-1672*scale)*px/100;
    dy = (canvas.height-941*scale)*py/100;
    paint();
  }
  function tick(now) {
    if (now-previous >= 32) {
      if (previous) clocks[scene] += Math.min(.08,(now-previous)/1000);
      previous = now;
      paint();
    }
    frameId = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frameId);
    previous = 0;
    if (visible && !paused && !document.hidden) frameId = requestAnimationFrame(tick);
  }
  function setPaused(value) {
    paused = value;
    button.classList.toggle('paused',value);
    button.title = value ? 'Play background motion' : 'Pause background motion';
    button.setAttribute('aria-label',button.title);
    paint();
    sync();
  }
  function select() {
    scene = Number(hero.dataset.index);
    hero.querySelector('.frame.active').append(canvas);
    fit();
  }
  select();
  button.hidden = false;
  setPaused(paused);
  button.addEventListener('click',()=>setPaused(!paused));
  reduced.addEventListener('change',e=>setPaused(e.matches));
  hero.addEventListener('scenechange',select);
  hero.addEventListener('coverresize',fit);
  new ResizeObserver(fit).observe(canvas);
  new IntersectionObserver(([entry])=>{
    visible = entry.isIntersecting;
    sync();
  }).observe(hero);
  document.addEventListener('visibilitychange',sync);
})();
