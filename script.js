/* =========================================================
   Portfolio script for Nija.R  (plain JavaScript, no libraries)
   PART 1: YOUR DATA  -> edit the lists below to customise the site
   PART 2: CODE       -> builds the page and adds interactivity
   ========================================================= */

/* ================= PART 1: YOUR DATA ================= */

// Words that the hero typing animation cycles through
const TYPING_WORDS = ["Learning to code", "Building small projects", "Curious about technology"];

// Education timeline
const EDUCATION = [
  { when: "2026 – 2029 (expected)", title: "Bachelor of Computer Applications (BCA), First Year", text: "Jain University, Kochi" },
  { when: "Previous qualification", title: "Higher Secondary (Class 12)", text: "EDIT: your school, board and year" }
];

// Skills (level is 0-100; keep it honest, you are a beginner and that is fine)
const DEFAULT_SKILLS = {
  "Programming languages": [["C", 40], ["Python", 40], ["Java", 20], ["JavaScript", 30]],
  "Web development": [["HTML", 50], ["CSS", 40], ["JavaScript (web)", 30]],
  "CS fundamentals": [["Data Structures and Algorithms", 15], ["Object-Oriented Programming", 20], ["Database Management Systems", 15], ["Computer Networks", 10], ["Operating Systems", 10]],
  "Tools and platforms": [["Git and GitHub", 25], ["VS Code", 50], ["MySQL", 20], ["Linux basics", 15]]
};

// Achievements. Everything marked sample:true shows a "Sample" badge.
// When you have a real achievement: set sample:false, fill in the details,
// and add proof (image path) and link (URL).
const ACHIEVEMENTS = [
  { category: "Academic", title: "Academic achievement", desc: "Describe a real result, e.g. a good semester score, subject topper or department recognition.", date: "Academic year 2026-27", proof: "", link: "", sample: true },
  { category: "Programming", title: "Coding practice on HackerRank", desc: "Add how many problems you solved or which challenge you completed.", date: "Month Year", proof: "", link: "", sample: true },
  { category: "Projects", title: "Personal portfolio website", desc: "This website is a real project. Update the date and link to your live version.", date: "Month Year", proof: "", link: "", sample: true },
  { category: "Technical events", title: "Hackathon or workshop participation", desc: "Name the event, the organiser and what you did there.", date: "Month Year", proof: "", link: "", sample: true },
  { category: "Learning", title: "Online course completed", desc: "Add the course name and platform, e.g. NPTEL, Coursera or freeCodeCamp.", date: "Month Year", proof: "", link: "", sample: true },
  { category: "Leadership", title: "College tech event volunteering", desc: "Describe your role in a club, event or peer-learning session.", date: "Month Year", proof: "", link: "", sample: true }
];

// Projects (icon is just an emoji used as a preview placeholder)
const PROJECTS = [
  { title: "Personal Portfolio Website", icon: "🌐", tech: ["HTML", "CSS", "JavaScript"], desc: "The site you are looking at.", more: "Shows what I learned about layouts, responsive design and DOM scripting.", github: "https://github.com/your-username/portfolio", demo: "#home" },
  { title: "Simple Calculator", icon: "🧮", tech: ["HTML", "CSS", "JavaScript"], desc: "A calculator for basic arithmetic.", more: "Practises event handling and functions.", github: "https://github.com/your-username/calculator", demo: "" },
  { title: "Student Record Management System", icon: "🎓", tech: ["Python"], desc: "Add, view, search and delete student records.", more: "Practises lists, dictionaries, functions and file handling.", github: "https://github.com/your-username/student-records", demo: "" },
  { title: "To-Do List App", icon: "✅", tech: ["JavaScript"], desc: "Add, complete and remove tasks.", more: "Practises arrays, DOM updates and localStorage.", github: "https://github.com/your-username/todo", demo: "" },
  { title: "Library Management System", icon: "📚", tech: ["Python", "MySQL"], desc: "Track books, members and borrowing.", more: "First database-driven project: tables, queries and joins.", github: "https://github.com/your-username/library", demo: "" },
  { title: "Number Guessing Game", icon: "🎯", tech: ["Python"], desc: "Guess the secret number with hints.", more: "Practises loops, conditions and random numbers.", github: "https://github.com/your-username/guessing-game", demo: "" },
  { title: "Tic-Tac-Toe Game", icon: "❌", tech: ["HTML", "CSS", "JavaScript"], desc: "Two-player game in the browser.", more: "Practises game logic, arrays and win checking.", github: "https://github.com/your-username/tic-tac-toe", demo: "" }
];

// Certificates (placeholders). image: path like "images/python-cert.jpg"
const CERTS = [
  { title: "Programming Certificate (sample)", org: "Issuer name", date: "Month Year", image: "", link: "" },
  { title: "Python Certification (sample)", org: "Issuer name", date: "Month Year", image: "", link: "" },
  { title: "Web Development Certificate (sample)", org: "Issuer name", date: "Month Year", image: "", link: "" },
  { title: "Database Certificate (sample)", org: "Issuer name", date: "Month Year", image: "", link: "" },
  { title: "Technical Workshop Certificate (sample)", org: "Organiser name", date: "Month Year", image: "", link: "" },
  { title: "Online Course Completion (sample)", org: "Platform name", date: "Month Year", image: "", link: "" }
];

