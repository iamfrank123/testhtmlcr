/* Builds the full demo menu (header + 8-card grid + multiplayer promo)
   into #app, so both test pages share byte-identical DOM. The only
   difference between crash-test.html and fixed-test.html is the CSS. */
(function () {
  var app = document.getElementById('app');
  if (!app) return;

  var modes = [
    { t: '🔼 Standard Levels', d: 'Play Level 1 — Major Triads free.', free: true,  h: 265 },
    { t: '⚙️ Customised Mode', d: 'Drill exactly the chords you choose.', free: false, h: 20 },
    { t: '⚔️ Survival Mode',   d: 'Adaptive battle that scales with skill.', free: false, h: 340 },
    { t: '🎧 Ear Training',    d: 'Listen, then play it back.', free: false, h: 160 },
    { t: '🎓 Learning Mode',   d: 'Relaxed sandbox with a keyboard.', free: false, h: 50 },
    { t: '🎵 Single Notes',    d: 'One note at a time, any octave.', free: false, h: 200 },
    { t: '🎼 Harmonised',      d: 'Only chords in your key & scale.', free: false, h: 120 },
    { t: '🌐 Multiplayer',     d: 'Real-time rooms, same chords.', free: false, h: 290 }
  ];

  var cards = modes.map(function (m) {
    var cls = 'mode-col ' + (m.free ? 'demo-free' : 'demo-locked');
    var badge = m.free ? '<span class="demo-free-ribbon">FREE</span>'
                       : '<span class="demo-lock-badge">🔒 Premium</span>';
    var centre = m.free ? '<span class="demo-center-label demo-center-free">Free To Play</span>'
                        : '<span class="demo-center-label demo-center-locked">🔒 Locked</span>';
    var cta = m.free ? '<div class="demo-card-cta demo-card-cta--free">▶ Play Free</div>'
                     : '<div class="demo-card-cta">🔒 Unlock with Full Version</div>';
    var banner = 'background:linear-gradient(160deg,hsl(' + m.h + ',60%,45%),hsl(' + ((m.h + 40) % 360) + ',55%,25%));';
    return '<div class="' + cls + '">' + badge +
      '<div class="mode-card-banner" style="' + banner + '">' + centre + '</div>' +
      '<span class="mode-info-btn">i</span>' +
      '<div class="menu-title">' + m.t + '</div>' +
      '<p class="mode-card-desc">' + m.d + '</p>' + cta + '</div>';
  }).join('');

  app.innerHTML =
    '<div class="overlay" id="demo-midi-overlay"><div class="overlay-box">' +
      '<h2 class="cr-logo">Chord Runner — Demo</h2>' +
      '<p class="cr-choose">🎮 Standard Levels is free — every other mode is part of the full version</p>' +
      '<div class="desktop-modes-grid demo-modes-grid">' + cards + '</div>' +

      '<div class="demo-mp-promo">' +
        '<div class="demo-mp-topbar"></div>' +
        '<div class="demo-mp-eyebrow"><span class="demo-mp-live-dot"></span> WORLD\'S FIRST · REAL-TIME MULTIPLAYER</div>' +
        '<div class="demo-mp-headline">Compete Live. <span class="demo-mp-h2">Rise to the Top.</span></div>' +
        '<div class="demo-mp-board">' +
          '<div class="demo-mp-board-top"><span class="demo-mp-live-ring"></span> LIVE MATCH · ROOM 4829</div>' +
          '<div class="demo-mp-sb-row demo-mp-sb-leader"><span>👑 #1</span><span>PianoMaster_IT 🇮🇹</span><span class="demo-mp-sb-score">2,450</span></div>' +
          '<div class="demo-mp-sb-row"><span>#2</span><span>ChordWizard 🇩🇪</span><span class="demo-mp-sb-score">1,890</span></div>' +
          '<div class="demo-mp-sb-row"><span>🔒</span><span>You (Demo)</span><span class="demo-mp-sb-score">—</span></div>' +
        '</div>' +
        '<div class="demo-mp-price-banner">' +
          '<span class="demo-mp-price-value">$23</span>' +
          '<span class="demo-mp-discount-chip">53% OFF</span>' +
        '</div>' +
        '<button class="demo-mp-btn">⭐ UPGRADE — Play All Modes &amp; Multiplayer</button>' +
      '</div>' +
    '</div></div>';
})();
