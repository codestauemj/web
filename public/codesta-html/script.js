const eventItems = [
  { title: "Codesta Byte Battle", category: "coding", label: "Coding", date: "15 Nov 2026", description: "A friendly challenge to sharpen logic, speed and problem-solving skills.", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80" },
  { title: "Practical Web Workshop", category: "workshop", label: "Workshop", date: "22 Nov 2026", description: "A hands-on session building for the modern web, from first component to finished page.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80" },
  { title: "DSA Study Sessions", category: "workshop", label: "Workshop", date: "05 Dec 2026", description: "Work through arrays, trees, graphs and dynamic programming with peers.", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80" },
  { title: "AI & Machine Learning Lab", category: "workshop", label: "Workshop", date: "12 Dec 2026", description: "Explore practical machine-learning workflows, models and real use cases.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80" },
  { title: "Campus Hackathon", category: "hackathon", label: "Hackathon", date: "08 Feb 2027", description: "Team up, find a problem worth solving and build a first version together.", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80" },
  { title: "Tech Talks: From Idea to Impact", category: "seminar", label: "Tech talk", date: "15 Feb 2027", description: "Students and mentors share lessons from technology, projects and careers.", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80" },
];

const teamItems = [
  { name: "Ashish Kumar Jha", role: "Lead", team: "Leadership", image: "/team/ashish-kumar-jha.png" },
  { name: "Abhishek Gupta", role: "Lead", team: "Leadership", image: "/team/abhishek-gupta.png" },
  { name: "Abhishek Gupta", role: "Head", team: "Technical Team", image: "/team/abhishek-gupta-technical.png" },
  { name: "Yashasvi Chhaliya", role: "Sub-head", team: "Technical Team", image: "/team/yashasvi-chhaliya.png" },
  { name: "Aman Kumar", role: "Member", team: "Technical Team", image: "/team/aman-kumar.png" },
  { name: "Kritika Sharma", role: "Member", team: "Technical Team", image: "/team/kritika-sharma.png" },
  { name: "Ayush Jaysingh Yadav", role: "Member", team: "Technical Team", image: "/team/ayush-jaysingh-yadav.png" },
  { name: "Ankit Kumar", role: "Member", team: "Technical Team", image: "/team/ankit-kumar.png" },
  { name: "Nishita Rajpurohit", role: "Member", team: "Technical Team", image: "/team/nishita-rajpurohit.png" },
  { name: "Niladari Chandra Saha", role: "Member", team: "Technical Team", image: "/team/niladari-chandra-saha.png" },
  { name: "Tanisha Jangid", role: "Head", team: "Graphic Team", image: "/team/tanisha-jangid.png" },
  { name: "Ansh Khendalwal", role: "Sub-head", team: "Graphic Team", image: "/team/ansh-khendalwal.png" },
  { name: "Devanshu Pareek", role: "Member", team: "Graphic Team", image: "/team/devanshu-pareek.png" },
  { name: "Neeraj Sharma", role: "Member", team: "Graphic Team", image: "/team/neeraj-sharma.png" },
  { name: "Neilkshitij Ray", role: "Member", team: "Graphic Team", image: "/team/neilkshitij-ray.png" },
  { name: "Vinita Sharma", role: "Member", team: "Graphic Team", image: "/team/vinita-sharma.png" },
  { name: "Snehal Panda", role: "Head", team: "Documentation Team", image: "/team/snehal-panda.png" },
  { name: "Harsh Raj", role: "Member", team: "Documentation Team", image: "/team/harsh-raj.png" },
  { name: "Renu Sharma", role: "Member", team: "Documentation Team", image: "/team/renu-sharma.png" },
  { name: "Aman Kumar", role: "Head", team: "Social Media Team", image: "/team/aman-kumar.png" },
  { name: "Bharti Sain", role: "Member", team: "Social Media Team", image: "/team/bharti-sain.png" },
  { name: "Devanshu Pareek", role: "Member", team: "Social Media Team", image: "/team/devanshu-pareek.png" },
  { name: "Saurabh Kumar", role: "Head", team: "Marketing Team", image: "/team/saurabh-kumar.png" },
];

const galleryItems = [
  { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1100&q=80", alt: "Students sharing ideas around a table", category: "events" },
  { src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1100&q=80", alt: "Students working together on laptops", category: "workshops" },
  { src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1100&q=80", alt: "Code on a developer's screen", category: "hackathons" },
  { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1100&q=80", alt: "Team planning a project", category: "team" },
  { src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1100&q=80", alt: "People collaborating at a technology event", category: "events" },
  { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1100&q=80", alt: "Students taking part in a coding event", category: "hackathons" },
  { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=80", alt: "Developer workspace with code on screen", category: "workshops" },
  { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1100&q=80", alt: "Students connecting at a campus event", category: "team" },
];

const eventGrid = document.querySelector("#event-grid");
const teamGrid = document.querySelector("#team-grid");
const galleryGrid = document.querySelector("#gallery-grid");
const lightbox = document.querySelector("#gallery-lightbox");
let activeGallery = [];
let activeImage = 0;

function renderEvents(filter = "all") {
  const visible = eventItems.filter((event) => filter === "all" || event.category === filter);
  eventGrid.innerHTML = visible.map((event) => `
    <article class="event-card">
      <img src="${event.image}" alt="" loading="lazy">
      <div class="event-card-body"><div class="event-card-meta"><span>${event.label}</span><span>${event.date}</span></div>
        <h3>${event.title}</h3><p>${event.description}</p><a href="https://forms.gle/your-google-form-link" target="_blank" rel="noreferrer">Event details <span aria-hidden="true">↗</span></a>
      </div>
    </article>`).join("");
}

function renderTeam() {
  const teams = [...new Set(teamItems.map((member) => member.team))];
  teamGrid.innerHTML = teams.map((team) => {
    const members = teamItems.filter((member) => member.team === team);
    return `
      <section class="team-group" aria-label="${team}">
        <h3>${team}</h3>
        <div class="team-grid">${members.map((member) => `
          <article class="team-card">
            <img src="${member.image || "/team-photo-placeholder.svg"}" alt="Photo placeholder for ${member.name}" loading="lazy">
            <div class="team-card-body"><small>${member.role}</small><h4>${member.name}</h4><p>${member.role}</p></div>
          </article>`).join("")}</div>
      </section>`;
  }).join("");
}

function renderGallery(filter = "all") {
  activeGallery = galleryItems.filter((item) => filter === "all" || item.category === filter);
  galleryGrid.innerHTML = activeGallery.map((item, index) => `
    <button class="gallery-tile" type="button" data-gallery-index="${index}" aria-label="Open image: ${item.alt}"><img src="${item.src}" alt="${item.alt}" loading="lazy"><span>${item.category}</span></button>`).join("");
}

function setupFilters(container, render) {
  container.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    container.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip === button));
    render(button.dataset.filter);
  });
}

function showGalleryImage(index) {
  activeImage = (index + activeGallery.length) % activeGallery.length;
  const item = activeGallery[activeImage];
  lightbox.querySelector("img").src = item.src;
  lightbox.querySelector("img").alt = item.alt;
  lightbox.querySelector("figcaption").textContent = `${item.category.toUpperCase()} · ${activeImage + 1} / ${activeGallery.length}`;
}

renderEvents();
renderTeam();
renderGallery();
setupFilters(document.querySelector("#event-filters"), renderEvents);
setupFilters(document.querySelector("#gallery-filters"), renderGallery);

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isOpen);
});
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

galleryGrid.addEventListener("click", (event) => {
  const tile = event.target.closest("[data-gallery-index]");
  if (!tile) return;
  showGalleryImage(Number(tile.dataset.galleryIndex));
  lightbox.showModal();
});
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showGalleryImage(activeImage - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showGalleryImage(activeImage + 1));
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") showGalleryImage(activeImage - 1);
  if (event.key === "ArrowRight") showGalleryImage(activeImage + 1);
});

const progressBar = document.querySelector("#read-progress-bar");
const backToTop = document.querySelector("#back-to-top");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  backToTop.classList.toggle("is-visible", window.scrollY > 500);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const observer = new IntersectionObserver((entries, currentObserver) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Codesta website message from ${form.get("name")}`);
  const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`);
  document.querySelector("#form-note").textContent = "Opening your email app with the message details...";
  window.location.href = `mailto:codesta.uemj@uem.edu.in?subject=${subject}&body=${body}`;
});

const customCursor = document.querySelector(".custom-cursor");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (finePointer.matches && !reducedMotion.matches) {
  document.documentElement.classList.add("has-custom-cursor");

  document.addEventListener("pointermove", (event) => {
    document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    customCursor.classList.add("is-visible");

    const target = event.target.closest("a, button, input, textarea, select, [data-cursor-label]");
    const label = target?.dataset.cursorLabel || (target?.matches(".gallery-tile") ? "VIEW" : target?.matches("input, textarea, select") ? "WRITE" : target?.matches("button") ? "CLICK" : target ? "OPEN" : "");
    customCursor.classList.toggle("is-active", Boolean(target));
    if (customCursor.dataset.label !== label) {
      customCursor.dataset.label = label;
      customCursor.querySelector(".cursor-label").textContent = label;
    }
  });

  document.documentElement.addEventListener("pointerleave", () => customCursor.classList.remove("is-visible", "is-active"));
}