// Workshops and activities timeline (all samples: replace with real ones)
const ACTIVITIES = [
  { when: "Month Year", title: "College workshop (sample)", text: "Name the workshop and what you learned." },
  { when: "Month Year", title: "Technical seminar (sample)", text: "Topic and speaker." },
  { when: "Month Year", title: "Hackathon or coding bootcamp (sample)", text: "Your role and what your team built." },
  { when: "Month Year", title: "Tech fest or department activity (sample)", text: "What you took part in." },
  { when: "Month Year", title: "Volunteering or peer-learning session (sample)", text: "How you helped others learn." }
];

/* ================= PART 2: CODE ================= */

// Small helper so we write less: $("#id") finds one element
const $ = (selector) => document.querySelector(selector);

// Safe wrappers: some browsers block localStorage on local files
function saveData(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
function loadData(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }

// ---------- Build the page from the data lists ----------
function renderTimeline(list, target) {
  target.innerHTML = list.map(i =>
    `<li class="reveal"><span class="when">${i.when}</span><h4>${i.title}</h4><p>${i.text}</p></li>`).join("");
}

// Achievements with category filter buttons
function renderAchievements(filter) {
  const items = filter === "All" ? ACHIEVEMENTS : ACHIEVEMENTS.filter(a => a.category === filter);
  $("#achGrid").innerHTML = items.map(a => `
    <article class="ach-card reveal visible">
      <div class="ach-proof" ${a.proof ? `style="background:url('${a.proof}') center/cover"` : ""}>${a.proof ? "" : "Certificate or proof image placeholder"}</div>
      <div class="ach-body">
        <div class="ach-meta"><span class="tag">${a.category}</span>${a.sample ? '<span class="tag sample">Sample</span>' : ""}</div>
        <h3>${a.title}</h3>
        <p>${a.desc}</p>
        <div class="ach-meta"><span>${a.date}</span>${a.link ? `<a href="${a.link}" target="_blank" rel="noopener">View link</a>` : ""}</div>
      </div>
    </article>`).join("");
}
function setupFilters() {
  const cats = ["All", ...new Set(ACHIEVEMENTS.map(a => a.category))];
  const box = $("#achFilters");
  box.innerHTML = cats.map((c, i) => `<button class="filter ${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
  box.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    box.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderAchievements(btn.dataset.cat);
  });
}

// Projects: click a card to open or close its extra details
function renderProjects() {
  $("#projectGrid").innerHTML = PROJECTS.map(p => `
    <article class="card project-card reveal" tabindex="0" aria-expanded="false">
      <div class="card-img" role="img" aria-label="Preview placeholder for ${p.title}">${p.icon}</div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-more">${p.more}</div>
        <div class="chips">${p.tech.map(t => `<span class="chip">${t}</span>`).join("")}</div>
        <div class="card-actions">
          <a class="btn btn-outline btn-small" href="${p.github}" target="_blank" rel="noopener">GitHub</a>
          ${p.demo ? `<a class="btn btn-primary btn-small" href="${p.demo}">Live Demo</a>`
                   : `<button class="btn btn-primary btn-small" data-soon>Live Demo</button>`}
        </div>
      </div>
    </article>`).join("");

  document.querySelectorAll(".project-card").forEach(card => {
    const toggle = () => { card.classList.toggle("open"); card.setAttribute("aria-expanded", card.classList.contains("open")); };
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-soon]")) { alert("This demo isn't published yet. Add your link in script.js."); return; }
      if (e.target.closest("a")) return; // let normal links work
      toggle();
    });
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target === card) toggle(); });
  });
}

// Certificates + preview window
function renderCerts() {
  $("#certGrid").innerHTML = CERTS.map((c, i) => `
    <article class="card reveal">
      <div class="card-img" role="img" aria-label="Certificate placeholder">🏅</div>
      <div class="card-body">
        <h3>${c.title}</h3>
        <p class="cert-meta">${c.org} · ${c.date}</p>
        <div class="card-actions"><button class="btn btn-primary btn-small" data-cert="${i}">View Certificate</button></div>
      </div>
    </article>`).join("");
  $("#certGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cert]");
    if (btn) openModal(CERTS[btn.dataset.cert]);
  });
}
function openModal(c) {
  $("#modalTitle").textContent = c.title;
  $("#modalMeta").textContent = `${c.org} · ${c.date}`;
  const img = $("#modalImg");
  img.style.backgroundImage = c.image ? `url('${c.image}')` : "none";
  img.textContent = c.image ? "" : "Certificate image placeholder";
  $("#modal").hidden = false;
  $("#modalClose").focus();
}
function closeModal() { $("#modal").hidden = true; }
$("#modalClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ---------- Editable skills ----------
let skills = loadData("skills") || JSON.parse(JSON.stringify(DEFAULT_SKILLS));

function renderSkills() {
  $("#skillsGrid").innerHTML = Object.entries(skills).map(([group, list]) => `
    <div class="skill-card reveal visible">
      <h3>${group}</h3>
      ${list.map(([name, level], i) => `
        <div class="skill-row">
          <div class="skill-top"><span>${name}</span>
            <button class="skill-remove" data-group="${group}" data-i="${i}" aria-label="Remove ${name}">✕</button></div>
          <div class="bar"><i style="width:${level}%"></i></div>
          <input type="range" min="0" max="100" value="${level}" data-group="${group}" data-i="${i}" aria-label="${name} level">
        </div>`).join("") || "<p class='cert-meta'>No skills here yet.</p>"}
    </div>`).join("");
  $("#newSkillGroup").innerHTML = Object.keys(skills).map(g => `<option>${g}</option>`).join("");
}
$("#skillsGrid").addEventListener("click", (e) => {      // remove a skill
  const btn = e.target.closest(".skill-remove");
  if (!btn) return;
  skills[btn.dataset.group].splice(btn.dataset.i, 1);
  saveData("skills", skills); renderSkills();
});
$("#skillsGrid").addEventListener("input", (e) => {      // change a level
  if (e.target.type !== "range") return;
  skills[e.target.dataset.group][e.target.dataset.i][1] = Number(e.target.value);
  e.target.previousElementSibling.firstElementChild.style.width = e.target.value + "%";
  saveData("skills", skills);
});
$("#addSkillForm").addEventListener("submit", (e) => {   // add a skill
  e.preventDefault();
  const name = $("#newSkillName").value.trim();
  if (!name) return;
  skills[$("#newSkillGroup").value].push([name, 10]);
  saveData("skills", skills); renderSkills();
  $("#newSkillName").value = "";
});
$("#resetSkills").addEventListener("click", () => {
  skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
  saveData("skills", skills); renderSkills();
});

// ---------- Navigation: hamburger, smooth close, active link ----------
const navToggle = $("#navToggle"), navLinks = $("#navLinks");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
});
navLinks.addEventListener("click", (e) => {               // close menu after tapping a link
  if (e.target.tagName === "A") { navLinks.classList.remove("open"); navToggle.classList.remove("open"); }
});
// (Smooth scrolling itself is done by "scroll-behavior: smooth" in the CSS)

function updateActiveLink() {
  let current = "home";
  document.querySelectorAll("main section[id]").forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}

// ---------- Scrolling technologies strip ----------
// Builds one list of skill names, then repeats it so the loop looks endless
function renderMarquee() {
  const names = Object.values(skills).flat().map(s => s[0]);
  const once = names.map(n => `<span>${n}</span>`).join("");
  $("#marqueeTrack").innerHTML = once + once;   // twice = seamless loop
}

// ---------- Back-to-top button ----------
const toTop = $("#toTop");
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => { toTop.classList.toggle("show", window.scrollY > 500); updateActiveLink(); });

// ---------- Dark / light mode ----------
const themeBtn = $("#themeToggle");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "🌙" : "☀️";
  saveData("theme", theme);
}
themeBtn.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
setTheme(loadData("theme") || "dark");

// ---------- Typing animation ----------
let wordIndex = 0, charIndex = 0, deleting = false;
function type() {
  const word = TYPING_WORDS[wordIndex];
  charIndex += deleting ? -1 : 1;
  $("#typing").textContent = word.slice(0, charIndex);
  let delay = deleting ? 40 : 90;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % TYPING_WORDS.length; delay = 400; }
  setTimeout(type, delay);
}

// ---------- Scroll reveal ----------
function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); observer.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => observer.observe(el));
}

// ---------- Contact form validation ----------
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = [
    ["cName", "eName", v => v.length >= 2, "Enter your name (at least 2 letters)."],
    ["cEmail", "eEmail", v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email address."],
    ["cSubject", "eSubject", v => v.length >= 3, "Enter a subject."],
    ["cMessage", "eMessage", v => v.length >= 10, "Write a message of at least 10 characters."]
  ];
  let allGood = true;
  fields.forEach(([id, errId, test, msg]) => {
    const input = $("#" + id), ok = test(input.value.trim());
    input.classList.toggle("invalid", !ok);
    $("#" + errId).textContent = ok ? "" : msg;
    if (!ok) allGood = false;
  });
  if (!allGood) return;
  // No server here, so open the visitor's email app with the message filled in
  const to = $("#contactEmail").textContent;
  const body = `${$("#cMessage").value.trim()}\n\nFrom: ${$("#cName").value.trim()} (${$("#cEmail").value.trim()})`;
  window.location.href = `mailto:${to}?subject=${encodeURIComponent($("#cSubject").value.trim())}&body=${encodeURIComponent(body)}`;
  $("#formNote").textContent = "Your email app should open with the message ready to send.";
});

// ---------- Start everything ----------
$("#year").textContent = new Date().getFullYear();
renderTimeline(EDUCATION, $("#educationTimeline"));
renderTimeline(ACTIVITIES, $("#activityTimeline"));
setupFilters(); renderAchievements("All");
renderProjects(); renderCerts(); renderSkills();
renderMarquee(); setupReveal(); updateActiveLink(); type();
