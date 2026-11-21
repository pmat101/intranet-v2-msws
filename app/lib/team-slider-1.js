/*
 * Team slider for the intranet home page.
 *
 * Usage, from a page module:
 *   import { startTeamSlider } from "/lib/team-slider.js";
 *   startTeamSlider(document.getElementById("team-slider"));
 *
 * The data is in /lib/team-data.js. Every class here starts with "ts-" and
 * every rule is scoped under ".ts", so nothing leaks into the page and the
 * page's own .person, .grid, .hidden and colour names cannot break it.
 * Colours come from /assets/tokens.css, so dark mode works by itself.
 */

import {
  TEAMS,
  SLIDE_SECONDS,
  CLASSIFICATION,
  LEADER_POSITIONS,
  POSITION_ORDER,
  PHOTO_FOLDER,
  PHOTO_EXTENSIONS,
} from "/lib/team-data.js";

const STYLE = `
.ts { position: relative; max-width: 960px; margin: 0 auto; padding: 0 52px; color: var(--ink); }
.ts *, .ts *::before, .ts *::after { box-sizing: border-box; margin: 0; padding: 0; }

.ts-card {
  position: relative; height: 800px; max-height: 92vh; padding: 20px 22px 12px;
  display: flex; flex-direction: column; overflow: hidden;
  background: var(--card); border: 1px solid var(--line); border-radius: 32px;
  box-shadow: 0 20px 50px color-mix(in srgb, var(--pine) 14%, transparent);
  outline: none;
}
.ts-card:focus-visible { box-shadow: 0 0 0 3px color-mix(in srgb, var(--river) 45%, transparent); }

.ts-arrow {
  position: absolute; top: 50%; transform: translateY(-50%); z-index: 5;
  width: 44px; height: 44px; border: none; border-radius: 50%;
  background: var(--card); color: var(--ink); font: inherit; font-size: 24px; line-height: 1;
  cursor: pointer; box-shadow: 0 4px 14px rgba(0, 0, 0, .18); transition: .2s;
}
.ts-arrow:hover { background: var(--river); color: #fff; }
.ts-arrow.ts-left { left: 0; }
.ts-arrow.ts-right { right: 0; }

.ts-slide { flex: 1; min-height: 0; display: flex; flex-direction: column; transition: opacity .25s; }
.ts-slide.ts-fading { opacity: 0; }

.ts-title {
  margin: 4px 0 12px; flex-shrink: 0; text-align: center; font-size: 26px; font-weight: 300;
  font-style: italic; letter-spacing: -.02em; text-transform: uppercase;
}
.ts-title small { margin-left: 10px; color: var(--ink-soft); font-size: 10px; font-style: normal; letter-spacing: .1em; }

.ts-person { display: flex; flex-direction: column; align-items: center; min-width: 0; text-align: center; }

.ts-photo {
  position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden;
  background: var(--moss-soft); color: var(--ink-soft); font-weight: 800; cursor: pointer; transition: transform .2s;
}
.ts-photo:hover { transform: scale(1.05); }
.ts-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ts-photo.ts-vacant {
  cursor: default;
  background: repeating-linear-gradient(45deg, var(--bg), var(--bg) 6px, var(--moss-soft) 6px, var(--moss-soft) 12px);
}
.ts-photo.ts-vacant:hover { transform: none; }

.ts-name { margin-top: 6px; font-weight: 900; line-height: 1.2; }
.ts-name.ts-na { color: var(--ink-soft); font-style: italic; font-weight: 700; }

.ts-badge {
  display: inline-block; margin-top: 4px; padding: 2px 10px; border-radius: 99px;
  font-size: 10px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase;
}
.ts-badge.ts-amber { color: var(--amber-deep); background: var(--amber-soft); border: 1px solid color-mix(in srgb, var(--amber) 40%, transparent); }
.ts-badge.ts-blue { color: var(--river); background: color-mix(in srgb, var(--river) 12%, transparent); border: 1px solid color-mix(in srgb, var(--river) 35%, transparent); }

.ts-head { display: none; margin-bottom: 10px; flex-shrink: 0; }
.ts-head .ts-photo { width: 108px; height: 108px; border: 4px solid var(--amber); border-radius: 18px; font-size: 32px; }
.ts-head .ts-name { font-size: 18px; }

.ts-leaders {
  display: none; justify-content: center; flex-wrap: wrap; gap: 12px 36px; margin-bottom: 10px;
  padding: 14px 0; flex-shrink: 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line);
}
.ts-leaders .ts-photo { width: 112px; height: 112px; border: 4px solid var(--river); border-radius: 50%; font-size: 34px; }
.ts-leaders .ts-name { font-size: 15px; }

.ts-members {
  flex: 1; min-height: 0; padding: 8px 6px; display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 16px 12px; align-content: start; overflow-y: auto;
}
.ts-members .ts-photo { width: 92px; height: 92px; border: 1px solid var(--line); border-radius: 16px; font-size: 26px; }
.ts-members .ts-name { font-size: 12px; font-weight: 700; }
.ts-position { margin-top: 2px; color: var(--river); font-size: 10px; font-weight: 800; letter-spacing: .03em; text-transform: uppercase; }
.ts-empty { grid-column: 1 / -1; padding: 20px; text-align: center; color: var(--ink-soft); font-size: 13px; }

.ts-footer { display: flex; align-items: center; gap: 10px; margin-top: 6px; flex-shrink: 0; }
.ts-progress { flex: 1; height: 3px; overflow: hidden; border-radius: 3px; background: var(--line); }
.ts-bar { width: 0; height: 100%; background: var(--river); }
.ts-class { color: var(--ink-soft); font-size: 9px; font-weight: 800; letter-spacing: .12em; }

.ts-popup {
  display: none; position: fixed; inset: 0; z-index: 1000; align-items: center; justify-content: center;
  background: rgba(15, 23, 42, .85); backdrop-filter: blur(6px);
}
.ts-box { position: relative; width: 94%; max-width: 480px; max-height: 90vh; padding: 32px; overflow-y: auto; background: var(--card); border-radius: 32px; }
.ts-close { position: absolute; top: 16px; right: 22px; border: none; background: none; color: var(--ink-soft); font: inherit; font-size: 26px; cursor: pointer; }
.ts-close:hover { color: var(--danger); }
.ts-box .ts-photo { width: 160px; height: 160px; margin: 0 auto 12px; border: 4px solid var(--river); border-radius: 24px; font-size: 46px; cursor: default; }
.ts-box .ts-photo:hover { transform: none; }
.ts-box h4 { text-align: center; font-size: 21px; font-weight: 900; text-transform: uppercase; }
.ts-pos {
  display: table; margin: 8px auto 4px; padding: 4px 12px; border-radius: 99px;
  background: color-mix(in srgb, var(--river) 12%, transparent); color: var(--river);
  font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
}
.ts-pteam { margin-bottom: 6px; text-align: center; color: var(--ink-soft); font-size: 11px; letter-spacing: .06em; text-transform: uppercase; }

.ts-info { margin-top: 14px; padding: 14px; border-radius: 16px; font-size: 13px; color: var(--ink-soft); }
.ts-info h5 { margin-bottom: 8px; font-size: 10px; font-weight: 900; letter-spacing: .05em; text-transform: uppercase; }
.ts-info .ts-line { display: flex; gap: 8px; margin-bottom: 4px; }
.ts-info.ts-core { background: var(--bg); border: 1px solid var(--line); }
.ts-info.ts-admin { background: color-mix(in srgb, var(--river) 10%, transparent); border: 1px solid color-mix(in srgb, var(--river) 30%, transparent); }
.ts-info.ts-admin h5 { color: var(--river); }
.ts-info.ts-mgmt { background: var(--amber-soft); border: 1px solid color-mix(in srgb, var(--amber) 40%, transparent); }
.ts-info.ts-mgmt h5 { color: var(--amber-deep); }

@media (max-width: 700px) {
  .ts { padding: 0 4px; }
  .ts-card { height: 88vh; padding: 16px 14px 10px; }
  .ts-title { font-size: 21px; }
  .ts-leaders { gap: 10px 22px; }
  .ts-leaders .ts-photo { width: 92px; height: 92px; }
  .ts-members { padding-bottom: 56px; }
  .ts-arrow { top: auto; bottom: 22px; transform: none; width: 38px; height: 38px; opacity: .92; }
  .ts-arrow.ts-left { left: 14px; }
  .ts-arrow.ts-right { right: 14px; }
}`;

