/*
 * Optional sound, made in code (Web Audio). OFF by default; a button turns it on.
 * Waves always, gulls by day and dusk, rain when it rains. Nothing is downloaded.
 * Try ?sound=on to show the button as already pressed (browsers still need a tap to start audio).
 */
window.LR = window.LR || {};

(function () {
  var ctx = null, master = null, waveGain = null, rainGain = null, timers = [], on = false;

  function noise(c) {
    var len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var s = c.createBufferSource();
    s.buffer = buf; s.loop = true;
    return s;
  }

  function bed(type, freq, gain) {
    var s = noise(ctx), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = type; f.frequency.value = freq;
    g.gain.value = gain;
    s.connect(f); f.connect(g); g.connect(master); s.start();
    return { gain: g, filter: f };
  }

  function swell() { // slow wave breathing
    if (!on) return;
    var t = ctx.currentTime, g = waveGain.gain;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(0.05, t, 1.6);
    g.setTargetAtTime(0.18, t + 3.5, 1.8);
    timers.push(setTimeout(swell, 8000));
  }

  function gull() {
    if (!on) return;
    var t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(900, t);
    o.frequency.exponentialRampToValueAtTime(1500, t + 0.15);
    o.frequency.exponentialRampToValueAtTime(800, t + 0.5);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.6);
    timers.push(setTimeout(gull, 9000 + Math.random() * 14000));
  }

  function start() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.8;
      master.connect(ctx.destination);
      waveGain = bed("lowpass", 500, 0.1).gain;
      var weather = document.body.getAttribute("data-weather");
      rainGain = bed("highpass", 2500, weather === "rain" ? 0.05 : 0).gain;
    }
    if (ctx.resume) ctx.resume();
    on = true;
    swell();
    if (LR.phase !== "night" && document.body.getAttribute("data-weather") !== "fog") {
      timers.push(setTimeout(gull, 3000));
    }
    return true;
  }

  function stop() {
    on = false;
    timers.forEach(clearTimeout); timers = [];
    if (ctx && ctx.suspend) ctx.suspend();
  }

  LR.sound = {
    init: function () {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sound-button";
      function label() {
        b.textContent = on ? "Sound: on" : "Sound: off";
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.setAttribute("aria-label", on ? "Turn island sounds off" : "Turn island sounds on (waves, gulls, rain)");
      }
      b.addEventListener("click", function () {
        if (on) stop(); else if (!start()) { b.textContent = "No sound here"; return; }
        label();
      });
      label();
      document.body.appendChild(b);
    }
  };
})();
