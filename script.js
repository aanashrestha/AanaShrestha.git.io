/* Edit your details here. The pages update automatically. */
const cv = {
  name: "Aana Shrestha",
  role: "Bachelor’s student in Kathmandu",
  about: "As a dedicated learner, I have developed keen leadership, organizational, and teamwork skills while contributing to community projects and youth-led initiatives. I am passionate about combining creativity and analytical thinking to make a positive impact.",
  email: "aanashr.888@gmail.com",
  linkedin: "https://www.linkedin.com/in/aana-shrestha",
  location: "Budhanilkantha, Kathmandu",
  skills: ["Leadership", "Teamwork", "Communication", "Problem-solving"],
  languages: ["Nepali", "English"],
  experience: [
    { title: "Volunteer Director", org: "Origami For Good Nepal", when: "June 2025 – present",
      points: ["Contributed to the planning and organization of community service initiatives under the Origami For Good Nepal chapter.",
               "Oversaw volunteer participation and engagement, ensuring smooth operations across workshops and events.",
               "Managed and coordinated volunteers by maintaining records of service hours and issuing official certificates."] },
    { title: "General Member", org: "Interact Club Of Kathmandu", when: "July 2025 – present",
      points: ["Assisted in organizing a community service event by helping secure a venue.",
               "Volunteered at club events and meetings, contributing to smooth coordination and execution."] }
  ],
  education: [
    { place: "Keele University", what: "Bachelor’s studies", when: "2025 – present" },
    { place: "NAMI College", what: "A-levels, Science", when: "2023 – 2025" },
    { place: "Kaasthamandap Vidhyalaya", what: "School", when: "2019 – 2023" }
  ]
};

const list = (items, cls = "") => `<ul class="${cls}">${items.map(i => `<li>${i}</li>`).join("")}</ul>`;

const pages = {
  home: () => `
    <div class="hero">
      <div>
        <h1>${cv.name.replace(" ", "<br>")}</h1>
        <p><strong>${cv.role}</strong><br><span class="typer">I’m a <b id="word">volunteer director</b></span><br>${cv.about}</p>
        <a class="btn" href="#experience">See my experience</a>
      </div>
      <div>
        <button id="bird" type="button" aria-label="Change the paper colour of the origami bird">
          <svg viewBox="0 0 200 180" width="100%" aria-hidden="true" style="fill:var(--fold,var(--plum))">
            <polygon points="70,105 45,15 115,100" opacity=".55"/>
            <polygon points="70,105 130,100 100,150"/>
            <polygon points="90,103 160,25 130,100" opacity=".8"/>
            <polygon points="130,100 190,70 100,150" opacity=".65"/>
            <polygon points="70,105 100,150 35,85" opacity=".9"/>
            <polygon points="35,85 10,100 47,101" style="fill:var(--gold)"/>
          </svg>
        </button>
        <p class="hint">Tap the bird and watch the paper fly.</p>
      </div>
    </div>`,
  experience: () => `
    <h2>Experience</h2>
    <div class="filters">${["All", ...cv.experience.map(e => e.org)].map((o, i) =>
      `<button type="button" data-org="${o}" aria-pressed="${i === 0}">${o}</button>`).join("")}</div>
    ${cv.experience.map(e => `
      <article class="sheet" data-item="${e.org}">
        <h3>${e.title}</h3>
        <p class="when">${e.org}, ${e.when}</p>
        ${list(e.points)}
      </article>`).join("")}`,
  education: () => `
    <h2>Education</h2>
    ${cv.education.map(e => `
      <article class="sheet"><h3>${e.place}</h3><p>${e.what}</p><p class="when">${e.when}</p></article>`).join("")}
    <h2 style="margin-top:2.5rem">Skills</h2><p class="when">Tap a card to unfold it.</p>
    <div class="cards">${cv.skills.map(s => `<button type="button" class="flip" aria-pressed="false">
      <span class="front">${s}</span><span class="back">${stories[s] || s}</span></button>`).join("")}</div>
    <h2>Languages</h2>${list(cv.languages, "chips")}`,
  contact: () => `
    <h2>Contact</h2>
    <div class="sheet">
      <h3>Say hello</h3>
      <p><a href="mailto:${cv.email}">${cv.email}</a> <button type="button" id="copy">Copy email</button></p>
      <p><a href="${cv.linkedin}" target="_blank" rel="noopener">LinkedIn profile</a></p>
      <p class="when">${cv.location}</p>
    </div>
    <p>References are available on request.</p>`
};

const view = document.getElementById("view");

function render() {
  const id = location.hash.slice(1);
  const page = Object.hasOwn(pages, id) ? id : "home";
  view.innerHTML = pages[page]();
  view.style.animation = "none";
  void view.offsetWidth;            // restart the unfold animation
  view.style.animation = "";
  document.querySelectorAll("nav a").forEach(a =>
    a.hash === "#" + page ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  scrollTo(0, 0);
}

const colours = ["var(--plum)", "#d9577a", "#2f8f83", "#3d6fc4"];
let colour = 0;

view.addEventListener("click", async e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.id === "bird") {
    btn.style.setProperty("--fold", colours[++colour % colours.length]);
  } else if (btn.id === "copy") {
    try { await navigator.clipboard.writeText(cv.email); btn.textContent = "Email copied"; }
    catch { btn.textContent = "Select the address to copy"; }
  } else if (btn.dataset.org) {
    const org = btn.dataset.org;
    view.querySelectorAll("[data-org]").forEach(b => b.setAttribute("aria-pressed", b === btn));
    view.querySelectorAll("[data-item]").forEach(a => a.hidden = org !== "All" && a.dataset.item !== org);
  }
});

const themeBtn = document.getElementById("theme");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "Light mode" : "Dark mode";
}
let saved;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.onclick = () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch {}
};

document.getElementById("year").textContent = new Date().getFullYear();
addEventListener("hashchange", render);
render();

/* ---------- The fun bits ---------- */
const stories = {
  "Leadership": "Oversaw volunteers as Volunteer Director.",
  "Teamwork": "Helped run Interact Club events and meetings.",
  "Communication": "Coordinated volunteers for workshops and events.",
  "Problem-solving": "Helped secure a venue for a community event."
};
const words = ["volunteer director", "team player", "problem solver", "dedicated learner"];
let w = 0;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

setInterval(() => {
  const el = document.getElementById("word");
  if (el && !calm) el.textContent = words[++w % words.length];
}, 2200);

function burst(x, y) {
  if (calm) return;
  for (let i = 0; i < 28; i++) {
    const p = document.createElement("i");
    p.className = "confetti";
    p.style.cssText = `left:${x}px;top:${y}px;background:${["#f0ad2e","#d9577a","#2f8f83","#3d6fc4","#9a6fc0"][i % 5]}`;
    document.body.append(p);
    p.animate([
      { transform: "translate(0,0) rotate(0)", opacity: 1 },
      { transform: `translate(${Math.random() * 360 - 180}px, ${Math.random() * 320 - 120}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], { duration: 1100, easing: "cubic-bezier(.2,.7,.4,1)" }).onfinish = () => p.remove();
  }
}

view.addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.id === "bird") burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
  if (btn.classList.contains("flip"))
    btn.setAttribute("aria-pressed", btn.getAttribute("aria-pressed") !== "true");
});

render();
