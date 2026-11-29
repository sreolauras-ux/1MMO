/* 1MMORTAL cloud services — Supabase browser client.
   Set the Project URL and anon/public key below. Never use service_role here. */
const SUPABASE_URL = "https://ezxctormtyztiblqjmba.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_x1FaowF4Bd-q6yEBUTOWjg_GFd6cmb_";
const GALLERY_BUCKET = "1mmortal-gallery";

const configured = SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR_") &&
  SUPABASE_ANON_KEY.length > 20 && !SUPABASE_ANON_KEY.includes("YOUR_");
const supabaseClient = configured && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const $ = (id) => document.getElementById(id);
const form = $("tryoutForm");
const formMessage = $("formMessage");
const galleryInput = $("galleryUpload");
const gallery = $("achievementGallery");
const adminLoginForm = $("adminLoginForm");
const adminLoginPanel = $("adminLoginPanel");
const adminLoginMessage = $("adminLoginMessage");
const adminTools = $("adminTools");
const applicationRecords = $("applicationRecords");
let adminSession = null;

function message(node, value, error = false) {
  if (!node) return;
  node.textContent = value;
  node.style.color = error ? "#ffaaa8" : "#a9dcff";
}
function isConfigured() { return Boolean(supabaseClient); }

// Public tryout form: applicants can INSERT only; staff-only policies protect review data.
if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabaseClient) {
      message(formMessage, "Add your Supabase anon/public key in supabase.js to enable applications.", true);
      return;
    }
    const checked = name => Array.from(form.querySelectorAll(`input[name="${name}"]:checked`)).map(input => input.value);
    const ageValue = Number($("age").value);
    const application = {
      discord_username: $("discordUsername").value.trim(),
      ign: $("ign").value.trim(),
      age: ageValue,
      platform: $("platform").value,
      game_genres: checked("gameGenres").join(", "),
      main_games: $("mainGames").value.trim(),
      player_type: $("playerType").value,
      playstyle: checked("playstyle").join(", "),
      game_roles: checked("gameRoles").join(", "),
      extra_info: $("extraInfo").value.trim() || null,
      // Legacy columns remain nullable for older records and compatibility.
      player_name: $("discordUsername").value.trim(),
      game: $("mainGames").value.trim(),
      rank: null,
      reason: $("extraInfo").value.trim() || "Submitted via 1MMORTAL player survey"
    };
    if (!application.discord_username || !application.ign || !Number.isInteger(ageValue) ||
        ageValue < 1 || ageValue > 99 || !application.platform || !application.main_games ||
        !application.player_type) {
      message(formMessage, "Please complete all required fields before submitting.", true);
      return;
    }
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    submit.textContent = "TRANSMITTING APPLICATION…";
    message(formMessage, "Securely transmitting your application…");
    try {
      const { error } = await supabaseClient.from("applications").insert([application]);
      if (error) throw error;
      message(formMessage, "APPLICATION RECEIVED. 1MMORTAL staff will review your player profile.");
      form.reset();
    } catch (error) {
      console.error("Application submission failed:", error);
      message(formMessage, "We couldn't submit your application. Check the Supabase setup SQL, then try again.", true);
    } finally {
      submit.disabled = false;
      submit.textContent = "SUBMIT APPLICATION ↗";
    }
  });
}

// Public gallery read. Upload control remains hidden until a staff admin is authenticated.
async function loadCloudGallery() {
  if (!supabaseClient || !gallery) return;
  try {
    const { data, error } = await supabaseClient.storage.from(GALLERY_BUCKET)
      .list("", { limit: 80, sortBy: { column: "created_at", order: "desc" } });
    if (error) throw error;
    for (const file of (data || []).filter(item => item.name && !item.name.startsWith("."))) {
      const path = file.name;
      let card = gallery.querySelector(`[data-cloud-path="${CSS.escape(path)}"]`);
      const { data: urlData } = supabaseClient.storage.from(GALLERY_BUCKET).getPublicUrl(path);
      if (!card) {
        card = document.createElement("article");
        card.className = "gallery-card cloud-gallery-card";
        card.dataset.cloudPath = path;
        const img = document.createElement("img");
        img.src = urlData.publicUrl;
        img.alt = path.split("/").pop();
        img.loading = "lazy";
        const caption = document.createElement("div");
        caption.textContent = path.split("/").pop().replace(/^\d+-/, "").replace(/\.[^.]+$/, "");
        card.append(img, caption);
        card.addEventListener("click", event => {
          if (event.target.closest(".cloud-remove")) return;
          if (window.openGalleryPreview) window.openGalleryPreview(urlData.publicUrl, caption.textContent);
        });
        gallery.append(card);
      }
      if (adminSession && !card.querySelector(".cloud-remove")) {
        const remove = document.createElement("button");
        remove.className = "cloud-remove";
        remove.type = "button";
        remove.textContent = "×";
        remove.setAttribute("aria-label", "Delete gallery image");
        remove.addEventListener("click", async event => {
          event.stopPropagation();
          if (!confirm("Delete this gallery image from the 1MMORTAL cloud gallery?")) return;
          const { error: removeError } = await supabaseClient.storage.from(GALLERY_BUCKET).remove([path]);
          if (removeError) { alert("Could not delete this image. Check Storage permissions."); return; }
          card.remove();
        });
        card.append(remove);
      }
    }
  } catch (error) {
    console.warn("Cloud gallery could not be loaded:", error);
  }
}

