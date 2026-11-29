
// ========================================
// 1MMORTAL WEBSITE - VERSION 2.0
// ========================================


// ----------------------------------------
// CLAN DATA
// EDIT THESE DETAILS WITH YOUR REAL DATA
// ----------------------------------------

const members = [
    {
        name: "Esha",
        role: "CLAN LEADER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/esha.webp",
        description: "The founder and leader of 1MMORTAL."
    },
    {
        name: "Sush1",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/sushi.webp",
        description: "1MMO MAIN"
    },
    {
        name: "Kenji",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/kenji.webp",
        description: "1MMO MAIN"
    },
    {
        name: "Five",
        role: "TEAM CAPTAIN (MAIN)",
        game: "Rules of Survival: Reborn",
        image: "assets/members/five.webp",
        description: "1MMO MAIN"
    },
    {
        name: "1nsane",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/insane.webp",
        description: "1MMO MAIN"
    },
    {
        name: "Cheyy",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/chey.webp",
        description: "1MMO OVERLOAD"
    },
    {
        name: "Choso",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/choso.webp",
        description: "1MMO OVERLOAD"
    },
    {
        name: "Doss",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/doss.webp",
        description: "1MMO OVERLOAD"
    },
    {
        name: "1mport",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/import.webp",
        description: "1MMO OVERLOAD"
    },
    {
        name: "Jstn",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/jstn.webp",
        description: "1MMO OVERLOAD"
    },
    {
        name: "Baksuuu",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/baks.webp",
        description: "1MMO OVERLOAD"
    },
    {
        name: "Kaeseu",
        role: "MEMBER",
        game: "Rules of Survival: Reborn",
        image: "assets/members/kae.webp",
        description: "1MMO OVERLOAD"
    },

];

const history = [
    {
        date: "NOVEMBER 1, 2026",
        title: "THE CREATION",
        description: "NOV. 1, 2026 WHEN THE 1MMO OFFICIALLY BECOMES A CLAN"
    },
    {
        date: "NOVEMBER 1, 2026",
        title: "THE REIGN",
        description: "FIRST TOURNAMENT WIN (DOOM TOURNAMENT)"
    },
    {
        date: "PRESENT",
        title: "IMMORTALITY",
        description: "THE 1MMO CONTINUES TO FIGHT AND DESTROY OTHER CLANS"
    },
    
];

const achievements = [
    {
        title: "KERAX TOURNAMENT (2/5)",
        image: "assets/achievements/win.png"
    },
    {
        title: "VOID TOURNAMENT",
        image: "assets/achievements/image-28.png"
    }
];


// ----------------------------------------
// NAVIGATION
// ----------------------------------------

const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".section");
const navigation = document.getElementById("navigation");

function showSection(sectionId) {

    const target = document.getElementById(sectionId);

    if (!target) return;

    sections.forEach(section => {
        section.classList.remove("active");
    });

    navButtons.forEach(button => {
        button.classList.remove("active");
    });

    target.classList.add("active");

    const activeButton = document.querySelector(
        `.nav-btn[data-section="${sectionId}"]`
    );

    if (activeButton) {
        activeButton.classList.add("active");
    }

    navigation.classList.remove("show");
    document.body.classList.remove("nav-open");
    const menuButton = document.getElementById("menuToggle");
    if (menuButton) menuButton.setAttribute("aria-expanded", "false");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Start animations for the selected section
    requestAnimationFrame(() => {
        animateSection(sectionId);
    });
}

// Keep compatibility with the existing inline onclick attributes in index.html.
window.showSection = showSection;

// =====================================
// GSAP SECTION ANIMATIONS
// =====================================

