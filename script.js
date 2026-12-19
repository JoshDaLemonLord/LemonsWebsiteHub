document.addEventListener('DOMContentLoaded', () => {
  // Staggered entrance animation for the game cards
  const cards = document.querySelectorAll('.game-card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('visible');
    }, index * 110);
  });

  // Web Audio API sound effects (no external audio files needed)
  let audioCtx = null;
  let soundEnabled = localStorage.getItem('LemonsWebsiteHub-sound') !== 'off';

  const getAudioContext = () => {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  };

  const playTone = (frequency, duration, type = 'sine', volume = 0.08) => {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  // Sound toggle button
  const soundToggle = document.getElementById('sound-toggle');
  const updateSoundButton = () => {
    soundToggle.textContent = soundEnabled ? '🔊 Sound On' : '🔇 Sound Off';
  };
  updateSoundButton();

  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem('LemonsWebsiteHub-sound', soundEnabled ? 'on' : 'off');
    updateSoundButton();
    if (soundEnabled) playTone(520, 0.08, 'triangle', 0.09);
  });

  // Add subtle hover & click sounds to cards
  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => playTone(440, 0.05, 'sine', 0.03));
    card.addEventListener('click', () => playTone(660, 0.1, 'triangle', 0.09));
  });

  // Theme toggle with localStorage persistence
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('LemonsWebsiteHub-theme');

  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '🌙 Dark Mode';
  }

  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    themeToggle.textContent = isLight ? '🌙 Dark Mode' : '☀️ Light Mode';
    localStorage.setItem('LemonsWebsiteHub-theme', isLight ? 'light' : 'dark');
    playTone(isLight ? 580 : 340, 0.08, 'triangle', 0.08);
  });
});