async function uploadGalleryFiles(files) {
  if (!supabaseClient || !adminSession) {
    message(adminLoginMessage, "Sign in as an administrator before uploading gallery images.", true);
    return;
  }
  for (const file of files) {
    if (!file.type.startsWith("image/") || file.size > 8 * 1024 * 1024) {
      alert(`${file.name}: choose an image smaller than 8 MB.`);
      continue;
    }
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
    const path = `${Date.now()}-${safeName}`;
    const { error } = await supabaseClient.storage.from(GALLERY_BUCKET)
      .upload(path, file, { contentType: file.type, upsert: false });
    if (error) {
      console.error(error);
      alert(`Could not upload ${file.name}. Check the administrator role and Storage policies.`);
    }
  }
  await loadCloudGallery();
}
if (galleryInput) {
  galleryInput.addEventListener("change", async () => {
    const files = Array.from(galleryInput.files || []);
    if (files.length) await uploadGalleryFiles(files);
    galleryInput.value = "";
  });
}

function setAdminState(session) {
  adminSession = session || null;
  const signedIn = Boolean(session);
  if (adminLoginPanel) adminLoginPanel.hidden = signedIn;
  if (adminTools) adminTools.hidden = !signedIn;
  if (galleryInput) {
    const label = document.querySelector(".gallery-admin");
    if (label) label.hidden = !signedIn;
  }
  if (signedIn) {
    loadApplications();
    loadCloudGallery();
  } else {
    if (applicationRecords) applicationRecords.textContent = "Sign in with an authorized staff account to review applications.";
    document.querySelectorAll(".cloud-remove").forEach(button => button.remove());
  }
}

if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabaseClient) {
      message(adminLoginMessage, "Connect your Supabase project first by adding the URL and anon key to supabase.js.", true);
      return;
    }
    const button = adminLoginForm.querySelector('[type="submit"]');
    button.disabled = true;
    message(adminLoginMessage, "Verifying administrator access…");
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: $("adminEmail").value.trim(),
        password: $("adminPassword").value
      });
      if (error) throw error;
      if (data.user?.app_metadata?.role !== "admin") {
        await supabaseClient.auth.signOut();
        throw new Error("This account is not assigned the 1MMORTAL admin role.");
      }
      message(adminLoginMessage, "Administrator access verified.");
      setAdminState(data.session);
    } catch (error) {
      message(adminLoginMessage, error.message || "Sign-in failed. Check your credentials.", true);
    } finally {
      button.disabled = false;
    }
  });
}

