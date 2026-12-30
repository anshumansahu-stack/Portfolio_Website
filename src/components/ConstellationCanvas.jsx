import { useEffect, useRef } from "react";

/**
 * ConstellationCanvas — ROADMAP.md §1.2 + Phase 6 (§6.1–6.3)
 * Mouse-reactive constellation engine on a fixed z-0 background layer.
 *
 * §6.1 Cursor physics (gravitational orbit — attraction into a fixed ring):
 *  - Within ATTRACT_RADIUS (230px) of the pointer, stars feel a gentle
 *    inward spring pull: pull = ((230 - dist) / 230) * 0.03, plus a light
 *    tangential swirl (0.35 × the cross vector) so they orbit smoothly.
 *  - Inside ORBIT_RADIUS (65px) a soft outward cushion
 *    ((65 - dist) / 65) * 0.09 settles stars onto the 65px orbital ring
 *    instead of collapsing onto the cursor point.
 *  - Velocity damping: 0.93 friction — nodes glide back to their baseline
 *    drift vector once the pointer moves away.
 *  - Shiny twinkle: phase-offset shimmer between 0.45 and 1.0 opacity,
 *    two-layer stars (soft outer glow + bright 1.2px inner core), and
 *    emerald mesh-edge boost near illuminated stars.
 *
 * Star lifecycle (continuous spawn → hold → fade):
 *  - Every star carries age / maxLife (360–840 frames ≈ 6–14s @ 60fps),
 *    fadeInFrames (60) and fadeOutFrames (75). lifeAlpha ramps 0 → 1,
 *    holds at 1 (with shimmer), then ramps 1 → 0 before the star respawns
 *    at a fresh random (x, y) with a new drift vector and age = 0.
 *  - Initial ages are staggered across 0..maxLife on mount so the field
 *    never vanishes all at once.
 *  - Mesh-line alpha scales by min(lifeAlpha) so edges fade smoothly with
 *    the stars they connect.
 *
 * §6.2 Dynamic emerald illumination & synaptic filaments:
 *  - Node ignition within 200px: muted slate 1.5px → #10B981 emerald 3.2px
 *    with a soft radial aura (shadowBlur 12).
 *  - Cursor web tethers: tapered emerald filaments to the nearest nodes,
 *    alpha inversely proportional to distance.
 *  - Click/tap pulse wave: expanding 0 → 320px shockwave (opacity
 *    0.45 → 0) that brightens nodes it passes and imparts an outward ripple.
 *
 * §6.3 Performance & accessibility guardrails:
 *  - pointer-events-none layer; mousemove listened on `window` so all
 *    buttons/cards/links stay 100% clickable.
 *  - Mouse tracking disabled on touch-only viewports ((pointer: coarse)).
 *  - prefers-reduced-motion freezes all particle motion (one static frame).
 *  - DPR backing store capped at 2 for crisp 1px geometry.
 */

const DRIFT_SPEED = 0.15; // baseline drift, px/frame
const MAX_LINK_DISTANCE = 150; // node↔node mesh lines
const TETHER_RADIUS = 200; // §6.2.2 cursor filament range (px)
const ATTRACT_RADIUS = 230; // §6.1 cursor gravitational well radius (px)
const ORBIT_RADIUS = 65; // §6.1 fixed orbital ring around the cursor (px)
const PULL_STRENGTH = 0.03; // inward spring: ((ATTRACT_RADIUS - dist) / ATTRACT_RADIUS) * 0.03
const SWIRL_FACTOR = 0.35; // tangential swirl = 0.35 × cross vector of the pull
const CUSHION_STRENGTH = 0.09; // outward cushion inside the orbit ring
const DAMPING = 0.93; // friction — nodes glide back to baseline drift
const LIFE_MIN = 360; // lifecycle: 6s at 60fps
const LIFE_MAX = 840; // lifecycle: 14s at 60fps
const FADE_IN_FRAMES = 60; // lifecycle: spawn ramp (~1s)
const FADE_OUT_FRAMES = 75; // lifecycle: disappearance ramp (~1.25s)
const TWINKLE_MIN = 0.45; // polish: shimmer floor (opacity range 0.45–1.0)
const EMERALD_STAR_RATIO = 0.25; // share of nodes rendered as emerald stars
const EDGE_IGNITE_ALPHA = 0.35; // polish: mesh-edge boost near lit stars
const CORE_RADIUS = 1.2; // polish: bright inner star core (px)
const IGNITE_RADIUS = 200; // §6.2.1 node ignition radius
const BASE_RADIUS = 1.5; // §6.2.1 baseline node radius (px)
const IGNITED_RADIUS = 3.2; // §6.2.1 fully ignited node radius (px)
const GLOW_LERP = 0.1; // smooth slate→emerald interpolation rate
const BASE_ALPHA = 0.35; // §6.2.1 muted slate baseline alpha
const TETHER_MAX_ALPHA = 0.32; // §6.2.2 filaments — rgba(16, 185, 129, 0.32)
const PULSE_MAX_RADIUS = 320; // §6.2.3 shockwave extent (px)
const PULSE_SPEED = 6; // px/frame (~0.9s to full extent)
const PULSE_OPACITY = 0.45; // §6.2.3 starting shockwave opacity
const PULSE_BAND = 14; // px — wavefront width that interacts with nodes
const PULSE_IMPULSE = 0.35; // outward ripple impulse strength

