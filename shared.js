const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);
const $ = (s) => document.querySelector(s);
const SHAPES = ["▲", "◆", "●", "■"];

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function debounce(fn, ms) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

// 1000 points si réponse immédiate, 500 à la dernière seconde, 0 si faux ou trop tard.
function points(q, choice, ms) {
  const limit = q.time * 1000;
  if (choice !== q.correct || ms > limit + 1500) return 0;
  return Math.round(1000 * (1 - Math.min(ms, limit) / limit / 2));
}

// Le score est recalculé à partir des réponses : rien d'autre à stocker.
function leaderboard(players, answers) {
  const m = new Map(players.map((p) => [p.id, { id: p.id, name: p.name, score: 0 }]));
  for (const a of answers) {
    const r = m.get(a.player_id), q = QUIZ.questions[a.q_index];
    if (r && q) r.score += points(q, a.choice, a.ms);
  }
  return [...m.values()].sort((a, b) => b.score - a.score);
}

// Une "slide" est une entrée sans question ni chrono (pause, annonce...).
const isSlide = (q) => q.type === "slide";
const qTotal = () => QUIZ.questions.filter((q) => !isSlide(q)).length;
const qNumber = (i) => QUIZ.questions.slice(0, i + 1).filter((q) => !isSlide(q)).length;

function mediaHtml(q) {
  return q.image ? `<img class="media" src="${esc(q.image)}" alt="">` : "";
}

function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cols = ["#ff4d6d", "#1fb5e6", "#ffc233", "#2ecc71", "#fff7ea"];
  for (let i = 0; i < 70; i++) {
    const e = document.createElement("i");
    e.className = "confetti";
    e.style.cssText = `left:${Math.random() * 100}vw;background:${cols[i % 5]};animation-duration:${2.5 + Math.random() * 2.5}s;animation-delay:${Math.random() * 1.2}s`;
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 7000);
  }
}
