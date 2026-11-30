const kissButton = document.getElementById("kissButton");
const letterButton = document.getElementById("letterButton");
const letter = document.getElementById("letter");
const musicButton = document.getElementById("musicButton");
const musicHint = document.getElementById("musicHint");
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

kissButton.addEventListener("click", () => {
  const kisses = ["💋", "💛", "💕", "😘", "💖", "🌼", "♡"];
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = kisses[Math.floor(Math.random() * kisses.length)];
    heart.style.left = `${5 + Math.random() * 90}%`;
    heart.style.top = `${48 + Math.random() * 35}%`;
    heart.style.animationDelay = `${Math.random() * 0.6}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
});

letterButton.addEventListener("click", () => {
  letter.hidden = !letter.hidden;
  letterButton.textContent = letter.hidden ? "Open your letter 💌" : "Close your letter ♡";
});

// A tiny original chime melody made with the browser's audio synthesiser.
// Browsers require a click before they allow audio to play.
let audioContext;
let musicTimer;
let noteIndex = 0;
let musicPlaying = false;
const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.00];

function playNote(frequency) {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.45);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.48);
}

function startMusic() {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  audioContext.resume();
  musicPlaying = true;
  playNote(melody[noteIndex++ % melody.length]);
  musicTimer = setInterval(() => playNote(melody[noteIndex++ % melody.length]), 520);
  musicButton.textContent = "Pause sunshine tune ❚❚";
  musicButton.setAttribute("aria-pressed", "true");
  musicHint.textContent = "A tiny original melody, made just for this page. ☀️";
}

function stopMusic() {
  clearInterval(musicTimer);
  musicPlaying = false;
  musicButton.textContent = "Play a little sunshine tune ♫";
  musicButton.setAttribute("aria-pressed", "false");
  musicHint.textContent = "The tune is taking a little nap. ♡";
}

musicButton.addEventListener("click", () => {
  if (musicPlaying) stopMusic();
  else startMusic();
});

surpriseButton.addEventListener("click", () => {
  surpriseMessage.hidden = !surpriseMessage.hidden;
  surpriseButton.textContent = surpriseMessage.hidden ? "Open your surprise ✨" : "A little more sunshine ♡";
  if (!surpriseMessage.hidden) {
    for (let i = 0; i < 14; i++) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = ["💛", "🌼", "✨", "💕"][i % 4];
      heart.style.left = `${10 + Math.random() * 80}%`;
      heart.style.top = `${65 + Math.random() * 20}%`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 2800);
    }
  }
});
