/**
 * The Goat vs The Legends — 4K Folklore Action Engine
 * Moonlit cobblestone courtyard, flickering wrought-iron village lanterns, gnarled trees,
 * drifting silver fog, golden fireflies, impact sparks, floating damage popups & Web Audio SFX.
 */
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const hud = document.getElementById('hud');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const muteBtn = document.getElementById('mute-btn');
const healthFill = document.getElementById('health-fill');
const ramFill = document.getElementById('ram-fill');
const scoreDisplay = document.getElementById('score');
const killsDisplay = document.getElementById('kills-display');
const finalScore = document.getElementById('final-score');
const finalKills = document.getElementById('final-kills');
const finalBest = document.getElementById('final-best');

const WORLD_WIDTH = 9000;
const WORLD_HEIGHT = 9000;
const BEST_KEY = 'goat_legends_4k_best';

let bestScore = Number(localStorage.getItem(BEST_KEY) || 0);
let isRunning = false;
let score = 0;
let kills = 0;
let keys = {};
let player;
let enemies = [];
let particles = [];
let floaters = [];
let spawnTimer = 0;
let spawnRate = 105;
let worldTime = 0;

/* ---------- Procedural Web Audio Folklore SFX ---------- */
let audioCtx = null;
let muted = false;

function initAudio() {
    if (audioCtx) { if (audioCtx.state === 'suspended') audioCtx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
}

function playSound(type) {
    if (muted || !audioCtx) return;
    const now = audioCtx.currentTime;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    if (type === 'ram') {
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(160, now);
        o.frequency.exponentialRampToValueAtTime(55, now + 0.18);
        g.gain.setValueAtTime(0.16, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now); o.stop(now + 0.21);
    } else if (type === 'banish') {
        o.type = 'triangle';
        o.frequency.setValueAtTime(420, now);
        o.frequency.exponentialRampToValueAtTime(880, now + 0.22);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now); o.stop(now + 0.25);
    } else if (type === 'hurt') {
        o.type = 'square';
        o.frequency.setValueAtTime(120, now);
        o.frequency.exponentialRampToValueAtTime(45, now + 0.16);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now); o.stop(now + 0.19);
    }
}

if (muteBtn) {
    muteBtn.addEventListener('click', () => {
        muted = !muted;
        muteBtn.textContent = muted ? '🔇' : '🔊';
    });
}

