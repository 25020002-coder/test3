/* audio.js - Hệ thống âm thanh hiệu ứng (SFX) & tiếng mưa tập trung (Web Audio API, 0 file MP3) */
"use strict";

(function () {
  const SOUND_KEY = "gt1-sound";
  const RAIN_VOL_KEY = "gt1-rain-vol";

  let ctx = null;
  let enabled = true;
  let rainPlaying = false;
  let rainVolume = 0.25;
  let rainNodes = null;

  try {
    const saved = localStorage.getItem(SOUND_KEY);
    if (saved === "off") enabled = false;
    const savedVol = Number(localStorage.getItem(RAIN_VOL_KEY));
    if (!Number.isNaN(savedVol) && savedVol >= 0.05 && savedVol <= 1) {
      rainVolume = savedVol;
    }
  } catch (e) { /* trình duyệt chặn localStorage */ }

  function getContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  /* Phát 1 nốt đơn gọn sạch, tránh tiếng "bụp" bằng fade-in/out mượt */
  function playTone(freq, duration, options) {
    if (!enabled) return;
    const ac = getContext();
    if (!ac) return;
    try {
      const opts = options || {};
      const startAt = ac.currentTime + (opts.delay || 0);
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const peak = opts.volume || 0.12;

      osc.type = opts.type || "sine";
      osc.frequency.setValueAtTime(freq, startAt);
      if (opts.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(opts.endFreq, startAt + duration);
      }

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(peak, startAt + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(startAt);
      osc.stop(startAt + duration + 0.02);
    } catch (e) { /* bỏ qua nếu trình duyệt chặn phát âm */ }
  }

  /* Tạo bộ lọc tiếng mưa rào dịu tai (Brown-Pink Noise) */
  function startRain() {
    if (rainPlaying) return true;
    const ac = getContext();
    if (!ac) return false;
    try {
      const bufferSize = ac.sampleRate * 3;
      const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.04 * white) / 1.04;
        lastOut = data[i];
        data[i] *= 2.8;
      }

      const source = ac.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const lowpass = ac.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 680;

      const highpass = ac.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 110;

      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.0001, ac.currentTime);
      gain.gain.linearRampToValueAtTime(rainVolume * 0.45, ac.currentTime + 0.6);

      source.connect(lowpass);
      lowpass.connect(highpass);
      highpass.connect(gain);
      gain.connect(ac.destination);
      source.start();

      rainNodes = { source: source, gain: gain };
      rainPlaying = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  function stopRain() {
    if (!rainPlaying || !rainNodes) return;
    try {
      const ac = getContext();
      const nodes = rainNodes;
      rainNodes = null;
      rainPlaying = false;
      if (ac) {
        nodes.gain.gain.cancelScheduledValues(ac.currentTime);
        nodes.gain.gain.setValueAtTime(Math.max(nodes.gain.gain.value, 0.0001), ac.currentTime);
        nodes.gain.gain.linearRampToValueAtTime(0.0001, ac.currentTime + 0.35);
        setTimeout(function () {
          try { nodes.source.stop(); } catch (e) {}
        }, 400);
      } else {
        nodes.source.stop();
      }
    } catch (e) {
      rainPlaying = false;
      rainNodes = null;
    }
  }

  window.GT1_AUDIO = {
    isEnabled: function () {
      return enabled;
    },
    setEnabled: function (state) {
      enabled = Boolean(state);
      try { localStorage.setItem(SOUND_KEY, enabled ? "on" : "off"); } catch (e) {}
      if (!enabled && rainPlaying) stopRain();
    },
    toggle: function () {
      this.setEnabled(!enabled);
      if (enabled) this.playClick();
      return enabled;
    },

    /* Hiệu ứng âm thanh SFX */
    playClick: function () {
      playTone(540, 0.06, { type: "sine", volume: 0.07, endFreq: 420 });
    },
    playFlip: function () {
      playTone(320, 0.09, { type: "triangle", volume: 0.09, endFreq: 640 });
    },
    playHint: function () {
      playTone(587.33, 0.14, { type: "sine", volume: 0.09 });
      playTone(880, 0.18, { type: "sine", volume: 0.08, delay: 0.07 });
    },
    playSuccess: function () {
      playTone(523.25, 0.14, { type: "sine", volume: 0.11 });
      playTone(659.25, 0.14, { type: "sine", volume: 0.11, delay: 0.08 });
      playTone(783.99, 0.24, { type: "sine", volume: 0.12, delay: 0.16 });
    },
    playTick: function () {
      playTone(900, 0.04, { type: "square", volume: 0.04 });
    },
    playBell: function () {
      playTone(528, 1.1, { type: "sine", volume: 0.16 });
      playTone(1056, 0.75, { type: "sine", volume: 0.06, delay: 0.02 });
    },
    playFanfare: function () {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (n, idx) {
        playTone(n, idx === 3 ? 0.55 : 0.18, {
          type: "triangle",
          volume: 0.13,
          delay: idx * 0.11
        });
      });
    },

    /* Âm thanh nền tiếng mưa */
    isRainPlaying: function () {
      return rainPlaying;
    },
    toggleRain: function () {
      if (rainPlaying) {
        stopRain();
        return false;
      }
      if (!enabled) this.setEnabled(true);
      return startRain();
    },
    getRainVolume: function () {
      return rainVolume;
    },
    setRainVolume: function (vol) {
      const clamped = Math.max(0.05, Math.min(1, Number(vol) || 0.25));
      rainVolume = clamped;
      try { localStorage.setItem(RAIN_VOL_KEY, String(clamped)); } catch (e) {}
      if (rainPlaying && rainNodes && ctx) {
        rainNodes.gain.gain.setTargetAtTime(rainVolume * 0.45, ctx.currentTime, 0.08);
      }
    }
  };
})();
