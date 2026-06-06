import { useEffect, useRef } from "react";

export default function OpeningCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];
    let embers = [];
    let shockwaves = [];
    let started = false;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    /* ── Particle class (fire) ── */
    class Particle {
      constructor(x, y, type = "fire") {
        this.x = x;
        this.y = y;
        this.type = type;
        this.reset();
      }
      reset() {
        if (this.type === "fire") {
          this.vx = (Math.random() - 0.5) * 1.5;
          this.vy = -(1.5 + Math.random() * 4);
          this.life = 1;
          this.decay = 0.008 + Math.random() * 0.015;
          this.size = 4 + Math.random() * 10;
          this.color = Math.random() > 0.5 ? "#ff6a00" : "#f7c948";
        } else if (this.type === "ember") {
          this.vx = (Math.random() - 0.5) * 2;
          this.vy = -(0.5 + Math.random() * 2);
          this.life = 1;
          this.decay = 0.004 + Math.random() * 0.008;
          this.size = 1.5 + Math.random() * 3;
          this.color = "#f7c948";
        } else if (this.type === "spark") {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2 + Math.random() * 8;
          this.vx = Math.cos(angle) * speed;
          this.vy = Math.sin(angle) * speed - 3;
          this.life = 1;
          this.decay = 0.02 + Math.random() * 0.03;
          this.size = 2 + Math.random() * 4;
          this.color = Math.random() > 0.5 ? "#fff8c0" : "#f7c948";
          this.gravity = 0.15;
        }
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        if (this.type === "fire") {
          this.vx += (Math.random() - 0.5) * 0.3;
          this.size *= 0.993;
        }
        if (this.type === "spark") {
          this.vy += this.gravity;
          this.size *= 0.97;
        }
      }
      draw(ctx) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.life);
        if (this.type === "fire") {
          const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
          grad.addColorStop(0, this.color);
          grad.addColorStop(0.4, this.color === "#ff6a00" ? "#ff3300" : "#ff9900");
          grad.addColorStop(1, "transparent");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = this.color;
          ctx.shadowColor = this.color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    /* ── Shockwave class ── */
    class Shockwave {
      constructor(x, y) {
        this.x = x; this.y = y;
        this.r = 0;
        this.life = 1;
        this.maxR = Math.max(canvas.width, canvas.height) * 0.8;
      }
      update() {
        this.r += this.maxR * 0.025;
        this.life = Math.max(0, 1 - this.r / this.maxR);
      }
      draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life * 0.7;
        ctx.strokeStyle = `rgba(247,201,72,${this.life})`;
        ctx.lineWidth = 3 - this.life * 2;
        ctx.shadowColor = "#f7c948";
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    /* ── Spawn fire along bottom ── */
    function spawnFire() {
      const w = canvas.width;
      const h = canvas.height;
      const groundY = h * 0.72;
      // dense fire line
      for (let i = 0; i < 6; i++) {
        const x = Math.random() * w;
        particles.push(new Particle(x, groundY + Math.random() * 20, "fire"));
      }
      // embers
      for (let i = 0; i < 4; i++) {
        const x = Math.random() * w;
        embers.push(new Particle(x, groundY, "ember"));
      }
    }

    /* ── Trophy explosion sparks ── */
    function explodeTrophy() {
      const cx = canvas.width / 2;
      const cy = canvas.height * 0.42;
      for (let i = 0; i < 120; i++) {
        const p = new Particle(cx, cy, "spark");
        particles.push(p);
      }
      shockwaves.push(new Shockwave(cx, cy));
      setTimeout(() => shockwaves.push(new Shockwave(cx, cy)), 200);
      setTimeout(() => shockwaves.push(new Shockwave(cx, cy)), 500);
    }

    /* ── Main loop ── */
    let frameCount = 0;
    function loop() {
      animId = requestAnimationFrame(loop);
      frameCount++;

      // Clear with dark fade (trail effect)
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Spawn fire every frame
      if (frameCount > 30) spawnFire();

      // Trigger explosion at frame 90 (~1.5s)
      if (frameCount === 90) explodeTrophy();

      // Draw + update particles
      particles = particles.filter((p) => p.life > 0);
      embers = embers.filter((p) => p.life > 0);
      shockwaves = shockwaves.filter((s) => s.life > 0);

      shockwaves.forEach((s) => { s.update(); s.draw(ctx); });
      particles.forEach((p) => { p.update(); p.draw(ctx); });
      embers.forEach((p) => { p.update(); p.draw(ctx); });

      // Ground glow
      const grd = ctx.createLinearGradient(0, canvas.height * 0.65, 0, canvas.height);
      grd.addColorStop(0, "rgba(255,80,0,0.0)");
      grd.addColorStop(0.3, "rgba(255,100,0,0.18)");
      grd.addColorStop(0.6, "rgba(200,60,0,0.35)");
      grd.addColorStop(1, "rgba(0,0,0,0.7)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, canvas.height * 0.65, canvas.width, canvas.height * 0.35);
    }

    loop();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 2,
        pointerEvents: "none",
      }}
    />
  );
}
