// Mobile navigation
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

menuButton.addEventListener("click", () => {
  const isOpen = !mobileMenu.classList.contains("hidden");
  mobileMenu.classList.toggle("hidden");
  menuButton.setAttribute("aria-expanded", String(!isOpen));
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Weekly class data: [time, class name, coach, duration]
const schedule = {
  Mon: [
    ["06:30", "Forge Strength", "Alex", "50 min"],
    ["12:00", "Engine Room", "Maya", "45 min"],
    ["18:00", "Forge Strength", "Jordan", "50 min"],
    ["19:15", "Mobility Reset", "Maya", "45 min"],
  ],
  Tue: [
    ["07:00", "Engine Room", "Maya", "45 min"],
    ["12:30", "Open Lift", "Alex", "60 min"],
    ["18:30", "Athletic Build", "Jordan", "50 min"],
    ["19:30", "Forge Strength", "Alex", "50 min"],
  ],
  Wed: [
    ["06:30", "Forge Strength", "Jordan", "50 min"],
    ["12:00", "Mobility Reset", "Maya", "45 min"],
    ["17:30", "Engine Room", "Maya", "45 min"],
    ["18:45", "Open Lift", "Alex", "60 min"],
  ],
  Thu: [
    ["07:00", "Athletic Build", "Jordan", "50 min"],
    ["12:30", "Forge Strength", "Alex", "50 min"],
    ["18:00", "Engine Room", "Maya", "45 min"],
    ["19:15", "Mobility Reset", "Maya", "45 min"],
  ],
  Fri: [
    ["06:30", "Forge Strength", "Alex", "50 min"],
    ["12:00", "Engine Room", "Jordan", "45 min"],
    ["17:30", "Open Lift", "Alex", "60 min"],
    ["18:45", "Athletic Build", "Jordan", "50 min"],
  ],
  Sat: [
    ["09:00", "Weekend Team", "Team", "60 min"],
    ["10:30", "Forge Strength", "Alex", "50 min"],
    ["12:00", "Mobility Reset", "Maya", "45 min"],
  ],
  Sun: [
    ["09:00", "Engine Room", "Maya", "45 min"],
    ["10:15", "Open Lift", "Jordan", "60 min"],
    ["12:00", "Mobility Reset", "Maya", "45 min"],
  ],
};

const dayTabs = document.getElementById("dayTabs");
const scheduleRows = document.getElementById("scheduleRows");

// Render the selected day's classes and update the active tab.
function renderDay(day) {
  dayTabs.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.day === day;
    button.className = `shrink-0 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${active ? "bg-acid text-ink" : "border border-white/15 text-white/60 hover:text-white"}`;
    button.setAttribute("aria-selected", String(active));
  });

  scheduleRows.innerHTML = schedule[day]
    .map(
      (item) => `
    <div class="grid grid-cols-[76px_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[110px_1fr_120px_90px]">
      <span class="font-display text-xl text-acid">${item[0]}</span>
      <span class="font-semibold">${item[1]}</span>
      <span class="hidden text-sm text-white/45 sm:block">${item[2]}</span>
      <span class="text-right text-xs text-white/35">${item[3]}</span>
    </div>
  `,
    )
    .join("");
}

Object.keys(schedule).forEach((day, index) => {
  const button = document.createElement("button");
  button.dataset.day = day;
  button.textContent = day;
  button.setAttribute("role", "tab");
  button.addEventListener("click", () => renderDay(day));
  dayTabs.appendChild(button);
  if (index === 0) renderDay(day);
});

// FAQ accordion: keep one answer open at a time.
document.querySelectorAll(".faq-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const item = toggle.closest(".faq-item");
    const wasOpen = item.classList.contains("open");
    document
      .querySelectorAll(".faq-item")
      .forEach((faq) => faq.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
  });
});

// Preselect a membership plan and move the visitor to the trial form.
document.querySelectorAll(".plan-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("plan").value = button.dataset.plan;
    document.getElementById("trial").scrollIntoView({ behavior: "smooth" });
  });
});

// Demo form submission. Connect this handler to a backend for real enquiries.
document.getElementById("trialForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("formMessage").classList.remove("hidden");
  event.target.querySelector('button[type="submit"]').innerHTML =
    "<span>Demo only — not sent</span><span>✓</span>";
});

// Reveal sections as they enter the viewport.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((element) => observer.observe(element));
document.getElementById("year").textContent = new Date().getFullYear();