async function loadApplications() {
  if (!supabaseClient || !adminSession || !applicationRecords) return;
  applicationRecords.textContent = "Loading applications…";
  const { data, error } = await supabaseClient.from("applications")
    .select("id, player_name, discord_username, ign, age, platform, game_genres, main_games, player_type, playstyle, game_roles, extra_info, game, rank, reason, status, created_at")
    .order("created_at", { ascending: false });
  if (error) {
    applicationRecords.textContent = "Unable to load records. Confirm this account has the admin role and database policies are installed.";
    console.error(error);
    return;
  }
  applicationRecords.replaceChildren();
  if (!data?.length) {
    applicationRecords.textContent = "No applications received yet.";
    return;
  }
  for (const app of data) {
    const card = document.createElement("article");
    card.className = "application-record";
    const top = document.createElement("div");
    top.className = "record-top";
    const title = document.createElement("strong");
    title.textContent = `${app.ign} — ${app.discord_username || app.player_name || "Applicant"}`;
    const statusBadge = document.createElement("span");
    statusBadge.className = "application-status";
    statusBadge.dataset.status = app.status || "pending";
    statusBadge.textContent = (app.status || "pending").toUpperCase();
    top.append(title, statusBadge);
    const details = document.createElement("p");
    details.textContent = `Discord: ${app.discord_username || "Legacy application"} | Age: ${app.age ?? "—"} | Platform: ${app.platform || "—"}`;
    const profile = document.createElement("p");
    profile.textContent = `Main games: ${app.main_games || app.game || "—"} | Genres: ${app.game_genres || "—"} | Player type: ${app.player_type || "—"}`;
    const style = document.createElement("p");
    style.textContent = `Playstyle: ${app.playstyle || "—"} | TPP / Shooter roles: ${app.game_roles || "—"}`;
    const reason = document.createElement("p");
    reason.textContent = `Additional info: ${app.extra_info || app.reason || "None provided"}`;
    const date = document.createElement("small");
    date.textContent = new Date(app.created_at).toLocaleString();
    const controls = document.createElement("div");
    controls.className = "record-controls";
    const statusSelect = document.createElement("select");
    statusSelect.setAttribute("aria-label", `Application status for ${app.ign}`);
    ["pending", "accepted", "declined"].forEach(status => {
      const option = document.createElement("option");
      option.value = status; option.textContent = status.toUpperCase();
      option.selected = (app.status || "pending") === status;
      statusSelect.append(option);
    });
    statusSelect.addEventListener("change", async () => {
      statusSelect.disabled = true;
      const { error: updateError } = await supabaseClient.from("applications")
        .update({ status: statusSelect.value }).eq("id", app.id);
      if (updateError) { alert("Could not update application status. Check admin permissions and run the latest SQL setup."); statusSelect.value = app.status || "pending"; }
      else { statusBadge.dataset.status = statusSelect.value; statusBadge.textContent = statusSelect.value.toUpperCase(); app.status = statusSelect.value; }
      statusSelect.disabled = false;
    });
    const remove = document.createElement("button");
    remove.className = "outline-btn";
    remove.type = "button";
    remove.textContent = "DELETE APPLICATION";
    remove.addEventListener("click", async () => {
      if (!confirm(`Delete the application from ${app.ign}?`)) return;
      const { error: deleteError } = await supabaseClient.from("applications").delete().eq("id", app.id);
      if (deleteError) { alert("Delete failed. Check admin permissions."); return; }
      await loadApplications();
    });
    controls.append(statusSelect, remove);
    card.append(top, details, profile, style, reason, date, controls);
    applicationRecords.append(card);
  }
  const exportButton = $("exportApplications");
  if (exportButton) {
    exportButton.onclick = () => {
      const columns = ["Discord", "IGN", "Age", "Platform", "Genres", "Main games", "Player type", "Playstyle", "Shooter roles", "Additional info", "Status", "Date"];
      const quote = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
      const rows = data.map(a => [a.discord_username || a.player_name, a.ign, a.age, a.platform, a.game_genres, a.main_games || a.game, a.player_type, a.playstyle, a.game_roles, a.extra_info || a.reason, a.status || "pending", a.created_at]);
      const csv = [columns.map(quote).join(","), ...rows.map(row => row.map(quote).join(","))].join("\r\n");
      const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
      const link = document.createElement("a"); link.href = url; link.download = "1MMORTAL_Applications.csv"; link.click(); URL.revokeObjectURL(url);
    };
  }
}

if ($("refreshApplications")) {
  $("refreshApplications").addEventListener("click", loadApplications);
}

if ($("adminLogout")) {
  $("adminLogout").addEventListener("click", async () => {
    if (supabaseClient) await supabaseClient.auth.signOut();
    setAdminState(null);
    message(adminLoginMessage, "You have been signed out.");
  });
}

if (supabaseClient) {
  supabaseClient.auth.getSession().then(({ data }) => {
    const session = data?.session;
    if (session?.user?.app_metadata?.role === "admin") setAdminState(session);
    else setAdminState(null);
  });
  supabaseClient.auth.onAuthStateChange((_event, session) => {
    if (session?.user?.app_metadata?.role === "admin") setAdminState(session);
    else setAdminState(null);
  });
  loadCloudGallery();
} else {
  console.info("1MMORTAL Supabase is not configured yet. Add the project URL and anon key to supabase.js.");
}