function animateSection(sectionId) {

    if (!window.gsap || !window.ScrollTrigger) {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const section = document.getElementById(sectionId);

    if (!section) return;

    // Remove previous section's scroll triggers
    ScrollTrigger.getAll().forEach(trigger => {
        trigger.kill();
    });

    // Find elements that should animate
    const elements = section.querySelectorAll(
        ".section-heading, " +
        ".glass-card, " +
        ".member-card, " +
        ".timeline-item, " +
        ".gallery-card, " +
        ".tryout-info, " +
        ".tryout-form"
    );

    // Reveal elements without hiding the page first. This fail-open approach
    // prevents blank sections on phones if ScrollTrigger refreshes a frame late.
    elements.forEach(element => {
        gsap.fromTo(element,
            { autoAlpha: 0, y: 28 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.72,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: {
                    trigger: element,
                    start: "top 92%",
                    toggleActions: "play none none none"
                }
            }
        );
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());

    // Special homepage animation
    if (sectionId === "home") {

        const heroContent = section.querySelector(".hero-content");
        const heroEmblem = section.querySelector(".hero-emblem");

        gsap.fromTo(heroContent,

            {
                autoAlpha: 0,
                x: -60
            },

            {
                autoAlpha: 1,
                x: 0,
                duration: 1.2,
                ease: "power3.out"
            }

        );

        gsap.fromTo(heroEmblem,

            {
                autoAlpha: 0,
                scale: 0.7,
                rotation: -15
            },

            {
                autoAlpha: 1,
                scale: 1,
                rotation: 0,
                duration: 1.4,
                ease: "back.out(1.5)"
            }

        );

    }

    ScrollTrigger.refresh();
}

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        showSection(button.dataset.section);
    });
});

document.getElementById("menuToggle")
    .addEventListener("click", () => {
        navigation.classList.toggle("show");
        document.body.classList.toggle("nav-open", navigation.classList.contains("show"));
        document.getElementById("menuToggle").setAttribute("aria-expanded", String(navigation.classList.contains("show")));
    });


// ----------------------------------------
// MEMBER PROFILES
// ----------------------------------------

const memberGrid = document.getElementById("memberGrid");
const memberModal = document.getElementById("memberModal");

function renderMembers() {

    memberGrid.innerHTML = "";

    members.forEach((member, index) => {

        const card = document.createElement("article");

        card.className = "member-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", "View " + member.name);

        const img = document.createElement("img");
        img.className = "member-photo";
        img.src = member.image;
        img.alt = member.name;

        img.onerror = () => {
            img.onerror = null;
            img.src = "data:image/svg+xml," +
                encodeURIComponent(
                    `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150">
                    <rect width="100%" height="100%" fill="#252032"/>
                    <text x="50%" y="55%" text-anchor="middle"
                    font-size="50" fill="#a78bfa"
                    font-family="Arial">1M</text></svg>`
                );
        };

        const name = document.createElement("h3");
        name.textContent = member.name;

        const role = document.createElement("p");
        role.textContent = member.role;

        const game = document.createElement("span");
        game.className = "member-game";
        game.textContent = member.game;

        card.append(img, name, role, game);

        card.addEventListener("click", () => {
            openMember(index);
        });

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openMember(index);
            }
        });

        memberGrid.appendChild(card);
    });

    document.getElementById("memberCount").textContent =
        String(members.length).padStart(2, "0");
    const total = document.getElementById("memberTotal");
    if (total) total.textContent = String(members.length).padStart(2, "0");
}

function openMember(index) {

    const member = members[index];

    const avatar = document.getElementById("modalAvatar");

    avatar.replaceChildren();

    if (member.image) {
        const image = document.createElement("img");
        image.src = member.image;
        image.alt = member.name;

        image.onerror = () => {
            avatar.textContent = member.name.substring(0, 2);
        };

        avatar.appendChild(image);
    } else {
        avatar.textContent = member.name.substring(0, 2);
    }

    document.getElementById("modalName").textContent =
        member.name;

    document.getElementById("modalRole").textContent =
        member.role;

    document.getElementById("modalDescription").textContent =
        member.description;

    document.getElementById("modalGames").textContent =
        "GAMES: " + member.game;

    memberModal.classList.add("show");
}

function closeMember() {
    memberModal.classList.remove("show");
}

document.getElementById("closeMember")
    .addEventListener("click", closeMember);

memberModal.addEventListener("click", event => {
    if (event.target === memberModal) {
        closeMember();
    }
});


// ----------------------------------------
// HISTORY TIMELINE
// ----------------------------------------

const timeline = document.getElementById("timeline");

function renderHistory() {

    timeline.innerHTML = "";

    history.forEach(item => {

        const element = document.createElement("article");
        element.className = "timeline-item";

        const date = document.createElement("span");
        date.textContent = item.date;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        element.append(date, title, description);

        timeline.appendChild(element);
    });
}


// ----------------------------------------
// ACHIEVEMENT GALLERY
// ----------------------------------------

const gallery = document.getElementById("achievementGallery");
const galleryUpload = document.getElementById("galleryUpload");

