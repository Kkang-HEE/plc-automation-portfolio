(() => {
  "use strict";
  const config = window.PORTFOLIO || {media:{},results:{}};
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  const closeMenu = () => { nav.classList.remove("is-open"); menu.setAttribute("aria-expanded", "false"); };
  menu.addEventListener("click", () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

  function safeUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    try { const url = new URL(raw, document.baseURI); return ["http:","https:"].includes(url.protocol) ? url.href : ""; } catch { return ""; }
  }
  function youtubeId(url) {
    const u = new URL(url);
    let id = "";
    if (["youtu.be","www.youtu.be"].includes(u.hostname)) id = u.pathname.split("/")[1];
    if (["youtube.com","www.youtube.com","m.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"].includes(u.hostname)) id = u.searchParams.get("v") || u.pathname.split("/").filter(Boolean).pop();
    return /^[a-zA-Z0-9_-]{11}$/.test(id || "") ? id : "";
  }
  document.querySelectorAll("[data-media]").forEach(slot => {
    const entry = config.media?.[slot.dataset.media] || {};
    const videoUrl = safeUrl(entry.video), imageUrl = safeUrl(entry.image);
    if (videoUrl) {
      const id = youtubeId(videoUrl);
      if (id) {
        const frame = document.createElement("iframe");
        frame.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
        frame.title = slot.dataset.title; frame.loading = "lazy";
        frame.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        frame.allowFullscreen = true; slot.append(frame); return;
      }
      if (/\.(mp4|webm)(?:$|[?#])/i.test(videoUrl)) {
        const video = document.createElement("video");
        video.src = videoUrl; video.controls = true; video.playsInline = true; video.preload = "metadata";
        video.setAttribute("aria-label", slot.dataset.title); if(imageUrl) video.poster = imageUrl;
        slot.append(video); return;
      }
    }
    if (imageUrl) {
      const img = document.createElement("img"); img.src = imageUrl; img.alt = slot.dataset.title; img.loading = "lazy"; slot.append(img); return;
    }
    const placeholder = document.createElement("div"); placeholder.className = "media-placeholder";
    const mark = document.createElement("p"); mark.className = "media-mark"; mark.textContent = "＋"; mark.setAttribute("aria-hidden","true");
    const title = document.createElement("h3"); title.textContent = slot.dataset.title;
    const description = document.createElement("p"); description.textContent = slot.dataset.description;
    const status = document.createElement("small"); status.textContent = "촬영 자료 준비 중";
    placeholder.append(mark,title,description,status); slot.append(placeholder);
  });
  document.querySelectorAll("[data-result]").forEach(el => { const value = config.results?.[el.dataset.result]; if(typeof value === "string" && value.trim()) el.textContent = value; });
  const notionUrl = safeUrl(config.notionUrl);
  if(notionUrl) document.querySelectorAll("[data-notion-link]").forEach(el => { el.href = notionUrl; el.hidden = false; });
})();
