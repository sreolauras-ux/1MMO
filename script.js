/* 1MMORTAL — community experience controller */
"use strict";

const history = [
  {date:"NOVEMBER 1, 2026",title:"THE CREATION",description:"The day 1MMO officially became a clan — the first page of a much bigger story."},
  {date:"NOVEMBER 1, 2026",title:"THE REIGN",description:"The first tournament victory: DOOM Tournament. A milestone that gave the squad a memory to carry forward."},
  {date:"PRESENT DAY",title:"IMMORTALITY",description:"The 1MMO continues to compete, grow, and build a community that reaches beyond a single game."}
];

const achievements = [
  {title:"KERAX TOURNAMENT (2/5)",code:"ARCHIVE 001",mark:"01",tone:"blue"},
  {title:"VOID TOURNAMENT",code:"ARCHIVE 002",mark:"02",tone:"violet"}
];

const $ = id => document.getElementById(id);
const navButtons = Array.from(document.querySelectorAll(".nav-btn"));
const sections = Array.from(document.querySelectorAll(".section"));
const navigation = $("navigation");
const menuToggle = $("menuToggle");
const gallery = $("achievementGallery");

function showSection(sectionId) {
  const target = $(sectionId);
  if (!target || !target.classList.contains("section")) return;
  sections.forEach(section => section.classList.toggle("active", section === target));
  navButtons.forEach(button => button.classList.toggle("active", button.dataset.section === sectionId));
  document.body.classList.remove("nav-open");
  if (menuToggle) menuToggle.setAttribute("aria-expanded","false");
  window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  revealActiveSection();
  if (sectionId === "applications") document.querySelector(".admin-login-panel")?.scrollIntoView({block:"nearest",behavior:"smooth"});
}
window.showSection = showSection;

function revealActiveSection() {
  const active = document.querySelector(".section.active");
  if (!active) return;
  active.querySelectorAll(".reveal").forEach((item,index) => {
    item.style.setProperty("--reveal-delay",Math.min(index*65,390)+"ms");
    item.classList.add("is-visible");
  });
}
navButtons.forEach(button => button.addEventListener("click",() => showSection(button.dataset.section)));
if (menuToggle) menuToggle.addEventListener("click",() => {
  const open = !document.body.classList.contains("nav-open");
  document.body.classList.toggle("nav-open",open);
  menuToggle.setAttribute("aria-expanded",String(open));
});
document.addEventListener("click",event => {
  if (!document.body.classList.contains("nav-open")) return;
  if (event.target.closest(".side-rail") || event.target.closest(".menu-toggle")) return;
  document.body.classList.remove("nav-open");
  if (menuToggle) menuToggle.setAttribute("aria-expanded","false");
});

function renderHistory() {
  const timeline = $("timeline");
  if (!timeline) return;
  timeline.replaceChildren();
  history.forEach((item,index) => {
    const card = document.createElement("article");
    card.className = "timeline-item reveal";
    const date = document.createElement("span");
    date.textContent = item.date;
    const title = document.createElement("h3");
    title.textContent = item.title;
    const description = document.createElement("p");
    description.textContent = item.description;
    card.append(date,title,description);
    timeline.append(card);
  });
}
function makeAchievementArt(item,index) {
  const card = document.createElement("article");
  card.className = "gallery-card reveal";
  card.tabIndex = 0;
  card.setAttribute("role","button");
  card.setAttribute("aria-label","Preview "+item.title);
  const art = document.createElement("div");
  art.className = "gallery-art";
  const code = document.createElement("span");
  code.className = "gallery-code";
  code.textContent = "1MMO / "+item.code;
  const glyph = document.createElement("span");
  glyph.className = "gallery-glyph";
  glyph.textContent = "1M";
  const stamp = document.createElement("span");
  stamp.className = "gallery-stamp";
  stamp.textContent = "HALL OF IMMORTALS";
  art.append(code,glyph,stamp);
  const caption = document.createElement("div");
  caption.className = "gallery-caption";
  const label = document.createElement("strong");
  label.textContent = item.title;
  const mark = document.createElement("span");
  mark.textContent = "↗ "+item.mark;
  caption.append(label,mark);
  card.append(art,caption);
  const preview = () => openAchievementPreview(item,index);
  card.addEventListener("click",preview);
  card.addEventListener("keydown",event => {if(event.key==="Enter"||event.key===" "){event.preventDefault();preview();}});
  return card;
}
function renderGallery() {
  if (!gallery) return;
  gallery.replaceChildren();
  achievements.forEach((item,index) => gallery.append(makeAchievementArt(item,index)));
}
function openAchievementPreview(item,index) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760"><defs><radialGradient id="g"><stop stop-color="#245c9b"/><stop offset=".58" stop-color="#111c3c"/><stop offset="1" stop-color="#050814"/></radialGradient></defs><rect width="1200" height="760" fill="url(#g)"/><circle cx="600" cy="360" r="230" fill="none" stroke="#79d9ff" stroke-opacity=".5" stroke-width="2"/><circle cx="600" cy="360" r="190" fill="none" stroke="#a48aff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="8 12"/><text x="600" y="390" text-anchor="middle" font-family="Arial" font-size="180" font-weight="bold" fill="#d8f4ff">1M</text><text x="600" y="590" text-anchor="middle" font-family="Arial" font-size="34" letter-spacing="8" fill="#b5dcff">'+item.title.replace(/[&<>"]/g,"")+'</text><text x="600" y="650" text-anchor="middle" font-family="Arial" font-size="18" letter-spacing="6" fill="#6c9bc8">1MMORTAL / HALL OF IMMORTALS</text></svg>';
  openGalleryPreview("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg),item.title);
}
function openGalleryPreview(src,title) {
  const lightbox = $("galleryLightbox");
  const image = $("lightboxImage");
  if (!lightbox || !image) return;
  image.src = src;
  image.alt = title;
  $("lightboxCaption").textContent = title;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
window.openGalleryPreview = openGalleryPreview;
function closeGalleryPreview() {
  const lightbox = $("galleryLightbox");
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
  $("lightboxImage")?.removeAttribute("src");
}
$("closeLightbox")?.addEventListener("click",closeGalleryPreview);
$("galleryLightbox")?.addEventListener("click",event => {if(event.target===$("galleryLightbox")) closeGalleryPreview();});

document.addEventListener("keydown",event => {
  if (event.key === "Escape") {
    closeGalleryPreview();
    document.body.classList.remove("nav-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded","false");
  }
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase()==="a") {
    event.preventDefault();
    showSection("applications");
  }
});

function initReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el=>el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.08,rootMargin:"0px 0px -30px 0px"});
  document.querySelectorAll(".section.active .reveal").forEach(el=>observer.observe(el));
  document.querySelectorAll(".section:not(.active) .reveal").forEach(el=>el.classList.add("is-visible"));
}

renderHistory();
renderGallery();
initReveal();
revealActiveSection();

const memberCount = $("memberCount");
if (memberCount && !memberCount.textContent.trim()) memberCount.textContent = "12";
console.info("1MMORTAL network experience initialized.");