const uploadedPhotos = [];

function renderGallery() {

    gallery.innerHTML = "";

    achievements.forEach((item, index) => {
        createGalleryCard(
            item.image,
            item.title,
            false,
            index
        );
    });

    uploadedPhotos.forEach((item, index) => {
        createGalleryCard(
            item.url,
            item.title,
            true,
            index
        );
    });
}

function createGalleryCard(src, title, uploaded, index) {

    const card = document.createElement("div");
    card.className = "gallery-card";

    const img = document.createElement("img");
    img.src = src;
    img.alt = title;

    img.onerror = () => {
        img.onerror = null;
        img.src = "data:image/svg+xml," +
            encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="300">
                <rect width="100%" height="100%" fill="#171925"/>
                <text x="50%" y="50%" fill="#a78bfa"
                text-anchor="middle" font-size="28">1MMORTAL</text>
                </svg>`
            );
    };

    const caption = document.createElement("div");
    caption.textContent = title;

    card.append(img, caption);
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Preview ${title}`);
    const openPreview = () => openGalleryPreview(src, title);
    card.addEventListener("click", openPreview);
    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPreview();
        }
    });

    if (uploaded) {
        const remove = document.createElement("button");
        remove.textContent = "×";
        remove.setAttribute("aria-label", "Remove uploaded photo");

        remove.addEventListener("click", event => {
            event.stopPropagation();
            uploadedPhotos.splice(index, 1);
            renderGallery();
        });

        card.appendChild(remove);
    }

    gallery.appendChild(card);
}

// Gallery uploads are handled by supabase.js and stored in Supabase Storage.

// ----------------------------------------
// TRYOUT APPLICATION SYSTEM
// ----------------------------------------

// Tryout applications are submitted to Supabase by supabase.js.
function getApplications() { return []; }

// ----------------------------------------
// ADMIN APPLICATION RECORDS
// ----------------------------------------

function renderApplications() {
    const container = document.getElementById("applicationRecords");
    if (container) container.textContent = "Connect Supabase to load application records.";
}
// Application administration must be implemented behind authenticated admin access.

// ----------------------------------------
// ADMIN ACCESS
// Press CTRL + SHIFT + A
// ----------------------------------------

document.addEventListener("keydown", event => {

    if (event.ctrlKey && event.shiftKey &&
        event.key.toLowerCase() === "a") {

        showSection("applications");
    
    }

    if (event.key === "Escape") {
        closeMember();
    }
});


// ----------------------------------------
// INITIALIZE WEBSITE
// ----------------------------------------

renderMembers();
renderHistory();
renderGallery();
renderApplications();

// Animate the homepage when the website starts
animateSection("home");

console.log("1MMORTAL website initialized.");


// ========================================
// 1MMORTAL - PORTAL ENTRY
// ========================================
// ========================================
// 1MMORTAL LOADING SCREEN — TAP, CHARGE, REVEAL
// ========================================
const portalIntro = document.getElementById("portalIntro");
const enterPortal = document.getElementById("enterPortal");

