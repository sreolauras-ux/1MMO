/* 1MMORTAL — community experience controller */
"use strict";

const members = [
  {name:"Esha",role:"CLAN LEADER",game:"Rules of Survival: Reborn",description:"The founder and leader of 1MMORTAL."},
  {name:"Sush1",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO MAIN"},
  {name:"Kenji",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO MAIN"},
  {name:"Five",role:"TEAM CAPTAIN (MAIN)",game:"Rules of Survival: Reborn",description:"1MMO MAIN"},
  {name:"1nsane",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO MAIN"},
  {name:"Cheyy",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO OVERLOAD"},
  {name:"Choso",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO OVERLOAD"},
  {name:"Doss",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO OVERLOAD"},
  {name:"1mport",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO OVERLOAD"},
  {name:"Jstn",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO OVERLOAD"},
  {name:"Baksuuu",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO OVERLOAD"},
  {name:"Kaeseu",role:"MEMBER",game:"Rules of Survival: Reborn",description:"1MMO OVERLOAD"}
];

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
const memberGrid = $("memberGrid");
const memberModal = $("memberModal");
const gallery = $("achievementGallery");
let lastFocusedElement = null;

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

function initials(name) {
  return String(name).replace(/[^a-z0-9]/gi,"").slice(0,2).toUpperCase();
}
function renderMembers() {
  if (!memberGrid) return;
  memberGrid.replaceChildren();
  members.forEach((member,index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "member-card reveal";
    card.dataset.search = [member.name,member.role,member.game,member.description].join(" ").toLowerCase();
    card.setAttribute("aria-label","Open profile for "+member.name);
    const top = document.createElement("div");
    top.className = "member-card-top";
    const number = document.createElement("span");
    number.className = "member-index";
    number.textContent = "OPERATIVE / "+String(index+1).padStart(2,"0");
    const status = document.createElement("span");
    status.className = "member-status";
    status.textContent = "● ACTIVE";
    top.append(number,status);
    const avatar = document.createElement("span");
    avatar.className = "member-avatar";
    avatar.textContent = initials(member.name);
    const name = document.createElement("h3");
    name.textContent = member.name;
    const role = document.createElement("p");
    role.textContent = member.role;
    const game = document.createElement("span");
    game.className = "member-game";
    game.textContent = member.game;
    card.append(top,avatar,name,role,game);
    card.addEventListener("click",() => openMember(member,card));
    memberGrid.append(card);
  });
  const count = String(members.length).padStart(2,"0");
  if ($("memberCount")) $("memberCount").textContent = count;
  if ($("memberTotal")) $("memberTotal").textContent = count;
}
function openMember(member,trigger) {
  if (!memberModal) return;
  lastFocusedElement = trigger || document.activeElement;
  $("modalAvatar").textContent = initials(member.name);
  $("modalName").textContent = member.name;
  $("modalRole").textContent = member.role;
  $("modalDescription").textContent = member.description;
  $("modalGames").textContent = member.game;
  memberModal.classList.add("show");
  memberModal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
  $("closeMember")?.focus();
}
function closeMember() {
  if (!memberModal) return;
  memberModal.classList.remove("show");
  memberModal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
}
$("closeMember")?.addEventListener("click",closeMember);
memberModal?.addEventListener("click",event => {if(event.target===memberModal || event.target.classList.contains("modal-backdrop")) closeMember();});

const memberSearch = $("memberSearch");
if (memberSearch) memberSearch.addEventListener("input",() => {
  const query = memberSearch.value.trim().toLowerCase();
  let visible = 0;
  memberGrid.querySelectorAll(".member-card").forEach(card => {
    const match = !query || card.dataset.search.includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  if ($("memberTotal")) $("memberTotal").textContent = String(visible).padStart(2,"0");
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
    closeMember();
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

renderMembers();
renderHistory();
renderGallery();
initReveal();
revealActiveSection();

/* Cinematic meteor field: idle shower, gravitational pull, energy burst. */
(function initPortal() {
  const intro = $("portalIntro");
  const button = $("enterPortal");
  const canvas = $("meteorField");
  if (!intro || !button || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width=0,height=0,dpr=1,frame=0,mode="idle",started=0,entered=false;
  button.disabled=true;
  button.querySelector("span").textContent="GATE SYNCHRONIZING";
  requestAnimationFrame(()=>intro.classList.add("portal-open"));
  window.setTimeout(()=>{
    if(entered || !intro.isConnected)return;
    intro.classList.add("portal-ready");
    button.disabled=false;
    button.querySelector("span").textContent="ENTER THE NETWORK";
  },reduceMotion?80:2050);
  const meteors=[];
  const colors=["#62d8ff","#9a7bff","#ff79d4","#ffb66b","#fff0a6","#f6fbff","#70ffd8"];
  const rand=(a,b)=>Math.random()*(b-a)+a;
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,1.7);
    width=window.innerWidth;height=window.innerHeight;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function spawn(){
    const edge=Math.floor(Math.random()*4);
    let x,y,angle;
    if(edge===0){x=rand(0,width);y=-25;angle=rand(.55,2.5);}
    else if(edge===1){x=width+25;y=rand(0,height);angle=rand(2,4);}
    else if(edge===2){x=rand(0,width);y=height+25;angle=rand(3.7,5.7);}
    else{x=-25;y=rand(0,height);angle=rand(-.8,.8);}
    const speed=rand(3.5,9.5);
    meteors.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,len:rand(30,105),color:colors[Math.floor(Math.random()*colors.length)],alpha:rand(.5,1),life:0,curve:rand(-.04,.04)});
  }
  function draw(m){
    const speed=Math.max(1,Math.hypot(m.vx,m.vy));
    const tx=m.x-m.vx/speed*m.len,ty=m.y-m.vy/speed*m.len;
    const grad=ctx.createLinearGradient(tx,ty,m.x,m.y);
    grad.addColorStop(0,"rgba(255,255,255,0)");
    grad.addColorStop(.72,m.color+"55");
    grad.addColorStop(1,m.color);
    ctx.globalAlpha=m.alpha;ctx.strokeStyle=grad;ctx.lineWidth=1.25;ctx.lineCap="round";ctx.shadowColor=m.color;ctx.shadowBlur=10;
    ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(m.x,m.y);ctx.stroke();ctx.shadowBlur=0;
  }
  function tick(now){
    if(!intro.isConnected)return;
    ctx.clearRect(0,0,width,height);
    const cx=width/2,cy=height/2,elapsed=mode==="pull"?now-started:0;
    if(mode==="idle" && meteors.length<90){for(let i=0;i<4;i++)if(Math.random()<.62)spawn();}
    if(mode==="pull" && meteors.length<150 && Math.random()<.75)spawn();
    for(let i=meteors.length-1;i>=0;i--){
      const m=meteors[i];
      if(mode==="pull"){
        const dx=cx-m.x,dy=cy-m.y,dist=Math.max(1,Math.hypot(dx,dy));
        const pull=.045+Math.min(.24,elapsed/4200);
        const swirl=m.curve*dist*.025;
        m.vx=(m.vx*.9+dx/dist*(2.1+elapsed/260)-dy/dist*swirl)*1.018;
        m.vy=(m.vy*.9+dy/dist*(2.1+elapsed/260)+dx/dist*swirl)*1.018;
        m.x+=m.vx*(1+pull);m.y+=m.vy*(1+pull);m.len=Math.min(190,m.len+1.1);m.alpha=Math.min(1,m.alpha+.02);
        if(dist<20){meteors.splice(i,1);continue;}
      }else{m.x+=m.vx;m.y+=m.vy;}
      m.life++;draw(m);
      if(m.x<-240||m.x>width+240||m.y<-240||m.y>height+240||m.life>500)meteors.splice(i,1);
    }
    if(mode==="pull"){
      const power=Math.min(1,elapsed/1550),radius=20+power*100;
      const glow=ctx.createRadialGradient(cx,cy,1,cx,cy,radius);
      glow.addColorStop(0,"rgba(255,255,255,"+(.95*power)+")");
      glow.addColorStop(.2,"rgba(107,215,255,"+(.65*power)+")");
      glow.addColorStop(.55,"rgba(125,100,255,"+(.28*power)+")");
      glow.addColorStop(1,"rgba(60,100,255,0)");
      ctx.globalAlpha=1;ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
    if(!document.hidden)frame=requestAnimationFrame(tick);
  }
  function start(){
    if(entered)return;entered=true;mode="pull";started=performance.now();
    button.disabled=true;button.querySelector("span").textContent="COLLAPSING GATE";intro.classList.add("charging");
    if(reduceMotion){
      setTimeout(finish,1200);
    }else{
      setTimeout(()=>{intro.classList.add("burst");},1650);
      setTimeout(finish,2250);
    }
  }
  function finish(){
    intro.remove();
    document.body.classList.remove("portal-active");
    document.querySelectorAll(".section.active .reveal").forEach(el=>el.classList.add("is-visible"));
  }
  resize();
  for(let i=0;i<58;i++)spawn();
  frame=requestAnimationFrame(tick);
  button.addEventListener("click",start);
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){cancelAnimationFrame(frame);}
    else if(intro.isConnected){frame=requestAnimationFrame(tick);}
  });
})();

console.info("1MMORTAL network experience initialized.");