/* ---------- Procedural 4K Moonlit Cobblestone Tile & Props ---------- */
const floorTile = document.createElement('canvas');
floorTile.width = 512;
floorTile.height = 512;
const fctx = floorTile.getContext('2d');
fctx.fillStyle = '#151624';
fctx.fillRect(0, 0, 512, 512);
for (let y = 0; y < 512; y += 64) {
    const offset = (y / 64) % 2 === 0 ? 0 : 32;
    for (let x = -32; x < 544; x += 64) {
        const shade = 22 + ((x * 13 + y * 7) & 15);
        fctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 14})`;
        fctx.beginPath();
        fctx.roundRect(x + offset + 3, y + 3, 58, 58, 10);
        fctx.fill();
        fctx.strokeStyle = 'rgba(0,0,0,0.45)';
        fctx.lineWidth = 2;
        fctx.stroke();
    }
}
// Moss patches on stone
for (let i = 0; i < 42; i++) {
    fctx.fillStyle = 'rgba(34, 84, 52, 0.24)';
    fctx.beginPath();
    fctx.arc(Math.random() * 512, Math.random() * 512, 8 + Math.random() * 24, 0, Math.PI * 2);
    fctx.fill();
}
const floorPattern = ctx.createPattern(floorTile, 'repeat');

// Deterministic world props: village lanterns, ancient trees & fireflies
function seeded(s) {
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const rng = seeded(2026);
const lanterns = [];
const trees = [];
const fireflies = [];
for (let i = 0; i < 36; i++) {
    lanterns.push({ x: 600 + rng() * (WORLD_WIDTH - 1200), y: 600 + rng() * (WORLD_HEIGHT - 1200), phase: rng() * 6.28 });
}
// Guarantee warm lanterns around the starting courtyard
lanterns.push(
    { x: WORLD_WIDTH / 2 - 750, y: WORLD_HEIGHT / 2 - 420, phase: 0.4 },
    { x: WORLD_WIDTH / 2 + 750, y: WORLD_HEIGHT / 2 - 420, phase: 2.1 },
    { x: WORLD_WIDTH / 2 - 750, y: WORLD_HEIGHT / 2 + 420, phase: 3.7 },
    { x: WORLD_WIDTH / 2 + 750, y: WORLD_HEIGHT / 2 + 420, phase: 5.2 }
);
for (let i = 0; i < 85; i++) {
    const tx = 300 + rng() * (WORLD_WIDTH - 600);
    const ty = 300 + rng() * (WORLD_HEIGHT - 600);
    if (Math.hypot(tx - WORLD_WIDTH / 2, ty - WORLD_HEIGHT / 2) < 950) continue;
    trees.push({ x: tx, y: ty, r: 120 + rng() * 90 });
}
for (let i = 0; i < 90; i++) {
    fireflies.push({ x: rng() * WORLD_WIDTH, y: rng() * WORLD_HEIGHT, ph: rng() * 6.28, r: 8 + rng() * 10 });
}

/* ---------- Camera (Smooth Lerp + Screen Shake) ---------- */
class Camera {
    constructor() {
        this.x = WORLD_WIDTH / 2 - canvas.width / 2;
        this.y = WORLD_HEIGHT / 2 - canvas.height / 2;
        this.shakeTime = 0;
        this.shakeIntensity = 0;
    }

    follow(target) {
        let targetX = target.x + target.width / 2 - canvas.width / 2;
        let targetY = target.y + target.height / 2 - canvas.height / 2;
        targetX = Math.max(0, Math.min(targetX, WORLD_WIDTH - canvas.width));
        targetY = Math.max(0, Math.min(targetY, WORLD_HEIGHT - canvas.height));
        this.x += (targetX - this.x) * 0.1;
        this.y += (targetY - this.y) * 0.1;
        if (this.shakeTime > 0) this.shakeTime--;
    }

    apply(ctx) {
        let sx = 0, sy = 0;
        if (this.shakeTime > 0) {
            sx = (Math.random() - 0.5) * this.shakeIntensity;
            sy = (Math.random() - 0.5) * this.shakeIntensity;
        }
        ctx.translate(-this.x + sx, -this.y + sy);
    }

    shake(frames, intensity) {
        this.shakeTime = frames;
        this.shakeIntensity = intensity;
    }
}

const camera = new Camera();

function spawnParticles(x, y, color, count = 20, speed = 28) {
    for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 8 + Math.random() * speed;
        particles.push({
            x, y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            r: 8 + Math.random() * 18,
            life: 24 + Math.random() * 20,
            maxLife: 44,
            color,
        });
    }
}

function addFloater(x, y, text, color = '#ffd66b') {
    floaters.push({ x, y, text, color, life: 42, maxLife: 42 });
}

/* ---------- Controls ---------- */
window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
    keys[e.key] = true;
    if ((e.key === ' ' || e.code === 'Space') && isRunning && player) {
        if (player.attack()) {
            camera.shake(12, 46);
            playSound('ram');
            spawnParticles(player.x + player.width / 2, player.y + player.height / 2, '#fbbf24', 18, 34);
        }
    }
});

window.addEventListener('keyup', (e) => { keys[e.key] = false; });

function initGame() {
    initAudio();
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    hud.classList.remove('hidden');

    player = new Kabra(WORLD_WIDTH / 2 - 130, WORLD_HEIGHT / 2 - 130);
    camera.x = player.x + player.width / 2 - canvas.width / 2;
    camera.y = player.y + player.height / 2 - canvas.height / 2;

    enemies = [];
    particles = [];
    floaters = [];
    score = 0;
    kills = 0;
    spawnTimer = 25;
    spawnRate = 105;
    isRunning = true;

    // Immediate opening wave so action begins right away
    spawnEnemy();
    spawnEnemy();
    updateHUD();
}

function spawnEnemy() {
    const type = Math.random();
    const dist = 1650 + Math.random() * 550;
    const angle = Math.random() * Math.PI * 2;
    const x = Math.max(200, Math.min(player.x + Math.cos(angle) * dist, WORLD_WIDTH - 400));
    const y = Math.max(200, Math.min(player.y + Math.sin(angle) * dist, WORLD_HEIGHT - 400));

    if (type < 0.48) enemies.push(new Cadejo(x, y));
    else if (type < 0.78) enemies.push(new Llorona(x, y));
    else enemies.push(new Duende(x, y));
}

function updateHUD() {
    if (!player) return;
    healthFill.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
    const ramReady = 1 - (player.attackCooldown / player.maxCooldown);
    ramFill.style.width = `${Math.max(0, Math.min(100, ramReady * 100))}%`;
    scoreDisplay.textContent = score.toLocaleString();
    killsDisplay.textContent = String(kills);
}

function gameOver() {
    isRunning = false;
    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem(BEST_KEY, String(bestScore));
    }
    hud.classList.add('hidden');
    gameOverScreen.classList.remove('hidden');
    finalScore.textContent = score.toLocaleString();
    finalKills.textContent = String(kills);
    finalBest.textContent = bestScore.toLocaleString();
}

/* ---------- 4K World Rendering ---------- */
function drawWorld() {
    // 1. Cobblestone floor across visible viewport
    ctx.fillStyle = floorPattern;
    ctx.fillRect(camera.x - 100, camera.y - 100, canvas.width + 200, canvas.height + 200);

    // 2. Central Ancient Folklore Courtyard Seal
    const midX = WORLD_WIDTH / 2, midY = WORLD_HEIGHT / 2;
    if (Math.abs(midX - (camera.x + canvas.width / 2)) < 2600 && Math.abs(midY - (camera.y + canvas.height / 2)) < 1800) {
        ctx.save();
        ctx.strokeStyle = 'rgba(229, 183, 74, 0.22)';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(midX, midY, 540, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(midX, midY, 470, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(midX + Math.cos(a) * 470, midY + Math.sin(a) * 470);
            ctx.lineTo(midX + Math.cos(a) * 540, midY + Math.sin(a) * 540);
            ctx.stroke();
        }
        ctx.restore();
    }

    // 3. Gnarled Haunted Forest Trees (visible culling)
    for (const tr of trees) {
        if (tr.x + tr.r * 2 < camera.x || tr.x - tr.r * 2 > camera.x + canvas.width ||
            tr.y + tr.r * 2 < camera.y || tr.y - tr.r * 2 > camera.y + canvas.height) continue;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
        ctx.beginPath(); ctx.ellipse(tr.x + 24, tr.y + 30, tr.r * 1.1, tr.r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
        const tg = ctx.createRadialGradient(tr.x - tr.r * 0.25, tr.y - tr.r * 0.25, tr.r * 0.15, tr.x, tr.y, tr.r);
        tg.addColorStop(0, '#1f362c');
        tg.addColorStop(0.65, '#12201b');
        tg.addColorStop(1, '#090e10');
        ctx.fillStyle = tg;
        ctx.beginPath(); ctx.arc(tr.x, tr.y, tr.r, 0, Math.PI * 2); ctx.fill();
    }

    // 4. Flickering Wrought-Iron Village Lanterns (warm light pools)
    for (const l of lanterns) {
        if (l.x + 520 < camera.x || l.x - 520 > camera.x + canvas.width ||
            l.y + 520 < camera.y || l.y - 520 > camera.y + canvas.height) continue;
        const flick = 0.92 + Math.sin(worldTime * 8 + l.phase) * 0.08;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const lg = ctx.createRadialGradient(l.x, l.y, 12, l.x, l.y, 440 * flick);
        lg.addColorStop(0, 'rgba(255, 196, 86, 0.42)');
        lg.addColorStop(0.45, 'rgba(234, 126, 36, 0.14)');
        lg.addColorStop(1, 'rgba(234, 126, 36, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(l.x, l.y, 440 * flick, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Iron post & lantern core
        ctx.fillStyle = '#1e1b24';
        ctx.beginPath(); ctx.arc(l.x, l.y, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(l.x, l.y, 13 * flick, 0, Math.PI * 2); ctx.fill();
    }
}

function drawAtmosphere() {
    // Golden floating fireflies
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const f of fireflies) {
        const fx = f.x + Math.sin(worldTime * 0.8 + f.ph) * 80;
        const fy = f.y + Math.cos(worldTime * 1.1 + f.ph) * 60;
        if (fx < camera.x - 40 || fx > camera.x + canvas.width + 40 || fy < camera.y - 40 || fy > camera.y + canvas.height + 40) continue;
        const glow = 0.4 + 0.6 * Math.abs(Math.sin(worldTime * 2.5 + f.ph));
        ctx.fillStyle = `rgba(253, 224, 71, ${glow * 0.75})`;
        ctx.beginPath(); ctx.arc(fx, fy, f.r * 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath(); ctx.arc(fx, fy, f.r * 0.55, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}

/* ---------- Main 60FPS Game Loop ---------- */
function gameLoop() {
    worldTime += 0.016;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (player) camera.follow(player);

    ctx.save();
    camera.apply(ctx);
    drawWorld();

    if (isRunning && player) {
        spawnTimer++;
        if (spawnTimer >= spawnRate) {
            spawnEnemy();
            spawnTimer = 0;
            if (spawnRate > 34) spawnRate -= 1.5;
        }

        player.update(keys, WORLD_WIDTH, WORLD_HEIGHT);

        // Kick up subtle hoof dust while running
        if (player.runCycle > 0 && Math.random() < 0.35) {
            particles.push({
                x: player.x + player.width / 2 + (Math.random() - 0.5) * 60,
                y: player.y + player.height - 20,
                vx: (Math.random() - 0.5) * 6,
                vy: -2 - Math.random() * 4,
                r: 14 + Math.random() * 14,
                life: 18,
                maxLife: 18,
                color: 'rgba(180, 190, 210, 0.35)',
            });
        }

        let attackBox = null;
        if (player.isAttacking) {
            const reach = 270;
            let ax = player.x - 40, ay = player.y - 40, aw = player.width + 80, ah = player.height + 80;
            if (player.facing === 'right') { ax = player.x + player.width * 0.4; aw = reach + 120; }
            else if (player.facing === 'left') { ax = player.x - reach; aw = reach + 120; }
            else if (player.facing === 'up') { ay = player.y - reach; ah = reach + 120; }
            else if (player.facing === 'down') { ay = player.y + player.height * 0.4; ah = reach + 120; }
            attackBox = { x: ax, y: ay, width: aw, height: ah };
        }

        for (let i = enemies.length - 1; i >= 0; i--) {
            const enemy = enemies[i];
            enemy.update(player, WORLD_WIDTH, WORLD_HEIGHT);

            if (attackBox && enemy.checkCollision(attackBox)) {
                enemy.takeDamage(14);
                const dx = enemy.x - player.x, dy = enemy.y - player.y;
                const d = Math.hypot(dx, dy) || 1;
                enemy.x += (dx / d) * 115;
                enemy.y += (dy / d) * 115;
                spawnParticles(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '#fde047', 10, 26);

                if (enemy.hp <= 0) {
                    score += enemy.points;
                    kills++;
                    playSound('banish');
                    const fxCol = enemy.kind === 'cadejo' ? '#ef4444' : enemy.kind === 'llorona' ? '#38bdf8' : '#4ade80';
                    spawnParticles(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, fxCol, 34, 42);
                    addFloater(enemy.x + enemy.width / 2, enemy.y, `+${enemy.points} BANISHED!`, '#ffd66b');
                    enemies.splice(i, 1);
                    updateHUD();
                    continue;
                }
            }

            if (enemy.checkCollision(player) && !player.isAttacking && Math.random() < 0.08) {
                player.takeDamage(6);
                camera.shake(8, 28);
                playSound('hurt');
                spawnParticles(player.x + player.width / 2, player.y + player.height / 2, '#ef4444', 12, 22);
                addFloater(player.x + player.width / 2, player.y - 20, '-6 HP', '#ff6b6b');
                updateHUD();
                if (player.hp <= 0) {
                    player.hp = 0;
                    gameOver();
                }
            }
        }

        // Depth-sort all characters by Y for clean 2.5D overlap
        const actors = [...enemies, player].sort((a, b) => (a.y + a.height) - (b.y + b.height));
        for (const a of actors) a.draw(ctx);

        if (Math.random() < 0.04) score++;
        updateHUD();
    } else if (player) {
        // Animated atmospheric background showcase behind title screen
        player.animTime += 0.08;
        player.scarfWave += 0.16;
        player.draw(ctx);
        for (const e of enemies) e.draw(ctx);
    }

    // Particles
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.life--;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = p.life / p.maxLife;
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    // Floating score/damage popups
    ctx.font = '900 54px "Cinzel", serif';
    ctx.textAlign = 'center';
    for (let i = floaters.length - 1; i >= 0; i--) {
        const f = floaters[i];
        f.y -= 4.5;
        f.life--;
        if (f.life <= 0) { floaters.splice(i, 1); continue; }
        ctx.globalAlpha = f.life / f.maxLife;
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#09070d';
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;

    drawAtmosphere();
    ctx.restore();

    requestAnimationFrame(gameLoop);
}

// Initialize atmospheric showcase scene behind Start Menu
player = new Kabra(WORLD_WIDTH / 2 - 130, WORLD_HEIGHT / 2 - 130);
enemies = [
    new Cadejo(WORLD_WIDTH / 2 - 780, WORLD_HEIGHT / 2 - 200),
    new Llorona(WORLD_WIDTH / 2 + 520, WORLD_HEIGHT / 2 - 340),
    new Duende(WORLD_WIDTH / 2 + 460, WORLD_HEIGHT / 2 + 260),
];

startBtn.addEventListener('click', initGame);
restartBtn.addEventListener('click', initGame);
if (new URLSearchParams(location.search).get('preview') === '1') {
    startScreen.classList.add('hidden');
    hud.classList.remove('hidden');
    isRunning = false;
    score = 480;
    kills = 24;
    player.isAttacking = true;
    player.attackTimer = 10;
    updateHUD();
}
requestAnimationFrame(gameLoop);