if (portalIntro && enterPortal) {
    let entryStarted = false;

    // Full-screen meteor shower: every meteor is a narrow colored light streak.
    const meteorCanvas = document.getElementById("meteorField");
    const meteorCtx = meteorCanvas ? meteorCanvas.getContext("2d") : null;
    let meteorWidth = 0, meteorHeight = 0, meteorFrame = 0;
    let meteorMode = "idle", meteorStart = 0;
    const meteorColors = ["#55c7ff", "#8b7bff", "#ff62c7", "#ff8b55", "#ffe477", "#ffffff", "#67ffd5", "#ff526d"];
    const meteors = [];
    const rand = (min, max) => Math.random() * (max - min) + min;

    function resizeMeteorField() {
        if (!meteorCanvas || !meteorCtx) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
        meteorWidth = window.innerWidth;
        meteorHeight = window.innerHeight;
        meteorCanvas.width = Math.round(meteorWidth * dpr);
        meteorCanvas.height = Math.round(meteorHeight * dpr);
        meteorCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnMeteor() {
        const edge = Math.floor(Math.random() * 4);
        let x, y, angle;
        if (edge === 0) { x = rand(-80, meteorWidth + 80); y = -30; angle = rand(0.65, 2.35); }
        else if (edge === 1) { x = meteorWidth + 30; y = rand(-60, meteorHeight + 60); angle = rand(1.8, 3.9); }
        else if (edge === 2) { x = rand(-80, meteorWidth + 80); y = meteorHeight + 30; angle = rand(3.8, 5.65); }
        else { x = -30; y = rand(-60, meteorHeight + 60); angle = rand(-0.9, 0.9); }
        const speed = rand(5.5, 13.5);
        meteors.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
            len: rand(35, 115), width: rand(.7, 1.8), color: meteorColors[Math.floor(Math.random()*meteorColors.length)],
            alpha: rand(.55, 1), curve: rand(-.045, .045), life: 0 });
    }

    function drawMeteor(m) {
        const tailX = m.x - m.vx * (m.len / Math.max(7, Math.hypot(m.vx, m.vy)));
        const tailY = m.y - m.vy * (m.len / Math.max(7, Math.hypot(m.vx, m.vy)));
        const gradient = meteorCtx.createLinearGradient(tailX, tailY, m.x, m.y);
        gradient.addColorStop(0, "rgba(255,255,255,0)");
        gradient.addColorStop(.72, m.color + "66");
        gradient.addColorStop(1, m.color);
        meteorCtx.globalAlpha = m.alpha;
        meteorCtx.strokeStyle = gradient;
        meteorCtx.lineWidth = m.width;
        meteorCtx.lineCap = "round";
        meteorCtx.shadowColor = m.color;
        meteorCtx.shadowBlur = 9;
        meteorCtx.beginPath(); meteorCtx.moveTo(tailX, tailY); meteorCtx.lineTo(m.x, m.y); meteorCtx.stroke();
        meteorCtx.shadowBlur = 0;
    }

    function animateMeteors(now) {
        if (!meteorCtx || !portalIntro.isConnected) return;
        meteorCtx.clearRect(0, 0, meteorWidth, meteorHeight);
        const cx = meteorWidth * .5, cy = meteorHeight * .5;
        const elapsed = meteorMode === "attract" ? now - meteorStart : 0;
        if (meteorMode === "idle") {
            for (let i = 0; i < 5; i++) if (meteors.length < 85 && Math.random() < .52) spawnMeteor();
        }
        meteors.forEach((m, index) => {
            if (meteorMode === "attract") {
                const dx = cx - m.x, dy = cy - m.y;
                const distance = Math.max(1, Math.hypot(dx, dy));
                const pull = .018 + Math.min(.2, elapsed / 6500);
                const swirl = m.curve * Math.min(1.8, elapsed / 700);
                const tx = dx / distance, ty = dy / distance;
                m.vx = (m.vx * .91 + tx * (2.5 + elapsed / 210) - ty * swirl * distance * .018) * 1.015;
                m.vy = (m.vy * .91 + ty * (2.5 + elapsed / 210) + tx * swirl * distance * .018) * 1.015;
                m.x += m.vx * (1 + pull); m.y += m.vy * (1 + pull);
                m.alpha = Math.min(1, m.alpha + .025);
                m.len = Math.min(180, m.len + 1.1);
                if (distance < 30) { m.x = cx + rand(-9,9); m.y = cy + rand(-9,9); m.alpha *= .72; }
            } else {
                m.x += m.vx; m.y += m.vy;
            }
            drawMeteor(m);
            m.life++;
            if (m.x < -260 || m.x > meteorWidth+260 || m.y < -260 || m.y > meteorHeight+260 || m.life > 420) meteors.splice(index,1);
        });
        if (meteorMode === "attract") {
            const buildup = Math.min(1, elapsed / 1550);
            const radius = 18 + buildup * 75;
            const glow = meteorCtx.createRadialGradient(cx,cy,2,cx,cy,radius);
            glow.addColorStop(0, `rgba(255,255,255,${.8*buildup})`);
            glow.addColorStop(.18, `rgba(107,205,255,${.65*buildup})`);
            glow.addColorStop(.55, `rgba(100,95,255,${.22*buildup})`);
            glow.addColorStop(1, "rgba(60,110,255,0)");
            meteorCtx.globalAlpha = 1; meteorCtx.fillStyle = glow;
            meteorCtx.beginPath(); meteorCtx.arc(cx,cy,radius,0,Math.PI*2); meteorCtx.fill();
            if (elapsed > 1500) {
                const flash = Math.max(0, 1 - (elapsed - 1500) / 330);
                meteorCtx.fillStyle = `rgba(235,248,255,${flash*.82})`;
                meteorCtx.fillRect(0,0,meteorWidth,meteorHeight);
            }
        }
        meteorCtx.globalAlpha = 1;
        meteorFrame = requestAnimationFrame(animateMeteors);
    }

    if (meteorCanvas && meteorCtx) {
        resizeMeteorField();
        window.addEventListener("resize", resizeMeteorField, { passive: true });
        for (let i = 0; i < 58; i++) spawnMeteor();
        meteorFrame = requestAnimationFrame(animateMeteors);
    }

    function enterCommunity() {
        if (entryStarted) return;
        entryStarted = true;
        meteorMode = "attract";
        meteorStart = performance.now();
        for (let i = 0; i < 75; i++) spawnMeteor();

        enterPortal.disabled = true;
        enterPortal.setAttribute("aria-label", "Energy building. Opening 1MMORTAL.");
        portalIntro.classList.add("charging");
        document.body.classList.add("portal-transitioning");

        const prompt = portalIntro.querySelector(".loading-prompt");
        const status = portalIntro.querySelector(".loading-status");
        if (prompt) prompt.textContent = "ENERGY BUILDING";
        if (status) status.textContent = "PREPARING YOUR EXPERIENCE";

        window.setTimeout(() => {
            portalIntro.classList.add("revealing");
            if (prompt) prompt.textContent = "WELCOME TO 1MMORTAL";
            if (status) status.textContent = "OFFICIAL COMMUNITY";
        }, 1850);

        window.setTimeout(() => {
            portalIntro.remove();
            document.body.classList.remove("portal-active", "portal-transitioning");
        }, 2650);
    }

    enterPortal.addEventListener("click", enterCommunity);

    // Pause the canvas while the tab is hidden to save battery and CPU.
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            cancelAnimationFrame(meteorFrame);
        } else if (portalIntro.isConnected && !entryStarted) {
            meteorFrame = requestAnimationFrame(animateMeteors);
        }
    });
}

