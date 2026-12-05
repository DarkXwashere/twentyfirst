/*
  TWENTYFIRST — countdown + optional background music
  Target: 2026-12-08 23:30, Hungary (CET, UTC+01:00).
  If you reuse this site in another year, update TARGET_DATE below.
*/
const TARGET_DATE = new Date("2026-12-08T23:30:00+01:00").getTime();

const elements = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  note: document.getElementById("countdown-note")
};

const pad = (value, length = 2) => String(value).padStart(length, "0");

function updateCountdown() {
  const remaining = TARGET_DATE - Date.now();

  if (remaining <= 0) {
    elements.days.textContent = "000";
    elements.hours.textContent = "00";
    elements.minutes.textContent = "00";
    elements.seconds.textContent = "00";
    elements.note.textContent = "Elérkezett a pillanat.";
    document.querySelector(".subline").textContent = "Most már minden elkezdődik.";
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  elements.days.textContent = pad(days, 3);
  elements.hours.textContent = pad(hours);
  elements.minutes.textContent = pad(minutes);
  elements.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Add music files later to assets/music/ and list them in MUSIC_FILES.
// Example: ["assets/music/song-one.mp3", "assets/music/song-two.mp3"]
const MUSIC_FILES = [];
const audio = document.getElementById("backgroundMusic");
const soundToggle = document.getElementById("soundToggle");
const soundLabel = document.getElementById("soundLabel");

let currentTrack = 0;
let musicReady = false;

if (MUSIC_FILES.length > 0) {
  audio.src = MUSIC_FILES[0];
  musicReady = true;
}

soundToggle.addEventListener("click", async () => {
  if (!musicReady) {
    soundLabel.textContent = "ZENE KÉSŐBB";
    window.setTimeout(() => { soundLabel.textContent = "HANG KI"; }, 1800);
    return;
  }

  if (audio.paused) {
    try {
      await audio.play();
      soundLabel.textContent = "HANG BE";
      soundToggle.setAttribute("aria-label", "Háttérzene kikapcsolása");
    } catch (error) {
      soundLabel.textContent = "NEM INDÍTHATÓ";
    }
  } else {
    audio.pause();
    soundLabel.textContent = "HANG KI";
    soundToggle.setAttribute("aria-label", "Háttérzene bekapcsolása");
  }
});

// Move to the next track automatically if multiple files are added.
audio.addEventListener("ended", () => {
  if (MUSIC_FILES.length < 2) return;
  currentTrack = (currentTrack + 1) % MUSIC_FILES.length;
  audio.src = MUSIC_FILES[currentTrack];
  audio.play().catch(() => {});
});
