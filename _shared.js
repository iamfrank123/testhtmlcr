/* ════════════════════════════════════════════════════════════════
   _shared.js — faithful stand-in for the demo's Phaser+Scenery canvas.

   The real Main Menu Demo runs a full WebGL game (sky, sea, mountains,
   parallax hills, grass, shadows) at viewport × CR_DPR (up to 2),
   continuously at 60fps, BEHIND the menu overlay. We don't ship the
   100+ engine files here — instead we reproduce the exact GPU cost that
   triggers the crash: a high-DPR canvas redrawn every frame, which the
   menu's full-screen `backdrop-filter: blur(40px)` must re-sample on
   every single frame.

   This file also draws an on-screen FPS meter so you can SEE the
   meltdown even on phones that throttle/scroll-jank instead of hard
   crashing.
═══════════════════════════════════════════════════════════════════ */
(function () {
  var canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');

  // Match the demo's CR_DPR policy: viewport × min(DPR, 2).
  var DPR = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * DPR);
    canvas.height = Math.round(h * DPR);
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', function () { setTimeout(resize, 250); });

  // ── A continuously-animated "scene" — full-screen fill cost, like Scenery
  var blobs = [];
  for (var i = 0; i < 14; i++) {
    blobs.push({
      x: Math.random(), y: Math.random(),
      r: 0.15 + Math.random() * 0.35,
      hue: Math.floor(Math.random() * 360),
      sx: (Math.random() - 0.5) * 0.0015,
      sy: (Math.random() - 0.5) * 0.0015
    });
  }

  // FPS meter
  var fpsEl = document.getElementById('fps-meter');
  var frames = 0, lastT = performance.now(), fps = 0, minFps = 999;

  function draw(t) {
    var W = canvas.width, H = canvas.height;

    // Sky gradient (animated) — full-screen fill every frame
    var g = ctx.createLinearGradient(0, 0, 0, H);
    var k = (Math.sin(t / 4000) + 1) / 2;
    g.addColorStop(0, 'hsl(' + (220 + k * 20) + ',60%,' + (12 + k * 6) + '%)');
    g.addColorStop(1, 'hsl(' + (260 + k * 20) + ',55%,' + (6 + k * 4) + '%)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Moving glow blobs — overdraw, mimics parallax layers
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      b.x += b.sx; b.y += b.sy;
      if (b.x < -0.4 || b.x > 1.4) b.sx *= -1;
      if (b.y < -0.4 || b.y > 1.4) b.sy *= -1;
      var cx = b.x * W, cy = b.y * H, rad = b.r * Math.min(W, H);
      var rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      rg.addColorStop(0, 'hsla(' + b.hue + ',80%,60%,0.22)');
      rg.addColorStop(1, 'hsla(' + b.hue + ',80%,60%,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    // FPS
    frames++;
    if (t - lastT >= 500) {
      fps = Math.round(frames * 1000 / (t - lastT));
      if (fps < minFps && fps > 0) minFps = fps;
      frames = 0; lastT = t;
      if (fpsEl) {
        fpsEl.textContent = 'FPS: ' + fps + '  (min ' + (minFps === 999 ? '—' : minFps) + ')  · canvas ' + W + '×' + H + ' @' + DPR + 'x';
        fpsEl.style.color = fps >= 50 ? '#06d6a0' : fps >= 30 ? '#ffd166' : '#ff6b6b';
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
