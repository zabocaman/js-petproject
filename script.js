// ------- DOM refs -------
const form = document.getElementById("horoscopeForm");
const monthSelect = document.getElementById("monthSelect");
const daySelect = document.getElementById("daySelect");

const inputView = document.getElementById("inputView");
const resultsView = document.getElementById("resultsView");

const signNameEl = document.getElementById("signName");
const signImageEl = document.getElementById("signImage");
const signDescEl = document.getElementById("signDescription");
const bestMatchEl = document.getElementById("bestMatch");
const avoidMatchEl = document.getElementById("avoidMatch");
const dailyReadingEl = document.getElementById("dailyReading");

const backBtn = document.getElementById("backBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");

// ------- Data -------
// Standard zodiac sign boundaries using month/day.
// Each entry: name, start {m,d}, end {m,d}
// Hardcoded compatibilities and daily readings for extra MVP enjoymenttttt.
// Source for date ranges and descriptions: https://www.astrology.com/astrology-101/zodiac-signs

const ZODIAC = [
  { name: "Capricorn", start: { m: 12, d: 22 }, end: { m: 1, d: 19 },
    desc: "Practical, steady, and quietly ambitious. You build long games instead of chasing short wins.",
    best: "Taurus", avoid: "Aries",
    reading: "Today rewards patience. Don’t rush what’s already unfolding."
  },
  { name: "Aquarius", start: { m: 1, d: 20 }, end: { m: 2, d: 18 },
    desc: "Independent, original, and a little allergic to rules. You think ten steps ahead.",
    best: "Gemini", avoid: "Scorpio",
    reading: "You don’t need permission to pivot. Just do it."
  },
  { name: "Pisces", start: { m: 2, d: 19 }, end: { m: 3, d: 20 },
    desc: "Dreamy, intuitive, and emotionally wise. You feel the room before anyone speaks.",
    best: "Cancer", avoid: "Sagittarius",
    reading: "Your instincts are loud today—listen."
  },
  { name: "Aries", start: { m: 3, d: 21 }, end: { m: 4, d: 19 },
    desc: "Bold, fast, and competitive in the nicest way possible. You start fires, then manage them.",
    best: "Leo", avoid: "Capricorn",
    reading: "Action beats overthinking. Move first, refine second."
  },
  { name: "Taurus", start: { m: 4, d: 20 }, end: { m: 5, d: 20 },
    desc: "Loyal, grounded, and stubborn when it counts. You trust what you can build.",
    best: "Virgo", avoid: "Aquarius",
    reading: "Slow progress is still progress. Keep stacking wins."
  },
  { name: "Gemini", start: { m: 5, d: 21 }, end: { m: 6, d: 20 },
    desc: "Quick-witted, social, and curious. Your brain has 38 tabs open—by choice.",
    best: "Libra", avoid: "Pisces",
    reading: "A conversation today opens a door. Don’t dodge it."
  },
  { name: "Cancer", start: { m: 6, d: 21 }, end: { m: 7, d: 22 },
    desc: "Protective, caring, and quietly strong. You remember everything—especially vibes.",
    best: "Scorpio", avoid: "Gemini",
    reading: "Take space where you need it. Boundaries are love."
  },
  { name: "Leo", start: { m: 7, d: 23 }, end: { m: 8, d: 22 },
    desc: "Warm, confident, and dramatic in a fun way. You light up rooms without trying.",
    best: "Aries", avoid: "Taurus",
    reading: "Say yes to the thing that scares you a little."
  },
  { name: "Virgo", start: { m: 8, d: 23 }, end: { m: 9, d: 22 },
    desc: "Analytical, focused, and dependable. You fix problems people didn’t know existed.",
    best: "Capricorn", avoid: "Sagittarius",
    reading: "Your attention to detail saves future you."
  },
  { name: "Libra", start: { m: 9, d: 23 }, end: { m: 10, d: 22 },
    desc: "Balanced, charming, and justice-minded. You want peace, but not fake peace.",
    best: "Gemini", avoid: "Cancer",
    reading: "Choose what feels fair—not what feels easy."
  },
  { name: "Scorpio", start: { m: 10, d: 23 }, end: { m: 11, d: 21 },
    desc: "Intense, loyal, and magnetic. You don’t do surface-level anything.",
    best: "Pisces", avoid: "Aquarius",
    reading: "If it’s not honest, it’s not worth it today."
  },
  { name: "Sagittarius", start: { m: 11, d: 22 }, end: { m: 12, d: 21 },
    desc: "Adventurous, blunt, and optimistic. You chase meaning, not comfort.",
    best: "Aries", avoid: "Virgo",
    reading: "Try the new route. It’s where the story is."
  }
];

// ------- Helpers -------
function daysInMonth(month) {
  const thirtyDays = [4, 6, 9, 11];
  if (month === 2) return 29; // allow Feb 29 for simplicity
  return thirtyDays.includes(month) ? 30 : 31;
}


// ------- Main functions -------
function populateDays(month) {
  daySelect.innerHTML = `<option value="" disabled selected>Select day</option>`;
  const maxDay = daysInMonth(month);
  for (let d = 1; d <= maxDay; d++) {
    const opt = document.createElement("option");
    opt.value = d;
    opt.textContent = d;
    daySelect.appendChild(opt);
  }
}

// Check if month/day is in the start-end range (inclusive).
// Handles year wrap-around (e.g., Capricorn).
function isDateInRange(m, d, start, end) {
  const afterStart =
    (m > start.m) || (m === start.m && d >= start.d);

  const beforeEnd =
    (m < end.m) || (m === end.m && d <= end.d);

  if (start.m <= end.m) {
    return afterStart && beforeEnd;
  }
  return afterStart || beforeEnd;
}

function getSign(month, day) {
  return ZODIAC.find(sign =>
    isDateInRange(month, day, sign.start, sign.end)
  );
}

// Set the zodiac sign image based on sign name.
function setSignImage(signName) {
  const filename = signName.toLowerCase() + ".jpg"; // e.g., capricorn.jpg
  signImageEl.src = `images/${filename}`;
  signImageEl.alt = `${signName} zodiac symbol`;
  signImageEl.style.display = "block";
}

// Display the results view with sign info.
function showResults(sign) {
  signNameEl.textContent = sign.name;
  signDescEl.textContent = sign.desc;
  bestMatchEl.textContent = sign.best;
  avoidMatchEl.textContent = sign.avoid;
  dailyReadingEl.textContent = sign.reading;

  setSignImage(sign.name);

  inputView.classList.add("hidden");
  resultsView.classList.remove("hidden");
}

function goBack() {
  resultsView.classList.add("hidden");
  inputView.classList.remove("hidden");
  form.reset();
  daySelect.innerHTML = `<option value="" disabled selected>Select day</option>`;
  signImageEl.src = "";
  signImageEl.alt = "";
  signImageEl.style.display = "none";
}

// ------- Events -------
monthSelect.addEventListener("change", () => {
  const month = Number(monthSelect.value);
  if (!month) return;
  populateDays(month);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const month = Number(monthSelect.value);
  const day = Number(daySelect.value);
  if (!month || !day) return;

  const sign = getSign(month, day);
  if (!sign) return;

  showResults(sign);
});

backBtn.addEventListener("click", goBack);
tryAgainBtn.addEventListener("click", goBack);
