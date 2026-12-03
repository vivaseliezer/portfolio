/**
 * Highway Car Dodge — Turbo Night HD Edition
 * High-DPI HTML5 Canvas Racer with volumetric headlights, wet asphalt reflections,
 * dynamic streetlamps, Nitro boost, Near-Miss combos, particle explosions & Web Audio SFX.
 */
(() => {
  const canvas = document.getElementById('roadCanvas');
  const ctx = canvas.getContext('2d');

  const scoreVal = document.getElementById('scoreVal');
  const highScoreVal = document.getElementById('highScoreVal');
  const speedVal = document.getElementById('speedVal');
  const nitroFill = document.getElementById('nitroFill');
  const comboBanner = document.getElementById('comboBanner');
  const startScreen = document.getElementById('startScreen');
  const overlayTitle = document.getElementById('overlayTitle');
  const overlaySub = document.getElementById('overlaySub');
  const finalStats = document.getElementById('finalStats');
  const finalScoreEl = document.getElementById('finalScore');
  const finalSpeedEl = document.getElementById('finalSpeed');
  const finalNearEl = document.getElementById('finalNear');
  const startBtn = document.getElementById('startBtn');
  const muteBtn = document.getElementById('muteBtn');

  const STORAGE_KEY = 'highway_car_dodge_hd_best';
  let bestScore = Number(localStorage.getItem(STORAGE_KEY) || 0);
  highScoreVal.textContent = bestScore.toLocaleString();

  let W = 0, H = 0, DPR = 1;
  let roadX = 0, roadW = 460, laneCount = 4, laneW = 115;

  // Procedural asphalt grain tile for ultra-crisp road texture
  const asphaltTile = document.createElement('canvas');
  asphaltTile.width = 160;
  asphaltTile.height = 160;
  const actx = asphaltTile.getContext('2d');
  actx.fillStyle = '#181c26';
  actx.fillRect(0, 0, 160, 160);
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * 160;
    const y = Math.random() * 160;
    const v = 18 + Math.floor(Math.random() * 28);
    actx.fillStyle = `rgba(${v + 6},${v + 10},${v + 20},0.42)`;
    actx.fillRect(x, y, 1.5, 1.5);
  }
  let asphaltPattern = null;

  function resize() {
    DPR = Math.min(2.5, window.devicePixelRatio || 1);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    roadW = Math.min(540, Math.max(320, Math.floor(W * 0.54)));
    laneW = roadW / laneCount;
    roadX = Math.floor((W - roadW) / 2);
    asphaltPattern = ctx.createPattern(asphaltTile, 'repeat');
    if (player) {
      player.x = clamp(player.x, roadX + 18, roadX + roadW - player.w - 18);
      player.y = clamp(player.y, H * 0.25, H - player.h - 26);
    }
  }
  window.addEventListener('resize', resize);

  /* ---------- Procedural Web Audio SFX ---------- */
  let audioCtx = null;
  let muted = false;
  let engineOsc = null;
  let engineGain = null;

  function initAudio() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    engineOsc = audioCtx.createOscillator();
    engineGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    engineOsc.type = 'sawtooth';
    engineOsc.frequency.value = 55;
    engineGain.gain.value = 0.0001;
    engineOsc.connect(filter);
    filter.connect(engineGain);
    engineGain.connect(audioCtx.destination);
    engineOsc.start();
  }

  function playSfx(kind) {
    if (muted || !audioCtx) return;
    const now = audioCtx.currentTime;
    if (kind === 'near') {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(640, now);
      o.frequency.exponentialRampToValueAtTime(1120, now + 0.14);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(now); o.stop(now + 0.19);
    } else if (kind === 'crash') {
      const bufSize = audioCtx.sampleRate * 0.45;
      const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.35));
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      src.connect(g); g.connect(audioCtx.destination);
      src.start(now);
    }
  }

  muteBtn.addEventListener('click', () => {
    muted = !muted;
    muteBtn.textContent = muted ? '🔇' : '🔊';
    if (engineGain && audioCtx) {
      engineGain.gain.setTargetAtTime(muted || !running ? 0.0001 : 0.04, audioCtx.currentTime, 0.05);
    }
  });

  /* ---------- Controls ---------- */
  const keys = { left: false, right: false, up: false, down: false, nitro: false };
  function setKey(e, down) {
    const k = e.key.toLowerCase();
    if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' '].includes(k)) e.preventDefault();
    if (k === 'arrowleft' || k === 'a') keys.left = down;
    if (k === 'arrowright' || k === 'd') keys.right = down;
    if (k === 'arrowup' || k === 'w') keys.up = down;
    if (k === 'arrowdown' || k === 's') keys.down = down;
    if (k === ' ' || k === 'shift') keys.nitro = down;
    if (down && k === 'enter' && !running) startGame();
  }
  window.addEventListener('keydown', (e) => setKey(e, true));
  window.addEventListener('keyup', (e) => setKey(e, false));

  function bindTouch(id, prop) {
    const btn = document.getElementById(id);
    if (!btn) return;
    const on = (e) => { e.preventDefault(); keys[prop] = true; };
    const off = (e) => { e.preventDefault(); keys[prop] = false; };
    btn.addEventListener('pointerdown', on);
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointerleave', off);
    btn.addEventListener('pointercancel', off);
  }
  bindTouch('touchLeft', 'left');
  bindTouch('touchRight', 'right');
  bindTouch('touchNitro', 'nitro');

  /* ---------- Game State ---------- */
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);

  const TRAFFIC_STYLES = [
    { name: 'muscle', w: 54, h: 102, body: ['#ef4444', '#991b1b'], stripe: '#fecaca', accent: '#f87171', speedMul: 0.45 },
    { name: 'coupe',  w: 50, h: 94,  body: ['#22c55e', '#166534'], stripe: '#bbf7d0', accent: '#4ade80', speedMul: 0.52 },
    { name: 'sedan',  w: 52, h: 98,  body: ['#a855f7', '#581c87'], stripe: '#e9d5ff', accent: '#c084fc', speedMul: 0.42 },
    { name: 'suv',    w: 58, h: 114, body: ['#f59e0b', '#92400e'], stripe: '#fde68a', accent: '#fbbf24', speedMul: 0.36 },
    { name: 'gt',     w: 52, h: 96,  body: ['#e2e8f0', '#64748b'], stripe: '#38bdf8', accent: '#ffffff', speedMul: 0.56 },
  ];

  let running = false;
  let crashed = false;
  let score = 0;
  let nearMisses = 0;
  let combo = 0;
  let comboTimer = 0;
  let topMph = 0;
  let baseSpeed = 420;
  let roadScroll = 0;
  let shake = 0;
  let flashAlpha = 0;
  let nitro = 100;
  let boosting = false;
  let spawnTimer = 0;

  let player = null;
  let traffic = [];
  let particles = [];
  let floaters = [];
  let speedLines = [];
  let roadside = [];
  let skyline = [];

  function initEnvironment() {
    roadside = [];
    for (let i = 0; i < 14; i++) {
      roadside.push({
        y: (i / 14) * (H + 220) - 110,
        kind: i % 2 === 0 ? 'lamp' : 'tree',
      });
    }
    skyline = [];
    for (let i = 0; i < 36; i++) {
      skyline.push({
        x: (i / 36) * W,
        w: 22 + Math.random() * 44,
        h: 45 + Math.random() * 115,
        hue: 215 + Math.random() * 35,
        lit: Math.random() > 0.35,
      });
    }
  }

  function resetPlayer() {
    player = {
      w: 54,
      h: 104,
      x: roadX + roadW * 0.5 - 27,
      y: H - 154,
      vx: 0,
      vy: 0,
      tilt: 0,
      trail: [],
    };
  }

  function startGame() {
    initAudio();
    startScreen.classList.add('hide');
    finalStats.hidden = true;
    running = true;
    crashed = false;
    score = 0;
    nearMisses = 0;
    combo = 0;
    comboTimer = 0;
    topMph = 0;
    baseSpeed = 430;
    nitro = 100;
    boosting = false;
    shake = 0;
    flashAlpha = 0;
    spawnTimer = 0.5;
    traffic = [];
    particles = [];
    floaters = [];
    speedLines = [];
    resetPlayer();
    comboBanner.hidden = true;
    if (engineGain && audioCtx && !muted) {
      engineGain.gain.setTargetAtTime(0.045, audioCtx.currentTime, 0.1);
    }
  }

  startBtn.addEventListener('click', startGame);

  /* ---------- Spawning ---------- */
  function spawnTraffic() {
    const lane = Math.floor(Math.random() * laneCount);
    const style = TRAFFIC_STYLES[Math.floor(Math.random() * TRAFFIC_STYLES.length)];
    const x = roadX + lane * laneW + (laneW - style.w) / 2 + rand(-6, 6);
    const y = -style.h - rand(30, 120);

    // Prevent impossible 4-lane wall or overlapping cars
    for (const t of traffic) {
      if (Math.abs(t.y - y) < 190 && Math.abs(t.x - x) < laneW * 0.9) return;
    }
    const blockedLanes = new Set();
    for (const t of traffic) {
      if (t.y < 180) blockedLanes.add(t.lane);
    }
    if (blockedLanes.size >= laneCount - 1) return;

    traffic.push({
      lane,
      x,
      y,
      w: style.w,
      h: style.h,
      style,
      nearAwarded: false,
      swayPhase: Math.random() * Math.PI * 2,
    });
  }

  function spawnExplosion(x, y) {
    for (let i = 0; i < 65; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = rand(90, 520);
      const colors = ['#ffffff', '#fde047', '#fb923c', '#ef4444', '#38bdf8'];
      particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: rand(2.5, 8),
        life: rand(0.35, 0.95),
        maxLife: 0.95,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }

  function spawnExhaust(x, y, isBoost) {
    particles.push({
      x: x + rand(-4, 4),
      y,
      vx: rand(-25, 25),
      vy: rand(160, isBoost ? 420 : 250),
      r: isBoost ? rand(4, 9) : rand(2, 4.5),
      life: isBoost ? 0.22 : 0.16,
      maxLife: 0.22,
      color: isBoost ? (Math.random() > 0.35 ? '#38bdf8' : '#fb923c') : 'rgba(180,210,255,0.45)',
    });
  }

  /* ---------- Detailed HD Car Renderer ---------- */
  function drawRoundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
  }

  function drawCar(c, isPlayer) {
    const cx = c.x + c.w / 2;
    const cy = c.y + c.h / 2;

    ctx.save();
    ctx.translate(cx, cy);
    if (isPlayer) ctx.rotate(c.tilt);

    const hw = c.w / 2;
    const hh = c.h / 2;

    // Volumetric Headlight Beams
    if (isPlayer) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const side of [-1, 1]) {
        const lx = side * (hw - 10);
        const ly = -hh + 4;
        const beamLen = boosting ? 320 : 245;
        const bg = ctx.createLinearGradient(lx, ly, lx, ly - beamLen);
        bg.addColorStop(0, boosting ? 'rgba(130, 235, 255, 0.42)' : 'rgba(220, 244, 255, 0.32)');
        bg.addColorStop(0.5, 'rgba(140, 210, 255, 0.10)');
        bg.addColorStop(1, 'rgba(140, 210, 255, 0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(lx - 5, ly);
        ctx.lineTo(lx - 44, ly - beamLen);
        ctx.lineTo(lx + 44, ly - beamLen);
        ctx.lineTo(lx + 5, ly);
        ctx.closePath();
        ctx.fill();
      }
      // Subtle cyan neon underglow
      const ug = ctx.createRadialGradient(0, 6, 8, 0, 6, hw * 1.65);
      ug.addColorStop(0, boosting ? 'rgba(251, 146, 60, 0.42)' : 'rgba(56, 189, 248, 0.34)');
      ug.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = ug;
      ctx.beginPath();
      ctx.ellipse(0, 6, hw * 1.55, hh * 1.25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      // Traffic red taillight road reflection
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const rg = ctx.createRadialGradient(0, hh + 12, 4, 0, hh + 12, hw * 1.4);
      rg.addColorStop(0, 'rgba(255, 50, 50, 0.28)');
      rg.addColorStop(1, 'rgba(255, 50, 50, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(-hw * 1.4, hh - 10, hw * 2.8, 56);
      ctx.restore();
    }

    // Soft grounded ambient shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
    drawRoundRect(-hw + 4, -hh + 8, c.w, c.h, 14);
    ctx.fill();

    // Tires
    ctx.fillStyle = '#090b10';
    const wheelH = 19, wheelW = 7;
    drawRoundRect(-hw - 3, -hh + 14, wheelW, wheelH, 3); ctx.fill();
    drawRoundRect(hw - 4,  -hh + 14, wheelW, wheelH, 3); ctx.fill();
    drawRoundRect(-hw - 3,  hh - 32, wheelW, wheelH, 3); ctx.fill();
    drawRoundRect(hw - 4,   hh - 32, wheelW, wheelH, 3); ctx.fill();

    // Main sculpted metallic chassis
    const bodyGrad = ctx.createLinearGradient(-hw, -hh, hw, hh);
    if (isPlayer) {
      bodyGrad.addColorStop(0, '#38bdf8');
      bodyGrad.addColorStop(0.45, '#0284c7');
      bodyGrad.addColorStop(1, '#0c4a6e');
    } else {
      bodyGrad.addColorStop(0, c.style.body[0]);
      bodyGrad.addColorStop(1, c.style.body[1]);
    }
    ctx.fillStyle = bodyGrad;
    drawRoundRect(-hw, -hh, c.w, c.h, 13);
    ctx.fill();

    // Rim specular outline
    ctx.strokeStyle = isPlayer ? 'rgba(186, 230, 253, 0.65)' : 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 1.4;
    drawRoundRect(-hw + 0.7, -hh + 0.7, c.w - 1.4, c.h - 1.4, 13);
    ctx.stroke();

    // Center racing stripes
    if (isPlayer) {
      ctx.fillStyle = 'rgba(240, 249, 255, 0.88)';
      ctx.fillRect(-5.5, -hh + 3, 4, c.h - 6);
      ctx.fillRect(1.5, -hh + 3, 4, c.h - 6);
    } else if (c.style.name !== 'suv') {
      ctx.fillStyle = c.style.stripe;
      ctx.globalAlpha = 0.25;
      ctx.fillRect(-3, -hh + 4, 6, c.h - 8);
      ctx.globalAlpha = 1;
    }

    // Hood contour lines
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-hw + 8, -hh + 10);
    ctx.lineTo(-hw + 11, -hh + 30);
    ctx.moveTo(hw - 8, -hh + 10);
    ctx.lineTo(hw - 11, -hh + 30);
    ctx.stroke();

    // Windshield + Cabin + Rear glass
    const glassGrad = ctx.createLinearGradient(-hw + 6, -hh + 26, hw - 6, hh - 20);
    glassGrad.addColorStop(0, '#0f172a');
    glassGrad.addColorStop(0.38, '#334155');
    glassGrad.addColorStop(0.55, '#0b1120');
    glassGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = glassGrad;
    drawRoundRect(-hw + 7, -hh + 26, c.w - 14, c.h - 46, 8);
    ctx.fill();

    // Roof panel
    ctx.fillStyle = isPlayer ? '#0369a1' : c.style.body[1];
    drawRoundRect(-hw + 10, -hh + 42, c.w - 20, c.h - 74, 5);
    ctx.fill();

    // Diagonal glass reflection shine
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(-hw + 10, -hh + 28);
    ctx.lineTo(-hw + 22, -hh + 28);
    ctx.lineTo(-hw + 14, -hh + 41);
    ctx.lineTo(-hw + 8, -hh + 41);
    ctx.closePath();
    ctx.fill();

    // Side mirrors
    ctx.fillStyle = isPlayer ? '#38bdf8' : c.style.body[0];
    drawRoundRect(-hw - 5, -hh + 30, 6, 8, 2); ctx.fill();
    drawRoundRect(hw - 1,  -hh + 30, 6, 8, 2); ctx.fill();

    // Rear GT spoiler on player
    if (isPlayer) {
      ctx.fillStyle = '#0f172a';
      drawRoundRect(-hw - 1, hh - 13, c.w + 2, 7, 3);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-hw + 1, hh - 12, c.w - 2, 2);
    }

    // Crisp LED Headlights
    ctx.fillStyle = '#f8fafc';
    drawRoundRect(-hw + 5, -hh + 2, 11, 5, 2); ctx.fill();
    drawRoundRect(hw - 16, -hh + 2, 11, 5, 2); ctx.fill();

    // Glowing Red LED Taillights
    ctx.fillStyle = '#ff2a3c';
    ctx.shadowColor = '#ff2a3c';
    ctx.shadowBlur = 10;
    drawRoundRect(-hw + 5, hh - 6, 13, 4.5, 2); ctx.fill();
    drawRoundRect(hw - 18, hh - 6, 13, 4.5, 2); ctx.fill();
    ctx.shadowBlur = 0;

    // Nitro Twin Afterburner Flames
    if (isPlayer && boosting) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const fx of [-10, 10]) {
        const fl = 24 + Math.random() * 20;
        const fg = ctx.createLinearGradient(fx, hh, fx, hh + fl);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.35, '#38bdf8');
        fg.addColorStop(0.75, '#f97316');
        fg.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(fx - 5, hh + 1);
        ctx.lineTo(fx, hh + fl);
        ctx.lineTo(fx + 5, hh + 1);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  /* ---------- Update Loop ---------- */
  function update(dt) {
    const activeSpeed = running ? (baseSpeed * (boosting ? 1.55 : 1)) : 220;
    roadScroll = (roadScroll + activeSpeed * dt) % 160;

    for (const item of roadside) {
      item.y += activeSpeed * dt;
      if (item.y > H + 110) item.y -= (H + 220);
    }

    if (shake > 0) shake = Math.max(0, shake - dt * 38);
    if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 2.2);

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      f.y -= 55 * dt;
      f.life -= dt;
      if (f.life <= 0) floaters.splice(i, 1);
    }

    if (!running) return;

    // Speed progression
    baseSpeed = Math.min(840, baseSpeed + dt * 11.5);

    // Nitro logic
    if (keys.nitro && nitro > 2) {
      boosting = true;
      nitro = Math.max(0, nitro - dt * 34);
    } else {
      boosting = false;
      nitro = Math.min(100, nitro + dt * 14);
    }
    nitroFill.style.width = `${nitro}%`;

    // Player movement with smooth inertia & bank tilt
    const steerAccel = 2200;
    const maxVx = boosting ? 540 : 440;
    let targetTilt = 0;
    if (keys.left) { player.vx = Math.max(-maxVx, player.vx - steerAccel * dt); targetTilt = -0.14; }
    else if (keys.right) { player.vx = Math.min(maxVx, player.vx + steerAccel * dt); targetTilt = 0.14; }
    else { player.vx *= Math.pow(0.001, dt); }

    const vertSpeed = 340;
    if (keys.up) player.y -= vertSpeed * dt;
    if (keys.down) player.y += vertSpeed * dt;

    player.x += player.vx * dt;
    player.x = clamp(player.x, roadX + 14, roadX + roadW - player.w - 14);
    player.y = clamp(player.y, H * 0.22, H - player.h - 22);
    player.tilt += (targetTilt - player.tilt) * Math.min(1, dt * 14);

    // Taillight motion ribbon trail
    player.trail.push({ x: player.x + 11, y: player.y + player.h - 4, a: 1 });
    player.trail.push({ x: player.x + player.w - 11, y: player.y + player.h - 4, a: 1 });
    for (const tr of player.trail) {
      tr.y += activeSpeed * dt * 0.65;
      tr.a -= dt * (boosting ? 3.5 : 5.5);
    }
    player.trail = player.trail.filter((tr) => tr.a > 0);

    // Exhaust particles
    if (Math.random() < (boosting ? 0.95 : 0.35)) {
      spawnExhaust(player.x + player.w * 0.32, player.y + player.h + 2, boosting);
      spawnExhaust(player.x + player.w * 0.68, player.y + player.h + 2, boosting);
    }

    // Speed lines during boost or high speed
    if ((boosting || baseSpeed > 600) && Math.random() < 0.65) {
      speedLines.push({
        x: Math.random() < 0.5 ? rand(10, roadX - 10) : rand(roadX + roadW + 10, W - 10),
        y: -80,
        len: rand(60, 170),
        speed: activeSpeed * rand(1.3, 1.9),
      });
    }
    for (let i = speedLines.length - 1; i >= 0; i--) {
      speedLines[i].y += speedLines[i].speed * dt;
      if (speedLines[i].y > H + 100) speedLines.splice(i, 1);
    }

    // Score & HUD
    const mph = Math.round((activeSpeed / 4.2));
    if (mph > topMph) topMph = mph;
    score += Math.round((activeSpeed * dt) * (boosting ? 0.14 : 0.085));
    scoreVal.textContent = score.toLocaleString();
    speedVal.textContent = mph;
    if (score > bestScore) {
      bestScore = score;
      highScoreVal.textContent = bestScore.toLocaleString();
    }

    // Engine sound pitch follows MPH
    if (engineOsc && audioCtx && !muted) {
      engineOsc.frequency.setTargetAtTime(48 + mph * 0.85, audioCtx.currentTime, 0.06);
    }

    // Combo decay
    if (comboTimer > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) {
        combo = 0;
        comboBanner.hidden = true;
      }
    }

    // Traffic spawning
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnTraffic();
      const rate = clamp(0.88 - (baseSpeed - 420) / 1100, 0.34, 0.88);
      spawnTimer = rate * rand(0.75, 1.25);
    }

    // Move traffic + collision + Near Miss detection
    const padX = 7, padY = 9;
    for (let i = traffic.length - 1; i >= 0; i--) {
      const t = traffic[i];
      const relSpeed = activeSpeed - baseSpeed * t.style.speedMul;
      t.y += Math.max(150, relSpeed) * dt;

      // Accurate hitbox collision
      const hit = !(
        player.x + padX > t.x + t.w - padX ||
        player.x + player.w - padX < t.x + padX ||
        player.y + padY > t.y + t.h - padY ||
        player.y + player.h - padY < t.y + padY
      );
      if (hit) {
        handleCrash();
        return;
      }

      // Near-miss reward when zipping past closely
      if (!t.nearAwarded && t.y > player.y + player.h * 0.4) {
        const horizGap = Math.min(
          Math.abs((player.x + player.w) - t.x),
          Math.abs((t.x + t.w) - player.x)
        );
        if (horizGap < 34) {
          t.nearAwarded = true;
          nearMisses++;
          combo = Math.min(8, combo + 1);
          comboTimer = 2.6;
          const bonus = 50 * combo;
          score += bonus;
          nitro = Math.min(100, nitro + 14);
          playSfx('near');
          comboBanner.textContent = `NEAR MISS +${bonus} · ×${combo}`;
          comboBanner.hidden = false;
          floaters.push({
            x: player.x + player.w / 2,
            y: player.y - 10,
            text: `+${bonus} CLOSE!`,
            life: 0.9,
          });
        }
      }

      if (t.y > H + 150) traffic.splice(i, 1);
    }
  }

  function handleCrash() {
    running = false;
    crashed = true;
    boosting = false;
    shake = 22;
    flashAlpha = 0.65;
    playSfx('crash');
    if (engineGain && audioCtx) {
      engineGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08);
    }
    spawnExplosion(player.x + player.w / 2, player.y + player.h / 2);
    localStorage.setItem(STORAGE_KEY, String(bestScore));

    setTimeout(() => {
      overlayTitle.textContent = 'WRECKED!';
      overlaySub.textContent = score >= bestScore && score > 0
        ? 'New personal record on the midnight expressway!'
        : 'Shave lanes closer for Near-Miss Nitro refills and higher multipliers.';
      finalScoreEl.textContent = score.toLocaleString();
      finalSpeedEl.textContent = `${topMph} MPH`;
      finalNearEl.textContent = String(nearMisses);
      finalStats.hidden = false;
      startBtn.textContent = 'RACE AGAIN';
      startScreen.classList.remove('hide');
    }, 520);
  }

  /* ---------- Render Pipeline ---------- */
  function render() {
    ctx.save();
    if (shake > 0) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }

    // 1. Deep Midnight / Twilight Highway Backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0a1024');
    bg.addColorStop(0.35, '#0f172a');
    bg.addColorStop(1, '#070b14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle distant city silhouette glow on the sides
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    for (const b of skyline) {
      if (b.x + b.w > roadX - 18 && b.x < roadX + roadW + 18) continue;
      ctx.fillRect(b.x, 0, b.w, b.h * 0.45);
      if (b.lit) {
        ctx.fillStyle = `hsla(${b.hue}, 85%, 65%, 0.12)`;
        ctx.fillRect(b.x + 4, 8, b.w - 8, 4);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      }
    }

    // Roadside shoulders (dark grass/gravel)
    const shoulderL = ctx.createLinearGradient(0, 0, roadX, 0);
    shoulderL.addColorStop(0, '#060c14');
    shoulderL.addColorStop(1, '#0d1a24');
    ctx.fillStyle = shoulderL;
    ctx.fillRect(0, 0, roadX, H);

    const shoulderR = ctx.createLinearGradient(roadX + roadW, 0, W, 0);
    shoulderR.addColorStop(0, '#0d1a24');
    shoulderR.addColorStop(1, '#060c14');
    ctx.fillStyle = shoulderR;
    ctx.fillRect(roadX + roadW, 0, W - (roadX + roadW), H);

    // 2. Textured HD Asphalt Highway
    ctx.save();
    ctx.translate(0, roadScroll);
    ctx.fillStyle = asphaltPattern || '#181c26';
    ctx.fillRect(roadX, -160, roadW, H + 320);
    ctx.restore();

    // Subtle wet center highway sheen
    const sheen = ctx.createLinearGradient(roadX, 0, roadX + roadW, 0);
    sheen.addColorStop(0, 'rgba(0,0,0,0.45)');
    sheen.addColorStop(0.15, 'rgba(56,189,248,0.04)');
    sheen.addColorStop(0.5, 'rgba(148,197,255,0.07)');
    sheen.addColorStop(0.85, 'rgba(56,189,248,0.04)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = sheen;
    ctx.fillRect(roadX, 0, roadW, H);

    // Racing Curbs (Red/White Alternating) + Metallic Guardrails
    const curbH = 32;
    for (let y = (roadScroll % (curbH * 2)) - curbH * 2; y < H + curbH; y += curbH) {
      const red = Math.floor((y - roadScroll) / curbH) % 2 === 0;
      ctx.fillStyle = red ? '#dc2626' : '#e2e8f0';
      ctx.fillRect(roadX - 8, y, 8, curbH);
      ctx.fillRect(roadX + roadW, y, 8, curbH);
    }
    ctx.fillStyle = '#475569';
    ctx.fillRect(roadX - 13, 0, 5, H);
    ctx.fillRect(roadX + roadW + 8, 0, 5, H);

    // Glowing Lane Dividers
    for (let l = 1; l < laneCount; l++) {
      const lx = roadX + l * laneW;
      const isCenter = l === laneCount / 2;
      ctx.fillStyle = isCenter ? 'rgba(251, 191, 36, 0.85)' : 'rgba(226, 232, 240, 0.58)';
      for (let y = (roadScroll % 80) - 80; y < H + 80; y += 80) {
        if (isCenter) {
          ctx.fillRect(lx - 4, y, 3, 44);
          ctx.fillRect(lx + 1, y, 3, 44);
        } else {
          ctx.fillRect(lx - 2, y, 4, 42);
        }
      }
    }

    // 3. Passing Streetlamps & Roadside Foliage
    for (const item of roadside) {
      if (item.kind === 'lamp') {
        for (const side of [-1, 1]) {
          const px = side === -1 ? roadX - 24 : roadX + roadW + 24;
          const lx = side === -1 ? roadX + 34 : roadX + roadW - 34;

          // Warm amber lamp pool on asphalt
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const lg = ctx.createRadialGradient(lx, item.y, 4, lx, item.y, 130);
          lg.addColorStop(0, 'rgba(255, 196, 107, 0.22)');
          lg.addColorStop(0.5, 'rgba(255, 165, 70, 0.07)');
          lg.addColorStop(1, 'rgba(255, 165, 70, 0)');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(lx, item.y, 130, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Pole & arm
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(px, item.y);
          ctx.lineTo(lx, item.y);
          ctx.stroke();
          ctx.fillStyle = '#fef3c7';
          ctx.beginPath();
          ctx.arc(lx, item.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Dark silhouetted pine/palm canopy outside guardrails
        for (const side of [-1, 1]) {
          const tx = side === -1 ? roadX - 62 : roadX + roadW + 62;
          if (tx < -40 || tx > W + 40) continue;
          ctx.fillStyle = 'rgba(0,0,0,0.4)';
          ctx.beginPath(); ctx.arc(tx + 6, item.y + 8, 28, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0f2922';
          ctx.beginPath(); ctx.arc(tx, item.y, 26, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#173d32';
          ctx.beginPath(); ctx.arc(tx - 5, item.y - 5, 16, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // 4. Player Red LED Motion Trail
    if (player && player.trail.length) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const tr of player.trail) {
        ctx.fillStyle = boosting
          ? `rgba(56, 189, 248, ${tr.a * 0.55})`
          : `rgba(255, 42, 60, ${tr.a * 0.45})`;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, boosting ? 5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Traffic Cars & Player Car
    for (const t of traffic) drawCar(t, false);
    if (player && !crashed) drawCar(player, true);

    // 6. Sparks / Exhaust / Explosions
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of particles) {
      ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    // 7. High-Speed Side Motion Lines
    if (speedLines.length) {
      ctx.strokeStyle = boosting ? 'rgba(103, 232, 249, 0.42)' : 'rgba(226, 232, 240, 0.2)';
      ctx.lineWidth = boosting ? 2.2 : 1.3;
      ctx.beginPath();
      for (const s of speedLines) {
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x, s.y + s.len);
      }
      ctx.stroke();
    }

    // 8. Floating Near-Miss Callouts
    ctx.font = '700 16px "Orbitron", monospace';
    ctx.textAlign = 'center';
    for (const f of floaters) {
      ctx.globalAlpha = clamp(f.life / 0.9, 0, 1);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#07111f';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = '#fde047';
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;

    // 9. Cinematic Vignette + Crash Impact Flash
    const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.36, W / 2, H / 2, Math.max(W, H) * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(2,6,18,0.62)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);

    if (flashAlpha > 0) {
      ctx.fillStyle = `rgba(255, 130, 60, ${flashAlpha})`;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.restore();
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  resize();
  initEnvironment();
  resetPlayer();
  if (new URLSearchParams(location.search).get('preview') === '1') {
    startScreen.classList.add('hide');
    running = false;
    boosting = true;
    score = 2480;
    scoreVal.textContent = '2,480';
    speedVal.textContent = '178';
    nitroFill.style.width = '82%';
    traffic.push(
      { lane: 0, x: roadX + laneW * 0.5 - 27, y: H * 0.24, w: 54, h: 102, style: TRAFFIC_STYLES[0], nearAwarded: false, swayPhase: 0 },
      { lane: 2, x: roadX + laneW * 2.5 - 25, y: H * 0.44, w: 50, h: 94,  style: TRAFFIC_STYLES[1], nearAwarded: false, swayPhase: 1 },
      { lane: 3, x: roadX + laneW * 3.5 - 29, y: H * 0.16, w: 58, h: 114, style: TRAFFIC_STYLES[3], nearAwarded: false, swayPhase: 2 }
    );
    player.x = roadX + laneW * 1.5 - player.w / 2;
    player.y = H * 0.67;
    player.tilt = -0.08;
    for (let k = 0; k < 12; k++) {
      player.trail.push({ x: player.x + 11, y: player.y + player.h + k * 9, a: 1 - k / 12 });
      player.trail.push({ x: player.x + player.w - 11, y: player.y + player.h + k * 9, a: 1 - k / 12 });
    }
    comboBanner.textContent = 'NEAR MISS +150 · ×3';
    comboBanner.hidden = false;
  }
  requestAnimationFrame(loop);
})();
