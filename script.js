const toast = document.querySelector("#toast");
const searchInput = document.querySelector("#course-search");
const courseCards = [...document.querySelectorAll(".course-card")];
const emptyState = document.querySelector("#empty-state");
const sidebar = document.querySelector("#sidebar");
const overlay = document.querySelector("#overlay");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function setView(view, label) {
  document.body.dataset.view = view;
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });
  const titles = {
    dashboard: ["Overview", "Good morning, Amaya", "Ready to make something meaningful with maps?"],
    courses: ["My courses", "Your learning, at your pace", "Pick up a course and keep building your geospatial skills."],
    calendar: ["Calendar", "Your learning calendar", "See what’s coming up at GISPIN Academy."],
    assignments: ["Assignments", "Your upcoming tasks", "A little progress each day adds up."],
    resources: ["Resources", "Your learning library", "Tools and references for your next discovery."],
    messages: ["Messages", "Stay connected", "Your learning community is right here."],
    help: ["Help center", "How can we help?", "Find guidance for your learning journey."]
  };
  const [crumb, title, subtitle] = titles[view] || titles.dashboard;
  document.querySelector("#breadcrumb-current").textContent = label || crumb;
  document.querySelector("#page-title").textContent = title;
  document.querySelector("#page-subtitle").textContent = subtitle;
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
}

document.querySelectorAll('[data-view]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setView(link.dataset.view, link.dataset.view === "dashboard" ? "Overview" : undefined);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  courseCards.forEach((card) => {
    const matches = !query || `${card.dataset.search} ${card.innerText}`.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  emptyState.hidden = visible !== 0;
  if (query) setView("courses", "Search results");
  else setView("dashboard", "Overview");
});

document.querySelector("#explore-button").addEventListener("click", () => {
  setView("courses");
  document.querySelector("#my-courses").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".course-action").forEach((button) => {
  button.addEventListener("click", () => showToast(`Opening “${button.dataset.course}” — your next lesson is ready.`));
});

document.querySelector("#continue-learning").addEventListener("click", () => {
  showToast("Welcome back! Continuing QGIS Essentials: Map styling and layers.");
});

document.querySelector("#notifications").addEventListener("click", () => {
  showToast("You’re all caught up. Your next assignment is due tomorrow.");
});

document.querySelector("#profile-button").addEventListener("click", () => {
  showToast("Signed in as Amaya Kumari · Student account");
});

document.querySelector(".top-avatar").addEventListener("click", () => {
  showToast("Signed in as Amaya Kumari · Student account");
});

document.querySelector("#message-mentor").addEventListener("click", () => {
  setView("messages");
  showToast("Your mentor, Dr. Dilan Senanayake, is ready to help.");
});

document.querySelector("#calendar-button").addEventListener("click", () => setView("calendar"));

document.querySelector("#menu-button").addEventListener("click", () => {
  sidebar.classList.add("open");
  overlay.classList.add("show");
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
    searchInput.blur();
  }
});

const today = new Date();
document.querySelector("#today-date").textContent = new Intl.DateTimeFormat("en", {
  weekday: "long", month: "long", day: "numeric", year: "numeric"
}).format(today).toUpperCase();

const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const friday = new Date(today);
friday.setDate(today.getDate() + ((5 - today.getDay() + 7) % 7 || 7));
const dateDay = (date) => new Intl.DateTimeFormat("en", { day: "numeric" }).format(date);
const dateMonth = (date) => new Intl.DateTimeFormat("en", { month: "short" }).format(date).toUpperCase();
document.querySelectorAll(".session-date b")[0].textContent = dateDay(tomorrow);
document.querySelectorAll(".session-date small")[0].textContent = dateMonth(tomorrow);
document.querySelectorAll(".session-date b")[1].textContent = dateDay(friday);
document.querySelectorAll(".session-date small")[1].textContent = dateMonth(friday);
document.querySelectorAll(".session-detail span")[0].innerHTML = `◷ &nbsp;Tomorrow · 6:00 PM`;
document.querySelectorAll(".session-detail span")[1].innerHTML = `◷ &nbsp;${new Intl.DateTimeFormat("en", { weekday: "long" }).format(friday)} · 4:30 PM`;
document.querySelectorAll(".due-date")[0].innerHTML = `<i></i> Due tomorrow, 11:59 PM`;
document.querySelectorAll(".due-date")[1].innerHTML = `<i></i> Due ${new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4))}, 11:59 PM`;
