(() => {
  "use strict";

  const wedding = window.WEDDING;
  let base = document.body.dataset.base;
  const select = (selector) => document.querySelector(selector);
  const copy = { ...wedding, names: `${wedding.partnerOne} & ${wedding.partnerTwo}` };

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function setPhoto(img, key) {
    const { file, alt, position } = wedding.photos[key];
    img.src = `${base}assets/photos/${encodeURIComponent(file)}`;
    img.alt = alt;
    img.style.objectPosition = position;
  }

  const rsvpCloseTime = Date.parse("2027-01-11T12:00:00+08:00");
  let rsvpTimer;

  function refreshRSVP() {
    clearTimeout(rsvpTimer);
    const remaining = rsvpCloseTime - Date.now();
    if (remaining > 0) {
      rsvpTimer = setTimeout(refreshRSVP, Math.min(remaining, 86400000));
      return false;
    }
    const card = select(".reply-card");
    if (card) {
      card.querySelector(".scrapbook-caption").textContent = "Now closed";
      card.querySelector(".reply-card-deadline").hidden = true;
    }
    const form = select(".reply-form");
    if (form && !form.hidden) {
      form.hidden = true;
      const title = select("#rsvp-title");
      title.replaceChildren("RSVP is now ", element("em", "closed."));
      const note = select('[data-copy="rsvpDeadline"]');
      note.replaceChildren("Thank you for your responses. We look forward to celebrating our special day with you!",
        element("br"), "For any changes or concerns, please contact Renz or Rizzle directly.");
    }
    return true;
  }

  window.addEventListener("pageshow", refreshRSVP);
  document.addEventListener("visibilitychange", refreshRSVP);

  function fillPage() {
    for (const node of document.querySelectorAll("[data-copy]")) {
      node.textContent = copy[node.dataset.copy];
    }
    for (const img of document.querySelectorAll("[data-photo]")) {
      setPhoto(img, img.dataset.photo);
    }
    refreshRSVP();
  }

  function setupInvitation() {
    const cover = select("#cover");
    const invitation = select("#invitation");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let revealTimer;

    function render(open, animate = false) {
      clearTimeout(revealTimer);
      cover.classList.remove("is-opening");
      music.visible(open);
      cover.hidden = open;
      invitation.hidden = !open;
      invitation.classList.toggle("is-revealed", animate);
      document.title = open ? `${copy.names} · Wedding Invitation` : `${copy.names} · A Love Letter`;
      if (animate) {
        window.scrollTo({ top: 0, behavior: "instant" });
        select("#invite-title").focus({ preventScroll: true });
      }
    }

    for (const trigger of document.querySelectorAll("[data-open-invitation]")) {
      trigger.addEventListener("click", (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (cover.classList.contains("is-opening")) return;
        music.visible(true);
        cover.classList.add("is-opening");
        revealTimer = window.setTimeout(() => {
          window.history.pushState(null, "", "#invitation");
          render(true, true);
        }, reducedMotion.matches ? 0 : 920);
      });
    }
    window.addEventListener("hashchange", () => { if (cover.isConnected) render(location.hash === "#invitation"); });
    render(location.hash === "#invitation");
    return render;
  }

  function populateDetails() {
    const eventList = select("[data-event-list]");
    const dateAndTime = { label: "Date", name: wedding.eventTimeLabel };
    for (const entry of [dateAndTime, ...wedding.venues]) {
      const pair = element("div");
      pair.append(element("dt", entry.label), element("dd", entry.time ? `${entry.name} · ${entry.time}` : entry.name));
      eventList.append(pair);
    }

    for (const venue of wedding.venues) {
      const card = element("article", "", "venue-card");
      const image = element("img");
      image.loading = "lazy";
      const map = element("a", "View map", "text-link");
      const arrow = element("span", "", "link-arrow");
      arrow.setAttribute("aria-hidden", "true");
      map.append(" ", arrow);
      if (venue.mapUrl) {
        map.href = venue.mapUrl;
        map.target = "_blank";
        map.rel = "noopener noreferrer";
        map.setAttribute("aria-label", `View ${venue.label.toLowerCase()} map (opens in a new tab)`);
      } else {
        map.hidden = true;
      }
      setPhoto(image, venue.photo);
      card.append(image, element("p", venue.label, "eyebrow"), element("h3", venue.name), element("p", venue.address, "venue-address"), map);
      select("[data-venues]").append(card);
    }

    for (const event of wedding.timeline) {
      const item = element("li");
      item.append(element("time", event.time), element("span", event.label));
      select("[data-timeline]").append(item);
    }

    for (const group of wedding.entourage) {
      const item = element("article", "", group.wide ? "entourage-wide" : "");
      item.append(element("h3", group.role));
      if (group.entries) {
        const entries = element("div", "", "entourage-entries");
        for (const entry of group.entries) {
          const row = element("div", "", "entourage-entry");
          if (entry.label) row.append(element("h4", entry.label));
          row.append(...entry.names.map((name) => element("p", name)));
          entries.append(row);
        }
        item.append(entries);
      } else {
        item.append(...group.names.map((name) => element("p", name)));
      }
      select("[data-entourage]").append(item);
    }

    for (const section of ["attire", "notes"]) {
      const container = select(`[data-${section}]`);
      for (const entry of wedding[section]) {
        const item = element("article");
        item.append(element("h3", entry.title), element("p", entry.description));
        if (entry.giftOptions) {
          item.append(select("#gift-options").content.cloneNode(true));
          item.querySelector(".gift-action").addEventListener("click", () => {
            item.querySelectorAll("a[download]").forEach(link => link.click());
          });
        }
        container.append(item);
      }
    }

    for (const swatch of wedding.swatches) {
      const item = element("li");
      const color = element("i");
      color.style.backgroundColor = swatch.color;
      color.setAttribute("aria-hidden", "true");
      item.append(color, element("span", swatch.name));
      select("[data-swatches]").append(item);
    }

    const form = select(".reply-form");
    if (!form) return;
    const fields = form.querySelector("fieldset");
    const guest = form.elements.names;
    const status = form.querySelector("[role=status]");
    const another = form.querySelector("[data-another]");
    guest.addEventListener("input", () => guest.setCustomValidity(""));
    another.addEventListener("click", () => {
      form.reset();
      status.textContent = "";
      another.hidden = true;
      fields.hidden = false;
      guest.focus();
    });
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (refreshRSVP() || fields.disabled || fields.hidden) return;
      guest.value = guest.value.trim().replace(/ +/g, " ");
      if (!/^[\p{L}][\p{L}\p{M} .’'-]*$/u.test(guest.value)) {
        guest.setCustomValidity("Enter one full name using letters, spaces, periods, apostrophes or hyphens.");
        guest.reportValidity();
        return;
      }
      const body = new URLSearchParams(new FormData(form));
      fields.disabled = true;
      status.textContent = "Sending your RSVP…";
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30000);
      try {
        const result = await fetch(wedding.rsvpUrl, {
          method: "POST", body, credentials: "omit", signal: controller.signal
        });
        if (!result.ok) throw Error("Submission unavailable");
        const data = await result.json();
        if (data.ok !== true) {
          status.textContent = "We couldn’t save your RSVP. Please contact Renz or Rizzle.";
          return;
        }
        fields.hidden = true;
        status.textContent = body.get("attendance") === "yes"
          ? "RSVP received! We can’t wait to celebrate with you."
          : "RSVP received. We’ll miss you and appreciate you letting us know.";
        another.hidden = false;
      } catch {
        status.textContent = "We couldn’t confirm your RSVP. Please check with Renz or Rizzle before submitting again.";
      } finally {
        clearTimeout(timer);
        fields.disabled = false;
      }
    });
    fields.disabled = false;
  }

  function setupCountdown() {
    const target = Date.parse(wedding.ceremonyStarts);
    if (!Number.isFinite(target)) return;

    const units = [...select("[data-countdown]").querySelectorAll("[data-unit]")];
    const secondsPerUnit = [86400, 3600, 60, 1];
    let timer;

    function tick() {
      let remaining = Math.max(0, Math.floor((target - Date.now()) / 1000));
      if (!remaining) clearInterval(timer);
      for (const [index, unit] of units.entries()) {
        const seconds = secondsPerUnit[index];
        const value = Math.floor(remaining / seconds);
        unit.textContent = String(value).padStart(2, "0");
        remaining %= seconds;
      }
    }

    timer = window.setInterval(tick, 1000);
    tick();
  }

  function setupGallery() {
    const files = window.WEDDING_GALLERY ?? [];
    const gallery = select("[data-gallery]");
    const track = select(".gallery-track");
    const thumbnails = select(".gallery-thumbnails");
    const position = select(".gallery-position");
    const toolbar = select(".gallery-toolbar");
    let active = 0;

    if (!files.length) {
      gallery.hidden = true;
      select("[data-gallery-empty]").hidden = false;
      return;
    }

    function showPosition(index) {
      active = index;
      position.textContent = `${index + 1} / ${files.length}`;
      for (const [number, button] of [...thumbnails.children].entries()) {
        button.setAttribute("aria-current", String(number === index));
      }
    }

    function goTo(index) {
      const next = (index + files.length) % files.length;
      track.scrollTo({ left: next * track.clientWidth, behavior: "auto" });
      showPosition(next);
    }

    for (const [index, file] of files.entries()) {
      const url = `${base}gallery/${encodeURIComponent(file)}`;
      const figure = element("figure");
      const photo = element("img");
      photo.src = url;
      photo.alt = file.replace(/\.[^.]+$/, "").replace(/^\d+[-_ .]+/, "").replace(/[-_]+/g, " ");
      photo.loading = index ? "lazy" : "eager";
      figure.append(photo);
      track.append(figure);

      const button = element("button");
      button.type = "button";
      button.setAttribute("aria-label", `Show photo ${index + 1}: ${photo.alt}`);
      const thumb = element("img");
      thumb.src = url;
      thumb.alt = "";
      thumb.loading = "lazy";
      button.append(thumb);
      button.addEventListener("click", () => goTo(index));
      thumbnails.append(button);
    }

    toolbar.hidden = files.length < 2;
    thumbnails.hidden = files.length < 2;
    select("[data-previous]").addEventListener("click", () => goTo(active - 1));
    select("[data-next]").addEventListener("click", () => goTo(active + 1));
    track.addEventListener("scroll", () => {
      const next = Math.round(track.scrollLeft / track.clientWidth);
      if (next !== active) showPosition(next);
    }, { passive: true });
    track.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      goTo(active + (event.key === "ArrowRight" ? 1 : -1));
    });
    new ResizeObserver(() => goTo(active)).observe(track);
    showPosition(0);
  }

  function setupMusic() {
    const audio = select("#details-music");
    const button = select("#music-toggle");
    if (!audio || !button) return;
    const key = "rr-details-music-paused";
    let off = false;
    try { off = sessionStorage.getItem(key) === "yes"; } catch {}
    let timer;
    let shown = false;
    audio.src = audio.src; // Resolve once before history navigation changes the base URL.
    function sync() {
      const active = !off && !audio.paused && !audio.ended;
      button.toggleAttribute("data-playing", active);
      button.textContent = active ? "❚❚" : "♫";
      button.title = active ? "Pause music" : "Play music";
      button.setAttribute("aria-label", button.title);
    }
    function volume(value) {
      try { audio.volume = value; } catch {}
    }
    function ramp(target, duration) {
      clearInterval(timer);
      const start = performance.now();
      const from = audio.volume;
      timer = setInterval(() => {
        const progress = Math.min(1, (performance.now() - start) / duration);
        volume(from + (target - from) * progress);
        if (progress >= 1) {
          clearInterval(timer);
          if (off) audio.pause();
        }
      }, 25);
    }
    function play() {
      const resume = audio.currentTime > 0;
      if (!resume) volume(0.4);
      else if (audio.paused) volume(0);
      audio.play().catch(sync);
      if (resume) ramp(0.4, 2000);
    }
    for (const type of ["play", "pause", "ended"]) audio.addEventListener(type, sync);
    audio.addEventListener("error", () => { button.hidden = true; });
    button.addEventListener("click", () => {
      off = !off && !audio.paused;
      try { sessionStorage.setItem(key, off ? "yes" : "no"); } catch {}
      if (off) ramp(0, 1000);
      else play();
      sync();
    });
    sync();
    return {
      visible(show) {
        if (show === shown) return;
        shown = show;
        button.hidden = !show || !!audio.error;
        if (!show) {
          clearInterval(timer);
          audio.pause();
        } else if (!off) play();
      },
      retry() {
        if (shown && !off && audio.paused) play();
      }
    };
  }

  function showDetails() {
    music.visible(true);
    document.title = `${copy.names} · Wedding Details`;
    populateDetails();
    setupCountdown();
    setupGallery();
  }

  function prepareDetails(renderHome) {
    const home = location.pathname;
    const url = new URL("./details/", location.href);
    const savedHome = document.createDocumentFragment();
    const savedDetails = document.createDocumentFragment();
    let inDetails = false;
    let initialized = false;

    const ready = fetch(url).then(async response => {
      if (!response.ok) throw Error("Details unavailable");
      const page = new DOMParser().parseFromString(await response.text(), "text/html");
      const style = page.querySelector("#music-style");
      if (!style || !page.querySelector("#rsvp")) throw Error("Incomplete details");
      document.head.append(document.importNode(style, true));
      page.body.querySelectorAll("script, #details-music, #music-toggle").forEach(node => node.remove());
      // Resolve images against the fetched details page before importing into the invitation.
      for (const image of page.body.querySelectorAll("img[src]")) {
        image.src = new URL(image.getAttribute("src"), response.url || url).href;
      }
      for (const node of page.body.children) savedDetails.append(document.importNode(node, true));
      return true;
    }).catch(() => false);

    function swap(details) {
      if (details === inDetails) return;
      // Keep the player connected while switching the rest of the page.
      const outgoing = details ? savedHome : savedDetails;
      for (const node of [...document.body.children]) {
        if (!node.matches("#details-music, #music-toggle")) outgoing.append(node);
      }
      document.body.prepend(details ? savedDetails : savedHome);
      document.body.className = details ? "details-page" : "invitation-page";
      document.body.dataset.base = base = details ? "../" : "./";
      inDetails = details;
      if (details && !initialized) {
        fillPage();
        showDetails();
        initialized = true;
      } else {
        if (details) document.title = copy.names + " · Wedding Details";
        else renderHome(location.hash === "#invitation");
        music.visible(details || location.hash === "#invitation");
        refreshRSVP();
      }
    }

    window.addEventListener("popstate", () => swap(location.pathname === url.pathname));
    document.addEventListener("click", async event => {
      const link = event.target.closest('a[href^="./details/"], a[href="../#invitation"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const destination = link.href;
      const from = location.href;
      music.retry();
      const loaded = await ready;
      if (from !== location.href) return;
      if (!loaded) return location.assign(destination);
      try {
        history.pushState(null, "", destination);
        swap(location.pathname === url.pathname);
        const target = select(!inDetails ? "#invite-title" : location.hash === "#rsvp" ? "#rsvp" : "main");
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        if (location.hash === "#rsvp") target.scrollIntoView({ behavior: "instant" });
        else window.scrollTo({ top: 0, behavior: "instant" });
      } catch {
        location.replace(destination);
      }
    });
  }

  const music = setupMusic();
  fillPage();
  if (select("#cover")) {
    const renderHome = setupInvitation();
    prepareDetails(renderHome);
  } else {
    showDetails();
  }
})();
