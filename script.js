// Skill Nexis Web Development — Week 4 Final Project
// A complete website with HTML + CSS + JavaScript:
// theme toggle, typing effect, animated skill bars (IntersectionObserver),
// project filtering, form validation

// --- Theme toggle ---
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.dataset.theme === "dark" ? "light" : "dark";
  html.dataset.theme = next;
  toggle.textContent = next === "dark" ? "☀️" : "🌙";
});

// --- Typing effect ---
const roles = ["web apps.", "hackathon platforms.", "APIs with Python.", "student communities."];
const typed = document.getElementById("typed");
let roleIdx = 0, charIdx = 0, deleting = false;
function typeLoop() {
  const word = roles[roleIdx];
  typed.textContent = word.slice(0, charIdx);
  if (!deleting && charIdx < word.length) { charIdx++; setTimeout(typeLoop, 70); }
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1400); }
  else if (charIdx > 0) { charIdx--; setTimeout(typeLoop, 35); }
  else { deleting = false; roleIdx = (roleIdx + 1) % roles.length; setTimeout(typeLoop, 300); }
}
typeLoop();

// --- Skills with animated bars ---
const skills = [
  { name: "HTML", level: 90 }, { name: "CSS", level: 85 },
  { name: "JavaScript", level: 80 }, { name: "Python", level: 85 },
  { name: "Flask / REST APIs", level: 75 }, { name: "Google Cloud", level: 70 },
];
document.getElementById("skill-bars").innerHTML = skills.map((s) => `
  <div class="skill">
    <div class="skill-head"><span>${s.name}</span><span>${s.level}%</span></div>
    <div class="skill-track"><div class="skill-fill" data-level="${s.level}"></div></div>
  </div>`).join("");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.level + "%";
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll(".skill-fill").forEach((el) => observer.observe(el));

// --- Projects with filter ---
const projects = [
  { title: "HackathonRivals", cat: "web", desc: "Student hackathon community platform.", link: "https://hackathonrivals.in", label: "hackathonrivals.in" },
  { title: "clude", cat: "api", desc: "AI chat app live on Vercel.", link: "https://clude-abhi-f4ad.vercel.app", label: "clude-abhi-f4ad.vercel.app" },
  { title: "GitHub Profile Finder", cat: "api", desc: "JavaScript + GitHub REST API search app (Week 3).", link: "https://abhiyadavj2006-del.github.io/skillnexis-web-dev-week3/", label: "Live demo" },
  { title: "NoticeSetu", cat: "web", desc: "Notice management project from Rack It Up 2026.", link: "https://github.com/abhiyadavj2006-del/noticesetu", label: "GitHub repo" },
];
const grid = document.getElementById("project-grid");
function renderProjects(filter = "all") {
  grid.innerHTML = projects
    .filter((p) => filter === "all" || p.cat === filter)
    .map((p) => `
      <article class="card">
        <h3>${p.title}</h3><p>${p.desc}</p>
        <a href="${p.link}" target="_blank" rel="noopener">${p.label}</a>
      </article>`).join("");
}
renderProjects();
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// --- Contact form validation ---
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cf-name").value.trim();
  const email = document.getElementById("cf-email").value.trim();
  const message = document.getElementById("cf-message").value.trim();
  const status = document.getElementById("cf-status");
  if (!name || !message) { status.textContent = "Please fill name and message."; status.style.color = "#f87171"; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = "Please enter a valid email."; status.style.color = "#f87171"; return; }
  status.textContent = `Thanks ${name}! Your message has been noted.`;
  status.style.color = "#4ade80";
  e.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