const BASELINE_RGB = [148, 163, 184]; // slate — rgba(148, 163, 184, ·)
const EMERALD_RGB = [16, 185, 129]; // #10B981 Electric Emerald

export default function ConstellationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches; // §6.3.2

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let pulses = [];
    let rafId = null;
    const pointer = { x: 0, y: 0, active: false };

    // Target particle count scales with viewport area (~75 on a standard
    // laptop display), capped at 85.
    const targetNodeCount = () =>
      Math.min(85, Math.floor((width * height) / 15000));

    const makeNode = () => {
      const angle = Math.random() * Math.PI * 2;
      const maxLife = LIFE_MIN + Math.random() * (LIFE_MAX - LIFE_MIN);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        bx: Math.cos(angle) * DRIFT_SPEED, // baseline drift vector
        by: Math.sin(angle) * DRIFT_SPEED,
        dx: 0, // dynamic velocity from cursor orbit + pulse ripples
        dy: 0,
        glow: 0, // 0 = muted slate → 1 = fully ignited emerald
        isEmerald: Math.random() < EMERALD_STAR_RATIO, // star type
        twinklePhase: Math.random() * Math.PI * 2, // phase-offset shimmer
        twinkleSpeed: 0.02 + Math.random() * 0.03, // rad/frame
        age: Math.random() * maxLife, // staggered on mount — no mass vanishing
        maxLife,
      };
    };

    // Respawn a star at a fresh random (x, y) with a new drift vector.
    const respawnNode = (n) => {
      const angle = Math.random() * Math.PI * 2;
      n.x = Math.random() * width;
      n.y = Math.random() * height;
      n.bx = Math.cos(angle) * DRIFT_SPEED;
      n.by = Math.sin(angle) * DRIFT_SPEED;
      n.dx = 0;
      n.dy = 0;
      n.glow = 0;
      n.age = 0;
      n.maxLife = LIFE_MIN + Math.random() * (LIFE_MAX - LIFE_MIN);
    };

    // Lifecycle alpha: smoothstep 0 → 1 over fadeInFrames, hold at 1,
    // then smoothstep 1 → 0 over fadeOutFrames.
    const lifeAlpha = (n) => {
      if (n.age < FADE_IN_FRAMES) {
        const t = n.age / FADE_IN_FRAMES;
        return t * t * (3 - 2 * t);
      }
      const remaining = n.maxLife - n.age;
      if (remaining < FADE_OUT_FRAMES) {
        const t = Math.max(0, remaining) / FADE_OUT_FRAMES;
        return t * t * (3 - 2 * t);
      }
      return 1;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2); // §6.3.3
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep node population matched to viewport area on resize.
      const target = targetNodeCount();
      while (nodes.length < target) nodes.push(makeNode());
      if (nodes.length > target) nodes.length = target;
      nodes.forEach((n) => {
        n.x = Math.min(n.x, width);
        n.y = Math.min(n.y, height);
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Node ↔ node mesh lines (distance-based, fading with distance).
      // Edge alpha scales by min(lifeAlpha) so links fade smoothly as their
      // stars spawn and disappear.
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < MAX_LINK_DISTANCE) {
            const life = Math.min(lifeAlpha(nodes[i]), lifeAlpha(nodes[j]));
            if (life <= 0.01) continue;
            const fade = (1 - dist / MAX_LINK_DISTANCE) * life;
            // Polish: edges near illuminated stars boost toward emerald.
            const lit = Math.max(nodes[i].glow, nodes[j].glow);
            ctx.strokeStyle =
              lit > 0.02
                ? `rgba(52, 211, 153, ${(
                    EDGE_IGNITE_ALPHA * lit * fade
                  ).toFixed(3)})`
                : `rgba(148, 163, 184, ${(0.24 * fade).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // §6.2.3 expanding click shockwaves
      pulses.forEach((p) => {
        const alpha = PULSE_OPACITY * (1 - p.radius / PULSE_MAX_RADIUS);
        if (alpha <= 0) return;
        ctx.strokeStyle = `rgba(16, 185, 129, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();
      });

      // §6.2.2 cursor synaptic filaments — soft emerald tethers
      // (rgba(16, 185, 129, 0.32)) to every star within 200px.
      if (pointer.active && !coarsePointer) {
        nodes.forEach((n) => {
          const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dist >= TETHER_RADIUS) return;
          const alpha =
            TETHER_MAX_ALPHA * (1 - dist / TETHER_RADIUS) * lifeAlpha(n);
          if (alpha <= 0.005) return;
          const gradient = ctx.createLinearGradient(
            pointer.x,
            pointer.y,
            n.x,
            n.y,
          );
          gradient.addColorStop(0, `rgba(16, 185, 129, ${alpha.toFixed(3)})`);
          gradient.addColorStop(1, "rgba(16, 185, 129, 0)");
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        });
      }

      // Polish: two-layer shiny stars — soft outer glow + bright inner core,
      // with phase-offset twinkle between TWINKLE_MIN and 1.0 opacity,
      // gated by the spawn → hold → fade lifecycle alpha.
      nodes.forEach((n) => {
        const life = lifeAlpha(n);
        if (life <= 0.01) return;
        const tw =
          TWINKLE_MIN +
          (1 - TWINKLE_MIN) * (0.5 + 0.5 * Math.sin(n.twinklePhase));
        const radius = BASE_RADIUS + (IGNITED_RADIUS - BASE_RADIUS) * n.glow;

        // Layer 1 — luminous body with soft outer radial glow
        ctx.shadowBlur = 10 + 6 * n.glow; // 10–16
        ctx.shadowColor = n.isEmerald
          ? "rgba(16, 185, 129, 0.85)"
          : "rgba(226, 232, 240, 0.7)";
        const bodyAlpha =
          (n.isEmerald
            ? tw * (0.8 + 0.2 * n.glow)
            : tw * (0.75 + 0.25 * n.glow)) * life;
        ctx.fillStyle = n.isEmerald
          ? `rgba(16, 185, 129, ${bodyAlpha.toFixed(3)})`
          : nodeFill(n.glow);
        ctx.globalAlpha = bodyAlpha;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Layer 2 — bright inner core so each node reads as a sharp star
        ctx.shadowBlur = 0;
        ctx.globalAlpha = Math.min(1, tw + 0.2) * life;
        ctx.fillStyle = n.isEmerald ? "#6EE7B7" : "#F8FAFC";
        ctx.beginPath();
        ctx.arc(n.x, n.y, CORE_RADIUS, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    };
    // Slate → emerald color interpolation with per-glow alpha.
    const nodeFill = (glow) => {
      const r = Math.round(
        BASELINE_RGB[0] + (EMERALD_RGB[0] - BASELINE_RGB[0]) * glow,
      );
      const g = Math.round(
        BASELINE_RGB[1] + (EMERALD_RGB[1] - BASELINE_RGB[1]) * glow,
      );
      const b = Math.round(
        BASELINE_RGB[2] + (EMERALD_RGB[2] - BASELINE_RGB[2]) * glow,
      );
      const a = BASE_ALPHA + (1 - BASE_ALPHA) * 0.55 * glow;
      return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
    };
    const step = () => {
      nodes.forEach((n) => {
        // Lifecycle advance — respawn at a fresh random position when expired
        n.age += 1;
        if (n.age >= n.maxLife) respawnNode(n);

        // Phase-offset twinkle advance
        n.twinklePhase += n.twinkleSpeed;

        // §6.1 gravitational orbit: stars within 230px of the pointer feel a
        // gentle inward spring pull + tangential swirl and settle onto the
        // fixed 65px orbital ring around the cursor.
        if (pointer.active) {
          const dx = n.x - pointer.x; // vector from cursor to star
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 0.0001;

          if (dist < ATTRACT_RADIUS) {
            if (dist > ORBIT_RADIUS) {
              // Gentle inward spring pull toward the cursor
              const pull =
                ((ATTRACT_RADIUS - dist) / ATTRACT_RADIUS) * PULL_STRENGTH;
              const ux = dx / dist;
              const uy = dy / dist;
              n.dx -= ux * pull; // inward (star → cursor)
              n.dy -= uy * pull;
              // Light tangential swirl: 0.35 × cross vector of the radial unit
              n.dx += -uy * pull * SWIRL_FACTOR;
              n.dy += ux * pull * SWIRL_FACTOR;
            } else {
              // Soft outward cushion — stars settle cleanly on the 65px
              // orbital ring instead of collapsing onto the cursor point.
              const push =
                ((ORBIT_RADIUS - dist) / ORBIT_RADIUS) * CUSHION_STRENGTH;
              n.dx += (dx / dist) * push;
              n.dy += (dy / dist) * push;
            }
          }

          // §6.2.1 nodes within 200px smoothly interpolate toward emerald
          const glowTarget = dist < IGNITE_RADIUS ? 1 : 0;
          n.glow += (glowTarget - n.glow) * GLOW_LERP;
        } else {
          n.glow += (0 - n.glow) * GLOW_LERP;
        }

        // §6.2.3 pulse wavefront interaction: brighten + outward ripple
        pulses.forEach((p) => {
          const pdx = n.x - p.x;
          const pdy = n.y - p.y;
          const pdist = Math.hypot(pdx, pdy) || 0.0001;
          if (Math.abs(pdist - p.radius) < PULSE_BAND) {
            n.dx += (pdx / pdist) * PULSE_IMPULSE;
            n.dy += (pdy / pdist) * PULSE_IMPULSE;
            n.glow = Math.min(1, n.glow + 0.5); // brief brightening
          }
        });

        // §6.1.3 damping — nodes glide back to baseline drift
        n.dx *= DAMPING;
        n.dy *= DAMPING;
        n.x += n.bx + n.dx;
        n.y += n.by + n.dy;

        // Wrap around viewport edges for a seamless field
        if (n.x < -4) n.x = width + 4;
        if (n.x > width + 4) n.x = -4;
        if (n.y < -4) n.y = height + 4;
        if (n.y > height + 4) n.y = -4;
      });

      // Advance & retire shockwaves (§6.2.3: 0 → 320px)
      pulses = pulses.filter((p) => {
        p.radius += PULSE_SPEED;
        return p.radius < PULSE_MAX_RADIUS;
      });

      draw();
      rafId = window.requestAnimationFrame(step);
    };

    // §6.3.1 window-level listeners keep all content 100% clickable
    const onMouseMove = (e) => {
      if (coarsePointer) return; // §6.3.2 touch-only viewports
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (reducedMotion) draw();
    };
    const onPointerGone = () => {
      pointer.active = false;
      if (reducedMotion) draw();
    };
    const onClick = (e) => {
      if (reducedMotion || coarsePointer) return; // freeze motion / taps
      pulses.push({ x: e.clientX, y: e.clientY, radius: 0 });
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("click", onClick);
    document.documentElement.addEventListener("mouseleave", onPointerGone);
    window.addEventListener("blur", onPointerGone);

    if (reducedMotion) {
      draw(); // single static frame — no animation loop (§6.3.2)
    } else {
      rafId = window.requestAnimationFrame(step);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      document.documentElement.removeEventListener(
        "mouseleave",
        onPointerGone,
      );
      window.removeEventListener("blur", onPointerGone);
    };
  }, []);

  return (
    /* Fixed z-0 background layer: opaque obsidian base + particle canvas +
       ambient bottom-right emerald glow. App content renders above at z-10.
       pointer-events-none keeps every button, card, and link clickable. */
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#0B0F14]"
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 88% 88%, rgba(16, 185, 129, 0.22), transparent 55%)",
        }}
      />
    </div>
  );
}