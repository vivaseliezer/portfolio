/**
 * The Goat vs The Legends — 4K Procedural Folklore Character Renderer
 * Rich multi-layered illustrated Canvas sprites with breathing/galloping squash-and-stretch,
 * glowing spectral auras, crimson scarf physics, golden horn ram shockwaves & enemy health bars.
 */

class Entity {
    constructor(x, y, width, height, speed, hp) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.hp = hp;
        this.maxHp = hp;
        this.flipSprite = false;
        this.hitFlash = 0;
        this.animTime = Math.random() * 10;
    }

    takeDamage(amount) {
        this.hp -= amount;
        this.hitFlash = 8;
        return this.hp <= 0;
    }

    checkCollision(other) {
        const pad = 28;
        return (
            this.x + pad < other.x + other.width - pad &&
            this.x + this.width - pad > other.x + pad &&
            this.y + pad < other.y + other.height - pad &&
            this.y + this.height - pad > other.y + pad
        );
    }

    drawHealthBar(ctx) {
        if (this.hp >= this.maxHp || this.hp <= 0) return;
        const bw = this.width * 0.78;
        const bh = 18;
        const bx = this.x + (this.width - bw) / 2;
        const by = this.y - 34;
        ctx.fillStyle = 'rgba(0,0,0,0.75)';
        ctx.fillRect(bx - 3, by - 3, bw + 6, bh + 6);
        const pct = Math.max(0, this.hp / this.maxHp);
        const g = ctx.createLinearGradient(bx, by, bx + bw, by);
        g.addColorStop(0, '#dc2626');
        g.addColorStop(1, '#fbbf24');
        ctx.fillStyle = g;
        ctx.fillRect(bx, by, bw * pct, bh);
    }
}

class Kabra extends Entity {
    constructor(x, y) {
        super(x, y, 260, 260, 28, 100);
        this.vx = 0;
        this.vy = 0;
        this.isAttacking = false;
        this.attackTimer = 0;
        this.attackDuration = 16;
        this.attackCooldown = 0;
        this.maxCooldown = 28;
        this.facing = 'right';
        this.runCycle = 0;
        this.scarfWave = 0;
    }

    update(keys, worldWidth, worldHeight) {
        this.animTime += 0.12;
        this.scarfWave += 0.25;
        if (this.hitFlash > 0) this.hitFlash--;
        if (this.attackCooldown > 0) this.attackCooldown--;

        if (this.isAttacking) {
            this.attackTimer--;
            const dashSp = 54;
            if (this.facing === 'right') this.x += dashSp;
            else if (this.facing === 'left') this.x -= dashSp;
            else if (this.facing === 'up') this.y -= dashSp;
            else if (this.facing === 'down') this.y += dashSp;

            if (this.attackTimer <= 0) this.isAttacking = false;
        } else {
            this.vx = 0;
            this.vy = 0;
            if (keys['w'] || keys['W'] || keys['ArrowUp'])    { this.vy = -this.speed; this.facing = 'up'; }
            if (keys['s'] || keys['S'] || keys['ArrowDown'])  { this.vy = this.speed;  this.facing = 'down'; }
            if (keys['a'] || keys['A'] || keys['ArrowLeft'])  { this.vx = -this.speed; this.facing = 'left'; this.flipSprite = true; }
            if (keys['d'] || keys['D'] || keys['ArrowRight']) { this.vx = this.speed;  this.facing = 'right'; this.flipSprite = false; }

            if (this.vx !== 0 && this.vy !== 0) {
                this.vx *= 0.7071;
                this.vy *= 0.7071;
            }
            this.x += this.vx;
            this.y += this.vy;

            if (this.vx !== 0 || this.vy !== 0) this.runCycle += 0.28;
            else this.runCycle = 0;
        }

        this.x = Math.max(120, Math.min(this.x, worldWidth - this.width - 120));
        this.y = Math.max(120, Math.min(this.y, worldHeight - this.height - 120));
    }

    attack() {
        if (!this.isAttacking && this.attackCooldown <= 0) {
            this.isAttacking = true;
            this.attackTimer = this.attackDuration;
            this.attackCooldown = this.maxCooldown;
            return true;
        }
        return false;
    }