const MARKUP = `
  <button type="button" class="ts-arrow ts-left" aria-label="Previous team">&#8249;</button>
  <button type="button" class="ts-arrow ts-right" aria-label="Next team">&#8250;</button>
  <div class="ts-card" tabindex="0" aria-label="Teams. Use the left and right arrow keys to change team.">
    <div class="ts-slide">
      <h3 class="ts-title"><span class="ts-team-name"></span><small class="ts-counter"></small></h3>
      <div class="ts-head ts-person"></div>
      <div class="ts-leaders"></div>
      <div class="ts-members"></div>
    </div>
    <div class="ts-footer">
      <div class="ts-progress"><div class="ts-bar"></div></div>
      <span class="ts-class"></span>
    </div>
  </div>
  <div class="ts-popup" role="dialog" aria-modal="true" aria-label="Person details">
    <div class="ts-box">
      <button type="button" class="ts-close" aria-label="Close">&times;</button>
      <div class="ts-photo ts-pphoto"></div>
      <h4 class="ts-pname"></h4>
      <div class="ts-pos"></div>
      <div class="ts-pteam"></div>
      <div class="ts-pdetails"></div>
    </div>
  </div>`;

/* ---------- Small helpers ---------- */

function safe(text) {
  return String(text == null ? "" : text).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}

