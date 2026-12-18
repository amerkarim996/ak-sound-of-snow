(function () {
  var W = 0, H = 0, P = [], SP = null, bands = 32, sm = [];
  function init(S) {
    W = S.W; H = S.H; SP = AK.glow('rgba(170,214,255,1)', 30);
    P = [];
    for (var i = 0; i < 220; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 2, ph: Math.random() * 6.3, v: 6 + Math.random() * 22, b: Math.floor(Math.random() * bands) });
    for (var j = 0; j < bands; j++) sm.push(0);
  }
  function resize(w, h) { W = w; H = h; }
  function frame(c, S) {
    var spec = AK.spectrum(), t = S.t, p = S.p, arr = [];
    for (var b = 0; b < bands; b++) {
      var v = 0;
      if (spec) v = spec[Math.floor(b * spec.length / bands) + 1] / 255;
      else v = .18 + .12 * Math.sin(t * 1.1 + b * .5) + .08 * Math.sin(t * 2.3 + b * 1.7);
      sm[b] += (v - sm[b]) * .12; arr.push(sm[b]);
    }
    c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < bands; i++) {
      var x = W * .5 + (i - bands / 2) * (W / (bands * 1.9));
      var hh = arr[i] * H * .26 * (1 + p * .5);
      c.globalAlpha = .10 + arr[i] * .5;
      var g = c.createLinearGradient(x, H, x, H - hh);
      g.addColorStop(0, 'rgba(150,200,255,.7)'); g.addColorStop(1, 'rgba(150,200,255,0)');
      c.fillStyle = g; c.fillRect(x - 1.5, H - hh, 3, hh);
    }
    for (var k = 0; k < P.length; k++) {
      var f = P[k], amp = arr[f.b] || .1;
      f.y += (f.v * (1 + amp * 2.2)) * S.dt / 1000;
      f.x += Math.sin(t * .8 + f.ph) * 12 * S.dt / 1000;
      if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
      var r = f.r * (1 + amp * 2.4);
      c.globalAlpha = .12 + amp * .5;
      c.drawImage(SP, f.x - r * 3, f.y - r * 3, r * 6, r * 6);
      c.globalAlpha = .35 + amp * .55; c.fillStyle = '#eaf4ff';
      c.beginPath(); c.arc(f.x, f.y, r * .4, 0, 6.2832); c.fill();
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