    draw(ctx) {
        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;
        const bounce = this.runCycle > 0 ? Math.abs(Math.sin(this.runCycle)) * 26 : Math.sin(this.animTime) * 4;
        const tilt = this.isAttacking ? 0.24 : (this.runCycle > 0 ? Math.sin(this.runCycle) * 0.08 : 0);

        ctx.save();
        ctx.translate(cx, cy);

        // Warm heroic golden aura around Kabra
        const aura = ctx.createRadialGradient(0, 10, 20, 0, 10, 240);
        aura.addColorStop(0, this.isAttacking ? 'rgba(255, 208, 70, 0.45)' : 'rgba(255, 224, 140, 0.16)');
        aura.addColorStop(1, 'rgba(255, 208, 70, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath(); ctx.arc(0, 10, 240, 0, Math.PI * 2); ctx.fill();

        // Ground shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
        ctx.beginPath();
        ctx.ellipse(0, 112, 106 - bounce * 0.5, 34, 0, 0, Math.PI * 2);
        ctx.fill();

        if (this.flipSprite) ctx.scale(-1, 1);
        ctx.translate(this.isAttacking ? 34 : 0, -bounce);
        ctx.rotate(tilt);

        // Animated legs & dark hooves
        const stride = this.runCycle > 0 ? Math.sin(this.runCycle) * 32 : 0;
        const legs = [
            { x: -58 + stride * 0.8, y: 48 },
            { x: -26 - stride * 0.8, y: 54 },
            { x: 26 - stride * 0.8,  y: 54 },
            { x: 56 + stride * 0.8,  y: 48 },
        ];
        for (const l of legs) {
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath(); ctx.roundRect(l.x - 13, l.y, 26, 56, 10); ctx.fill();
            ctx.fillStyle = '#1e1b2e';
            ctx.beginPath(); ctx.roundRect(l.x - 15, l.y + 42, 30, 18, 6); ctx.fill();
        }

        // Flowing heroic crimson scarf trailing behind neck
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(22, -28);
        ctx.quadraticCurveTo(-55, -52 + Math.sin(this.scarfWave) * 26, -138, -22 + Math.cos(this.scarfWave) * 28);
        ctx.lineTo(-125, 16 + Math.cos(this.scarfWave) * 24);
        ctx.quadraticCurveTo(-48, -6 + Math.sin(this.scarfWave) * 18, 22, 6);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 4;
        ctx.stroke();

        // Muscular woolly silver-ivory body
        const bodyG = ctx.createRadialGradient(10, -15, 18, 0, 8, 118);
        bodyG.addColorStop(0, this.hitFlash > 0 ? '#ffffff' : '#f8fafc');
        bodyG.addColorStop(0.65, '#dbe3ef');
        bodyG.addColorStop(1, '#94a3b8');
        ctx.fillStyle = bodyG;
        ctx.beginPath();
        ctx.ellipse(-6, 14, 96, 66, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 6;
        ctx.stroke();

        // Fluffy tail
        ctx.fillStyle = '#f1f5f9';
        ctx.beginPath();
        ctx.ellipse(-102, -6, 22, 16, -0.4, 0, Math.PI * 2);
        ctx.fill();

        // Scarf collar wrap
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.ellipse(46, -14, 34, 46, 0.25, 0, Math.PI * 2);
        ctx.fill();

        // Head & heroic snout
        const headG = ctx.createLinearGradient(40, -100, 128, 10);
        headG.addColorStop(0, '#ffffff');
        headG.addColorStop(1, '#cbd5e1');
        ctx.fillStyle = headG;
        ctx.beginPath();
        ctx.ellipse(76, -42, 54, 46, 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 5;
        ctx.stroke();

        // Goatee beard
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(86, -6);
        ctx.lineTo(116, 4);
        ctx.lineTo(94, 44);
        ctx.lineTo(74, 10);
        ctx.closePath();
        ctx.fill();

        // Curved Ribbed Golden Horns (signature anime weapon!)
        for (const offset of [-18, 10]) {
            const hg = ctx.createLinearGradient(50, -145, 130, -45);
            hg.addColorStop(0, '#fef08a');
            hg.addColorStop(0.5, '#f59e0b');
            hg.addColorStop(1, '#92400e');
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.moveTo(52 + offset * 0.5, -76);
            ctx.quadraticCurveTo(22 + offset, -158, 92 + offset, -152);
            ctx.quadraticCurveTo(132 + offset, -144, 122 + offset, -108);
            ctx.quadraticCurveTo(96 + offset, -124, 78 + offset * 0.4, -76);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#451a03';
            ctx.lineWidth = 5;
            ctx.stroke();
        }

        // Fierce Glowing Amber Eye
        ctx.fillStyle = '#1e1b2e';
        ctx.beginPath(); ctx.ellipse(98, -50, 14, 11, -0.15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = this.isAttacking ? '#fef08a' : '#f59e0b';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.arc(101, -50, 7, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // Blazing Golden Crescent Shockwave during Ram Attack
        if (this.isAttacking) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const sg = ctx.createRadialGradient(132, -20, 10, 132, -20, 195);
            sg.addColorStop(0, 'rgba(255, 250, 210, 0.95)');
            sg.addColorStop(0.45, 'rgba(251, 191, 36, 0.72)');
            sg.addColorStop(1, 'rgba(234, 88, 12, 0)');
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.arc(128, -20, 185, -Math.PI * 0.52, Math.PI * 0.52);
            ctx.lineTo(80, -20);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 14;
            ctx.beginPath();
            ctx.arc(120, -20, 165, -Math.PI * 0.44, Math.PI * 0.44);
            ctx.stroke();
            ctx.restore();
        }

        ctx.restore();
    }
}

class Cadejo extends Entity {
    constructor(x, y) {
        super(x, y, 280, 190, 13.5, 30);
        this.kind = 'cadejo';
        this.points = 15;
    }

    update(player) {
        this.animTime += 0.2;
        if (this.hitFlash > 0) this.hitFlash--;
        const dx = (player.x + player.width / 2) - (this.x + this.width / 2);
        const dy = (player.y + player.height / 2) - (this.y + this.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        this.x += (dx / dist) * this.speed;
        this.y += (dy / dist) * this.speed;
        this.flipSprite = dx < 0;
    }

    draw(ctx) {
        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;
        const run = Math.sin(this.animTime * 1.4);

        ctx.save();
        ctx.translate(cx, cy);

        // Dark crimson shadow mist aura
        const aura = ctx.createRadialGradient(0, 10, 20, 0, 10, 180);
        aura.addColorStop(0, 'rgba(220, 38, 38, 0.26)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath(); ctx.arc(0, 10, 180, 0, Math.PI * 2); ctx.fill();

        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.beginPath(); ctx.ellipse(0, 82, 120, 30, 0, 0, Math.PI * 2); ctx.fill();

        if (this.flipSprite) ctx.scale(-1, 1);
        ctx.translate(0, -Math.abs(run) * 18);

        // Dragging silver spectral chain links
        ctx.strokeStyle = 'rgba(196, 210, 232, 0.72)';
        ctx.lineWidth = 7;
        for (let i = 0; i < 4; i++) {
            const lx = -115 - i * 32;
            const ly = 45 + Math.sin(this.animTime + i) * 12;
            ctx.beginPath(); ctx.ellipse(lx, ly, 16, 9, 0.3, 0, Math.PI * 2); ctx.stroke();
        }

        // Legs
        ctx.fillStyle = '#0c0b12';
        ctx.beginPath();
        ctx.roundRect(-78 + run * 26, 26, 26, 56, 10);
        ctx.roundRect(-30 - run * 26, 30, 24, 54, 10);
        ctx.roundRect(38 - run * 26, 30, 24, 54, 10);
        ctx.roundRect(72 + run * 26, 26, 26, 56, 10);
        ctx.fill();

        // Jagged spectral black wolf torso
        const wg = ctx.createLinearGradient(-110, -50, 110, 50);
        wg.addColorStop(0, this.hitFlash > 0 ? '#ef4444' : '#252136');
        wg.addColorStop(1, '#09080e');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.ellipse(-6, 4, 108, 52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.45)';
        ctx.lineWidth = 4;
        ctx.stroke();

        // Spiky shadow mane
        ctx.fillStyle = '#141120';
        ctx.beginPath();
        ctx.moveTo(-20, -44); ctx.lineTo(10, -76); ctx.lineTo(34, -46);
        ctx.lineTo(64, -74); ctx.lineTo(78, -32); ctx.closePath(); ctx.fill();

        // Wolf head & pointed ears
        ctx.fillStyle = this.hitFlash > 0 ? '#fca5a5' : '#181424';
        ctx.beginPath(); ctx.ellipse(90, -24, 54, 40, 0.1, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(64, -56); ctx.lineTo(78, -104); ctx.lineTo(96, -54); ctx.fill();
        ctx.beginPath(); ctx.moveTo(92, -52); ctx.lineTo(116, -96); ctx.lineTo(120, -44); ctx.fill();

        // Bared white fangs
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(114, -4); ctx.lineTo(120, 12); ctx.lineTo(127, -4);
        ctx.moveTo(128, -4); ctx.lineTo(133, 10); ctx.lineTo(140, -4);
        ctx.fill();

        // Blazing crimson demon eyes
        ctx.fillStyle = '#ff1e2d';
        ctx.shadowColor = '#ff1e2d';
        ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.ellipse(104, -32, 13, 7, -0.25, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff5f5';
        ctx.beginPath(); ctx.arc(107, -32, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();
        this.drawHealthBar(ctx);
    }
}

class Llorona extends Entity {
    constructor(x, y) {
        super(x, y, 200, 310, 7, 45);
        this.kind = 'llorona';
        this.points = 25;
        this.angle = Math.random() * Math.PI * 2;
    }

    update(player) {
        this.animTime += 0.1;
        this.angle += 0.08;
        if (this.hitFlash > 0) this.hitFlash--;
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const dist = Math.hypot(dx, dy) || 1;
        this.x += (dx / dist) * this.speed + Math.sin(this.angle) * 6;
        this.y += (dy / dist) * this.speed + Math.cos(this.angle) * 4;
        this.flipSprite = dx < 0;
    }

    draw(ctx) {
        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;
        const floatY = Math.sin(this.animTime * 1.1) * 20;

        ctx.save();
        ctx.translate(cx, cy + floatY);

        // Ethereal ghostly cyan halo
        const aura = ctx.createRadialGradient(0, -10, 15, 0, -10, 210);
        aura.addColorStop(0, 'rgba(125, 211, 252, 0.42)');
        aura.addColorStop(0.55, 'rgba(56, 189, 248, 0.14)');
        aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath(); ctx.arc(0, -10, 210, 0, Math.PI * 2); ctx.fill();

        if (this.flipSprite) ctx.scale(-1, 1);

        // Flowing translucent bridal gown with tattered hem
        const gownG = ctx.createLinearGradient(0, -90, 0, 155);
        gownG.addColorStop(0, this.hitFlash > 0 ? '#ffffff' : 'rgba(224, 242, 254, 0.92)');
        gownG.addColorStop(0.65, 'rgba(147, 197, 253, 0.62)');
        gownG.addColorStop(1, 'rgba(56, 189, 248, 0.06)');
        ctx.fillStyle = gownG;
        ctx.beginPath();
        ctx.moveTo(0, -95);
        ctx.quadraticCurveTo(64, -10, 88 + Math.sin(this.animTime) * 14, 140);
        ctx.lineTo(35, 118);
        ctx.lineTo(0, 150);
        ctx.lineTo(-35, 118);
        ctx.lineTo(-88 + Math.cos(this.animTime) * 14, 140);
        ctx.quadraticCurveTo(-64, -10, 0, -95);
        ctx.closePath();
        ctx.fill();

        // Billowing ink-black hair & bridal veil
        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.arc(0, -88, 52, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-48, -90);
        ctx.quadraticCurveTo(-68, -20, -40 + Math.sin(this.animTime) * 10, 44);
        ctx.lineTo(-16, -24);
        ctx.closePath();
        ctx.fill();

        // Pale spectral face
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath(); ctx.ellipse(8, -86, 34, 42, 0, 0, Math.PI * 2); ctx.fill();

        // Glowing icy eyes & weeping tears
        ctx.fillStyle = '#38bdf8';
        ctx.shadowColor = '#7dd3fc';
        ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.arc(2, -92, 6, 0, Math.PI * 2); ctx.arc(24, -92, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.9)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(2, -84); ctx.lineTo(0, -56);
        ctx.moveTo(24, -84); ctx.lineTo(26, -56);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Outstretched spectral hands
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(30, -34); ctx.quadraticCurveTo(72, -40, 96, -22 + Math.sin(this.animTime * 2) * 10);
        ctx.stroke();

        ctx.restore();
        this.drawHealthBar(ctx);
    }
}

class Duende extends Entity {
    constructor(x, y) {
        super(x, y, 180, 210, 20, 20);
        this.kind = 'duende';
        this.points = 20;
        this.moveTimer = 0;
        this.targetX = x;
        this.targetY = y;
    }

    update(player) {
        this.animTime += 0.25;
        if (this.hitFlash > 0) this.hitFlash--;
        this.moveTimer--;
        if (this.moveTimer <= 0) {
            this.moveTimer = 36 + Math.random() * 48;
            this.targetX = player.x + (Math.random() - 0.5) * 950;
            this.targetY = player.y + (Math.random() - 0.5) * 950;
        }
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 20) {
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }
        this.flipSprite = dx < 0;
    }

    draw(ctx) {
        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;
        const hop = Math.abs(Math.sin(this.animTime)) * 22;

        ctx.save();
        ctx.translate(cx, cy);

        // Mischievous emerald glow
        const aura = ctx.createRadialGradient(0, 0, 10, 0, 0, 155);
        aura.addColorStop(0, 'rgba(34, 197, 94, 0.3)');
        aura.addColorStop(1, 'rgba(34, 197, 94, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath(); ctx.arc(0, 0, 155, 0, Math.PI * 2); ctx.fill();

        // Ground shadow
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        ctx.beginPath(); ctx.ellipse(0, 92, 68, 22, 0, 0, Math.PI * 2); ctx.fill();

        if (this.flipSprite) ctx.scale(-1, 1);
        ctx.translate(0, -hop);

        // Tattered woodland cloak
        const cg = ctx.createLinearGradient(0, -30, 0, 88);
        cg.addColorStop(0, this.hitFlash > 0 ? '#86efac' : '#14532d');
        cg.addColorStop(1, '#052e16');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.moveTo(0, -30);
        ctx.lineTo(66, 82);
        ctx.lineTo(18, 66);
        ctx.lineTo(-16, 84);
        ctx.lineTo(-66, 76);
        ctx.closePath();
        ctx.fill();

        // Shadowy face under wide hat brim
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(4, -26, 36, 0, Math.PI * 2); ctx.fill();

        // Glowing mischievous emerald eyes & grin
        ctx.fillStyle = '#4ade80';
        ctx.shadowColor = '#22c55e';
        ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.arc(-6, -24, 7, 0, Math.PI * 2); ctx.arc(20, -24, 7, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // Oversized iconic folklore Sombrero with gold band
        ctx.save();
        ctx.rotate(-0.08);
        ctx.fillStyle = '#451a03';
        ctx.beginPath(); ctx.ellipse(0, -56, 128, 30, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 6;
        ctx.stroke();

        // Hat crown
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.moveTo(-54, -56);
        ctx.quadraticCurveTo(-36, -138, 0, -136);
        ctx.quadraticCurveTo(36, -138, 54, -56);
        ctx.closePath();
        ctx.fill();

        // Gold sombrero ribbon
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-52, -74, 104, 14);
        ctx.restore();

        ctx.restore();
        this.drawHealthBar(ctx);
    }
}
