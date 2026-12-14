(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const config = window.EXOPX_CONFIG || {};
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Keep visible prices in sync. Update static social metadata and the OG asset
  // too if you change the launch price: social crawlers may not run JavaScript.
  const amount = Number.isFinite(Number(config.price)) && Number(config.price) >= 0 ? Number(config.price) : 3;
  let price;
  try {
    price = new Intl.NumberFormat("en-US", { style: "currency", currency: config.currency || "USD", maximumFractionDigits: Number.isInteger(amount) ? 0 : 2 }).format(amount);
  } catch { price = `$${amount}`; }
  $$('[data-price]').forEach(element => { element.textContent = price; });
  document.title = `ExOP X — AI replies, right inside X. ${price} lifetime.`;
  $('meta[name="description"]').content = `Draft replies and DMs inside X, save useful ideas, and explore what works. ExOP X is ${price} for lifetime access. Bring your own AI API key.`;
  $('meta[property="og:description"]').content = `Reply with a starting point. Keep the ideas worth saving. ${price} lifetime. Your own AI API key.`;
  $('meta[name="twitter:description"]').content = `Draft replies, save useful ideas, and find a starting point for your next post. ${price} lifetime.`;
  if (typeof config.supportEmail === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.supportEmail)) {
    $$('[data-support]').forEach(link => {
      link.href = `mailto:${config.supportEmail}`;
      if (link.textContent.includes("@")) link.textContent = config.supportEmail;
    });
  }

  // Native dialogs provide focus trapping, Escape support, and an inert backdrop.
  const dialogTriggers = new WeakMap();
  let previousOverflow = "";
  function openDialog(dialog, trigger) {
    if (dialog.open) return;
    dialogTriggers.set(dialog, trigger || document.activeElement);
    previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }
  $$('.site-dialog').forEach(dialog => {
    $$('[data-close-dialog]', dialog).forEach(button => button.addEventListener("click", () => dialog.close()));
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.id === "video-dialog") {
        $('#video-stage video')?.pause();
        $('#video-stage').replaceChildren();
      }
      const trigger = dialogTriggers.get(dialog);
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    });
  });

  // No fake checkout, test payment, or support-email detour when the URL is empty.
  let checkoutUrl = "";
  try {
    const url = new URL(config.checkoutUrl);
    if (url.protocol === "https:" && ["buy.stripe.com", "checkout.stripe.com"].includes(url.hostname) && !url.username && !url.password) checkoutUrl = url.href;
  } catch { /* The empty launch placeholder is intentional. */ }
  $$('[data-checkout]').forEach(link => {
    if (checkoutUrl) {
      link.href = checkoutUrl;
      link.rel = "noopener noreferrer";
    } else {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", event => {
        event.preventDefault();
        openDialog($('#checkout-dialog'), link);
      });
    }
  });

  const menuButton = $('.menu-toggle');
  const mobileNav = $('#mobile-nav');
  function closeMenu(restoreFocus = false) {
    mobileNav.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    if (restoreFocus) menuButton.focus();
  }
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    mobileNav.hidden = expanded;
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  });
  $$('a', mobileNav).forEach(link => link.addEventListener("click", () => closeMenu()));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !mobileNav.hidden) closeMenu(true);
  });
  document.addEventListener("click", event => {
    if (!mobileNav.hidden && !event.target.closest('.site-header')) closeMenu();
  });
  window.matchMedia("(min-width: 1040px)").addEventListener("change", event => { if (event.matches) closeMenu(); });

  // Deliberately local, scripted demo. No model, credentials, storage, or network.
  const sampleReplies = [
    "Writing down the next step before I close a task. It makes picking it back up much easier.",
    "Leaving a one-line note for tomorrow: what I finished and what comes next. Less time trying to remember where I was.",
    "Keeping one small list for today instead of opening every project at once. What’s the change that worked for you?"
  ];
  const replyBox = $('#reply-text');
  const generateButton = $('#generate-button');
  const generateLabel = $('#generate-label');
  const replyStatus = $('#reply-status');
  let draftIndex = 0;
  let typingTimer = 0;
  let activeDraft = "";
  let typing = false;
  function finishDraft(fill = true) {
    window.clearTimeout(typingTimer);
    if (fill) replyBox.value = activeDraft;
    typing = false;
    replyBox.removeAttribute("aria-busy");
    generateButton.disabled = false;
    generateLabel.textContent = "Generate";
    replyStatus.textContent = fill ? "Draft ready. Edit it to make it yours." : "Make it yours. Nothing gets posted.";
  }
  generateButton.addEventListener("click", () => {
    if (typing) return;
    activeDraft = sampleReplies[draftIndex++ % sampleReplies.length];
    typing = true;
    generateButton.disabled = true;
    generateLabel.textContent = "Writing…";
    replyStatus.textContent = "Writing a sample reply…";
    replyBox.setAttribute("aria-busy", "true");
    replyBox.value = "";
    if (motion.matches) { finishDraft(); return; }
    let position = 0;
    const tick = () => {
      position += 1;
      replyBox.value = activeDraft.slice(0, position);
      if (position >= activeDraft.length) finishDraft();
      else typingTimer = window.setTimeout(tick, 18);
    };
    typingTimer = window.setTimeout(tick, 180);
  });
  replyBox.addEventListener("input", () => { if (typing) finishDraft(false); });
  replyBox.addEventListener("keydown", event => { if (event.key === "Escape" && typing) finishDraft(false); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && typing) finishDraft(); });
  motion.addEventListener("change", () => { if (motion.matches && typing) finishDraft(); });
  window.addEventListener("pagehide", () => window.clearTimeout(typingTimer));

  const savePanel = $('#save-panel');
  const saveButton = $('#open-save');
  const saveStatus = $('#save-status');
  const savedItems = $('#saved-items');
  const savedCount = $('#saved-count');
  function closeSave() {
    savePanel.hidden = true;
    saveButton.setAttribute("aria-expanded", "false");
    saveButton.focus({ preventScroll: true });
  }
  saveButton.addEventListener("click", () => {
    if (!savePanel.hidden) { closeSave(); return; }
    savePanel.hidden = false;
    saveButton.setAttribute("aria-expanded", "true");
    $('.tag-picker button').focus({ preventScroll: true });
  });
  $('#cancel-save').addEventListener("click", closeSave);
  $('#cancel-save-top').addEventListener("click", closeSave);
  savePanel.addEventListener("keydown", event => { if (event.key === "Escape") { event.preventDefault(); closeSave(); } });
  $$('.tag-picker button').forEach(button => button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
  }));
  savePanel.addEventListener("submit", event => {
    event.preventDefault();
    const item = document.createElement("article");
    item.className = "saved-item";
    item.setAttribute("aria-label", "Saved example post");
    const text = document.createElement("p");
    text.textContent = "A useful reminder: write down the problem before choosing the tool.";
    item.append(text);
    const note = $('#save-note').value.trim();
    if (note) {
      const paragraph = document.createElement("p");
      paragraph.className = "saved-note";
      paragraph.textContent = note;
      item.append(paragraph);
    }
    const footer = document.createElement("div");
    footer.className = "saved-item-footer";
    const tags = document.createElement("div");
    tags.className = "saved-tags";
    $$('.tag-picker button[aria-pressed="true"]').forEach(button => {
      const tag = document.createElement("span");
      tag.textContent = button.textContent;
      tags.append(tag);
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-saved";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove the saved example post");
    remove.addEventListener("click", () => {
      const empty = document.createElement("p");
      empty.className = "saved-empty";
      empty.textContent = "Your saved posts will appear here.";
      savedItems.replaceChildren(empty);
      savedCount.textContent = "0";
      $('span', saveButton).textContent = "Save post";
      saveButton.removeAttribute("aria-label");
      saveStatus.textContent = "Example removed. Try saving it again.";
      saveButton.focus({ preventScroll: true });
    });
    footer.append(tags, remove);
    item.append(footer);
    savedItems.replaceChildren(item);
    savedCount.textContent = "1";
    $('span', saveButton).textContent = "Saved";
    saveButton.setAttribute("aria-label", "Edit the saved example post");
    saveStatus.textContent = "Saved for later. This preview resets on refresh.";
    closeSave();
  });

  $('#copy-chrome').addEventListener("click", async event => {
    const button = event.currentTarget;
    const address = "chrome://extensions";
    let copied = false;
    try { await navigator.clipboard.writeText(address); copied = true; }
    catch {
      const helper = document.createElement("textarea");
      helper.value = address;
      helper.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.append(helper);
      helper.select();
      try { copied = document.execCommand("copy"); } catch { /* Keep the address selectable. */ }
      helper.remove();
      button.focus({ preventScroll: true });
    }
    $('#copy-status').textContent = copied ? "Copied chrome://extensions. Paste it into Chrome’s address bar." : "Select and copy chrome://extensions, then paste it into Chrome’s address bar.";
    if (copied) {
      $('use', button).setAttribute("href", "#i-check");
      button.setAttribute("aria-label", "Copied chrome://extensions");
      window.setTimeout(() => {
        $('use', button).setAttribute("href", "#i-copy");
        button.setAttribute("aria-label", "Copy chrome://extensions");
      }, 2200);
    }
  });

  // Embeds are created only after a visitor explicitly clicks Play.
  function videoSource(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value, document.baseURI);
      if (!["https:", "http:"].includes(url.protocol) && !(url.protocol === "file:" && location.protocol === "file:")) return null;
      const host = url.hostname.replace(/^www\./, "");
      if (["youtube.com", "m.youtube.com", "youtube-nocookie.com", "youtu.be"].includes(host)) {
        const id = host === "youtu.be" ? url.pathname.split("/")[1] : url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|shorts)\/([\w-]+)/)?.[1];
        if (!/^[\w-]{11}$/.test(id || "")) return null;
        return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` };
      }
      if (["vimeo.com", "player.vimeo.com"].includes(host)) {
        const id = url.pathname.split("/").filter(Boolean).find(part => /^\d+$/.test(part));
        if (!id) return null;
        const hash = url.searchParams.get("h");
        return { kind: "iframe", src: `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1${hash ? `&h=${encodeURIComponent(hash)}` : ""}` };
      }
      if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) return { kind: "video", src: url.href };
    } catch { /* Incomplete video placeholders stay disabled. */ }
    return null;
  }
  const videos = Array.isArray(config.videos) ? config.videos : [];
  $$('[data-video]').forEach(card => {
    const entry = videos.find(video => video.id === card.dataset.video);
    const source = videoSource(entry?.url);
    if (!source) return;
    const button = $('.video-poster', card);
    const title = $('h3', card).textContent;
    button.disabled = false;
    button.setAttribute("aria-label", `Play ${title}`);
    button.setAttribute("aria-haspopup", "dialog");
    $('.video-availability', card).textContent = "WATCH TUTORIAL";
    if (entry.poster) {
      try {
        const poster = new URL(entry.poster, document.baseURI);
        if (["https:", "http:"].includes(poster.protocol) || (poster.protocol === "file:" && location.protocol === "file:")) {
          const image = document.createElement("img");
          image.className = "video-thumbnail";
          image.src = poster.href;
          image.alt = ""; // The adjacent title and button label describe this thumbnail.
          image.loading = "lazy";
          image.decoding = "async";
          image.width = 640;
          image.height = 360;
          button.prepend(image);
        }
      } catch { /* Keep the illustrated thumbnail. */ }
    }
    button.addEventListener("click", () => {
      const stage = $('#video-stage');
      stage.replaceChildren();
      $('#video-dialog-title').textContent = title;
      const player = document.createElement(source.kind);
      player.src = source.src;
      if (source.kind === "iframe") {
        player.title = title;
        player.allow = "autoplay; fullscreen; picture-in-picture";
        player.allowFullscreen = true;
        player.referrerPolicy = "strict-origin-when-cross-origin";
      } else {
        player.controls = true;
        player.playsInline = true;
        player.autoplay = true;
        player.preload = "metadata";
        player.setAttribute("aria-label", title);
        if (Array.isArray(entry.captions)) entry.captions.forEach((caption, index) => {
          try {
            const url = new URL(caption.src, document.baseURI);
            if (!["https:", "http:", "file:"].includes(url.protocol)) return;
            const track = document.createElement("track");
            track.kind = "captions";
            track.src = url.href;
            track.srclang = caption.lang || "en";
            track.label = caption.label || "English";
            track.default = index === 0;
            player.append(track);
          } catch { /* Ignore an incomplete captions entry. */ }
        });
        player.addEventListener("error", () => {
          const message = document.createElement("p");
          message.className = "video-error";
          message.setAttribute("role", "status");
          message.textContent = "This recording couldn’t load. Please try again later.";
          stage.replaceChildren(message);
        });
      }
      stage.append(player);
      openDialog($('#video-dialog'), button);
    });
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px 40px 0px", threshold: .04 });
    $$('.reveal').forEach(element => revealObserver.observe(element));
    if (!motion.matches) document.documentElement.classList.add("reveal-ready");
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        $$('.desktop-nav a').forEach(link => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
    $$('main > section[id]').forEach(section => sectionObserver.observe(section));
  }
})();