// ========================================
// FINISH PASS: SEARCH, LIGHTBOX & POLISH
// ========================================
const memberSearch = document.getElementById("memberSearch");
if (memberSearch) {
    memberSearch.addEventListener("input", () => {
        const query = memberSearch.value.trim().toLowerCase();
        let visible = 0;
        memberGrid.querySelectorAll(".member-card").forEach((card, index) => {
            const member = members[index];
            const match = !query || [member.name, member.role, member.game, member.description]
                .some(value => String(value).toLowerCase().includes(query));
            card.hidden = !match;
            if (match) visible++;
        });
        const total = document.getElementById("memberTotal");
        if (total) total.textContent = String(visible).padStart(2, "0");
    });
}

const galleryLightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
function openGalleryPreview(src, title) {
    if (!galleryLightbox || !lightboxImage) return;
    lightboxImage.src = src;
    lightboxImage.alt = title;
    lightboxCaption.textContent = title;
    galleryLightbox.classList.add("open");
    galleryLightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}
function closeGalleryPreview() {
    if (!galleryLightbox) return;
    galleryLightbox.classList.remove("open");
    galleryLightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lightboxImage) lightboxImage.removeAttribute("src");
}
const closeLightboxButton = document.getElementById("closeLightbox");
if (closeLightboxButton) closeLightboxButton.addEventListener("click", closeGalleryPreview);
if (galleryLightbox) galleryLightbox.addEventListener("click", event => {
    if (event.target === galleryLightbox) closeGalleryPreview();
});

// Add a restrained pointer parallax to the hero portal on fine-pointer devices.
const heroPortal = document.querySelector(".hero-portal-art");
const finePointer = window.matchMedia && window.matchMedia("(pointer:fine)").matches;
if (heroPortal && finePointer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const hero = document.getElementById("home");
    hero.addEventListener("pointermove", event => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        heroPortal.style.setProperty("--pointer-x", `${x * 7}px`);
        heroPortal.style.setProperty("--pointer-y", `${y * 7}px`);
    });
    hero.addEventListener("pointerleave", () => {
        heroPortal.style.setProperty("--pointer-x", "0px");
        heroPortal.style.setProperty("--pointer-y", "0px");
    });
}

// Keyboard shortcuts never expose application data; the dashboard still requires staff auth.
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeGalleryPreview();
});