function isNotAssigned(name) {
  const n = String(name || "").trim().toUpperCase();
  return n === "" || n === "NA" || n === "N/A";
}

function initialsOf(name) {
  if (isNotAssigned(name)) return "?";
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/**
 * Turns whatever is in "photo" into a picture address. Works with Google
 * Drive links or file IDs, OneDrive links, SharePoint links, direct image
 * links and file names of pictures kept in the site.
 */
function photoUrl(photo, width) {
  const text = String(photo || "").trim();
  if (!text) return "";

  if (/^https?:\/\//i.test(text)) {
    if (/drive\.google\.com/i.test(text)) {
      const id = text.match(/[-\w]{25,}/);
      return id ? "https://drive.google.com/thumbnail?sz=w" + width + "&id=" + id[0] : "";
    }
    if (/1drv\.ms|onedrive\.live\.com/i.test(text)) {
      const code = btoa(unescape(encodeURIComponent(text)))
        .replace(/=+$/, "")
        .replace(/\//g, "_")
        .replace(/\+/g, "-");
      return "https://api.onedrive.com/v1.0/shares/u!" + code + "/root/content";
    }
    if (/sharepoint\.com/i.test(text)) {
      if (/[?&]download=1/i.test(text)) return text;
      return text + (text.includes("?") ? "&" : "?") + "download=1";
    }
    return text;
  }

  if (/^[-\w]{25,}$/.test(text)) {
    return "https://drive.google.com/thumbnail?sz=w" + width + "&id=" + text;
  }
  // A bare file name such as adarsh.pandey@perfactgroup.in.jpg is looked up in
  // the photos folder. A path that starts with "/" is used as written.
  if (text.startsWith("/")) return text;
  return PHOTO_FOLDER + text;
}

/**
 * Every place to look for a person's picture, in order:
 *   1. the file named in the person's "photo" field, in the photos folder
 *   2. the same folder, by name:  adarsh.pandey.jpg,  adarsh.pandey@perfactgroup.in.jpg
 *      or  adarsh-pandey.jpg  (lower case, .jpg .jpeg .png .webp)
 * If none loads, the person's initials stay visible.
 */
function photoSources(person, width) {
  const list = [];
  // 1. The file named in the person's "photo" field.
  const given = photoUrl(person.photo, width);
  if (given) list.push(given);
  // 2. Fallback: names worked out from the person's name.
  const words = String(person.name || "")
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length) {
    // adarsh.pandey  |  adarsh.pandey@perfactgroup.in  |  adarsh-pandey
    const bases = [words.join("."), words.join(".") + "@perfactgroup.in", words.join("-")];
    for (const base of bases)
      for (const ext of PHOTO_EXTENSIONS) list.push(PHOTO_FOLDER + base + "." + ext);
  }
  return [...new Set(list)];
}

/** The <img>. If one address fails the page quietly tries the next (see the error listener). */
function imageHtml(person, width) {
  if (isNotAssigned(person.name)) return "";
  const list = photoSources(person, width);
  if (!list.length) return "";
  return (
    '<img src="' + safe(list[0]) + '" data-n="0" data-list="' + safe(JSON.stringify(list)) + '" alt="">'
  );
}

/** Called when an image fails: move to the next address, or remove it. */
function tryNextPhoto(img) {
  let list;
  try {
    list = JSON.parse(img.dataset.list);
  } catch {
    return img.remove();
  }
  const next = Number(img.dataset.n) + 1;
  if (next < list.length) {
    img.dataset.n = String(next);
    img.src = list[next];
  } else {
    img.remove();
  }
}

const positionOf = (person) => String(person.position || "").trim();

function orderOf(person) {
  const i = POSITION_ORDER.indexOf(positionOf(person).toUpperCase());
  return i < 0 ? 99 : i;
}

function ensureStyles() {
  if (document.getElementById("team-slider-styles")) return;
  const tag = document.createElement("style");
  tag.id = "team-slider-styles";
  tag.textContent = STYLE;
  document.head.appendChild(tag);
}

/* ---------- The slider ---------- */

export function startTeamSlider(root) {
  if (!root || !TEAMS.length || root.dataset.tsReady) return;
  root.dataset.tsReady = "1";

  ensureStyles();
  root.classList.add("ts");
  root.innerHTML = MARKUP;

  const q = (cls) => root.querySelector("." + cls);
  const el = {
    card: q("ts-card"),
    slide: q("ts-slide"),
    name: q("ts-team-name"),
    counter: q("ts-counter"),
    head: q("ts-head"),
    leaders: q("ts-leaders"),
    members: q("ts-members"),
    bar: q("ts-bar"),
    popup: q("ts-popup"),
    box: q("ts-box"),
  };

  // Business Head first, then leaders, then the rest.
  TEAMS.forEach((team) => team.members.sort((a, b) => orderOf(a) - orderOf(b)));
  q("ts-class").textContent = CLASSIFICATION;

  let current = 0;
  let timer = null;
  let frame = null;
  let started = 0;
  let popupOpen = false;
  let hovering = false;
  let inView = true;

  /* Building a slide */

  function photoHtml(person, width, index) {
    const vacant = isNotAssigned(person.name);
    const image = imageHtml(person, width);
    return (
      '<div class="ts-photo' + (vacant ? " ts-vacant" : "") + '"' +
      (vacant ? "" : ' data-person="' + index + '"') +
      "><span>" + safe(initialsOf(person.name)) + "</span>" + image + "</div>"
    );
  }

  function nameHtml(person) {
    return isNotAssigned(person.name)
      ? '<p class="ts-name ts-na">Not assigned</p>'
      : '<p class="ts-name">' + safe(String(person.name).trim()) + "</p>";
  }

  const personHtml = (person, index, size, extra) =>
    '<div class="ts-person">' + photoHtml(person, size, index) + nameHtml(person) + extra + "</div>";

  function showTeam() {
    const team = TEAMS[current];
    el.name.textContent = team.name;
    el.counter.textContent = current + 1 + " / " + TEAMS.length;

    const heads = [];
    const leaders = [];
    const others = [];
    team.members.forEach((person, index) => {
      const position = positionOf(person).toUpperCase();
      const entry = { person, index };
      if (position === "BD HEAD") heads.push(entry);
      else if (LEADER_POSITIONS.includes(position)) leaders.push(entry);
      else others.push(entry);
    });

    el.head.style.display = heads.length ? "flex" : "none";
    el.head.innerHTML = heads
      .map((e) => personHtml(e.person, e.index, 300, '<span class="ts-badge ts-amber">Business Head</span>'))
      .join("");

    el.leaders.style.display = leaders.length ? "flex" : "none";
    el.leaders.innerHTML = leaders
      .map((e) =>
        personHtml(e.person, e.index, 300, '<span class="ts-badge ts-blue">' + safe(positionOf(e.person)) + "</span>"),
      )
      .join("");

    const empty = !heads.length && !leaders.length && !others.length;
    el.members.scrollTop = 0;
    el.members.style.display = others.length || empty ? "grid" : "none";
    el.members.innerHTML = empty
      ? '<p class="ts-empty">No members listed for this team</p>'
      : others
          .map((e) =>
            personHtml(e.person, e.index, 200, '<div class="ts-position">' + safe(positionOf(e.person) || "Member") + "</div>"),
          )
          .join("");
  }

  function goTo(number) {
    current = (number + TEAMS.length) % TEAMS.length;
    el.slide.classList.add("ts-fading");
    setTimeout(() => {
      showTeam();
      el.slide.classList.remove("ts-fading");
    }, 200);
  }

  /* Pop-up */

  function detailBox(style, title, lines) {
    lines = (lines || []).filter((l) => String(l).trim());
    if (!lines.length) return "";
    return (
      '<div class="ts-info ' + style + '"><h5>' + title + "</h5>" +
      lines.map((l) => '<div class="ts-line"><span>&bull;</span><span>' + safe(l) + "</span></div>").join("") +
      "</div>"
    );
  }

  function openPopup(index) {
    const team = TEAMS[current];
    const person = team.members[index];
    if (!person || isNotAssigned(person.name)) return;

    popupOpen = true;
    refresh();

    q("ts-pphoto").innerHTML = "<span>" + safe(initialsOf(person.name)) + "</span>" + imageHtml(person, 400);
    q("ts-pname").textContent = String(person.name).trim();
    q("ts-pos").textContent = positionOf(person) || "Member";
    q("ts-pteam").textContent = team.name;
    q("ts-pdetails").innerHTML =
      detailBox("ts-core", "Core Responsibilities", person.resps) +
      detailBox("ts-admin", "Administrative Duties", person.adminResps) +
      detailBox("ts-mgmt", "Management Responsibilities", person.mngResps);

    el.popup.style.display = "flex";
    el.box.scrollTop = 0;
    q("ts-close").focus();
  }

  function closePopup() {
    el.popup.style.display = "none";
    popupOpen = false;
    refresh();
    el.card.focus({ preventScroll: true });
  }

  /* Automatic slideshow. It runs only while the slider is on screen, the tab
     is visible, the mouse is not over it and no pop-up is open. */

  function animate(now) {
    if (!started) started = now;
    const percent = Math.min(100, ((now - started) / (SLIDE_SECONDS * 1000)) * 100);
    el.bar.style.width = percent + "%";
    if (percent < 100) frame = requestAnimationFrame(animate);
  }

  function restartProgress() {
    cancelAnimationFrame(frame);
    started = 0;
    frame = requestAnimationFrame(animate);
  }

  function stop() {
    clearInterval(timer);
    cancelAnimationFrame(frame);
    timer = null;
    el.bar.style.width = "0";
  }

  function start() {
    stop();
    restartProgress();
    timer = setInterval(() => {
      goTo(current + 1);
      restartProgress();
    }, SLIDE_SECONDS * 1000);
  }

  function refresh() {
    const shouldRun = TEAMS.length > 1 && inView && !popupOpen && !hovering && !document.hidden;
    if (shouldRun) start();
    else stop();
  }

  function moveBy(step) {
    goTo(current + step);
    refresh();
    if (timer) restartProgress();
  }

  /* Controls */

  q("ts-left").onclick = () => moveBy(-1);
  q("ts-right").onclick = () => moveBy(1);
  q("ts-close").onclick = closePopup;
  el.popup.onclick = (e) => {
    if (e.target === el.popup) closePopup();
  };
  el.card.onclick = (e) => {
    const photo = e.target.closest("[data-person]");
    if (photo) openPopup(Number(photo.dataset.person));
  };
  el.card.onmouseenter = () => { hovering = true; refresh(); };
  el.card.onmouseleave = () => { hovering = false; refresh(); };

  // Arrow keys work only while the slider has focus, so they never fight with
  // typing in the page's search box or with scrolling.
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popupOpen) return closePopup();
    if (popupOpen) return;
    if (e.key === "ArrowLeft") moveBy(-1);
    if (e.key === "ArrowRight") moveBy(1);
  });

  // Image errors do not bubble, so listen in the capture phase. This replaces
  // an inline onerror, which cannot reach a function inside a module.
  root.addEventListener(
    "error",
    (e) => {
      if (e.target && e.target.tagName === "IMG" && e.target.dataset.list) tryNextPhoto(e.target);
    },
    true,
  );

  // Swipe on phones.
  let touchX = null;
  el.card.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  el.card.addEventListener(
    "touchend",
    (e) => {
      if (touchX === null) return;
      const distance = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(distance) > 60 && !popupOpen) moveBy(distance < 0 ? 1 : -1);
    },
    { passive: true },
  );

  document.addEventListener("visibilitychange", refresh);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      refresh();
    }).observe(root);
  }

  showTeam();
  refresh();
}
