// หน้ารายการการ์ด: กรองตามเกม (ยูกิ / วันพีซ) + ค้นหา
const params = new URLSearchParams(location.search);
let currentGame = GAMES[params.get("game")] ? params.get("game") : "all";
let query = "";

const sectionsEl = document.getElementById("sections");
const countEl = document.getElementById("count");
const titleEl = document.getElementById("page-title");

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function cardHtml(c) {
  const img = c.image
    ? `<img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.name)}" loading="lazy" />`
    : `<span>ไม่มีรูป</span>`;
  return `
    <article class="card ${c.game}">
      <div class="card-img">${img}</div>
      <div class="card-body">
        <h3 class="card-name">${escapeHtml(c.name)}</h3>
        <div class="card-meta"><span>${escapeHtml(c.set)}</span><span>x${c.qty}</span></div>
        <span class="badge">${escapeHtml(c.type)} · ${escapeHtml(c.rarity)}</span>
      </div>
    </article>`;
}

function render() {
  const q = query.trim().toLowerCase();
  const games = currentGame === "all" ? Object.keys(GAMES) : [currentGame];
  let shown = 0;

  sectionsEl.innerHTML = games.map((g) => {
    const list = CARDS.filter((c) => c.game === g &&
      (!q || c.name.toLowerCase().includes(q) || c.set.toLowerCase().includes(q)))
      .sort((a, b) => a.set.localeCompare(b.set, undefined, { numeric: true })); // เรียงตามรหัสการ์ด
    shown += list.length;
    return `
      <section class="game-section ${g}">
        <h2>${GAMES[g].label} <span class="count">(${list.length})</span></h2>
        ${list.length
          ? `<div class="grid">${list.map(cardHtml).join("")}</div>`
          : `<p class="empty">ไม่พบการ์ด</p>`}
      </section>`;
  }).join("");

  countEl.textContent = `แสดง ${shown} แบบ`;
  const PAGE_NAMES = { all: "Cardlist", yugioh: "Yugioh!", onepiece: "Onepiece" };
  titleEl.textContent = PAGE_NAMES[currentGame];
  document.title = `Top's Card Collection — ${PAGE_NAMES[currentGame]}`;

  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.game === currentGame));
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === currentGame));
}

document.querySelectorAll(".tab").forEach((t) =>
  t.addEventListener("click", () => {
    currentGame = t.dataset.game;
    const url = currentGame === "all" ? "cards.html" : `cards.html?game=${currentGame}`;
    history.replaceState(null, "", url);
    render();
  })
);

document.getElementById("search").addEventListener("input", (e) => {
  query = e.target.value;
  render();
});

render();
