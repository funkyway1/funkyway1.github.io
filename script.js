/* ==========================================================================
   Portfolio Interactions | Shaked Yarkony
   ========================================================================== */

(() => {
  const GROUP_VIDEOS = {
    cosmetics: {
      url: "https://youtu.be/hymR8MCHb2M?si=YVMnmIH7xh966qMz&t=787",
      label: "Watch video (13:07) \u2197"
    },
    proximity: {
      url: "https://youtu.be/Au64km7bW6Q?si=YrioyjS6pjL0osQ2&t=2585",
      label: "Watch video (43:05) \u2197"
    },
    prefabs: {
      url: "https://youtu.be/_Lb7uM_1AGo?si=kpF6y0mHY8HEG2gd&t=161",
      label: "Watch video (2:41) \u2197"
    },
    healthbar: {
      url: "https://youtu.be/piNElHbPmfY?si=hMx9l0u_crf4EZlW&t=389",
      label: "Watch video (6:29) \u2197"
    },
    hyglobe: {
      url: "https://youtu.be/Cwh9fKBsp78?si=eKKZvfe93O9aKK_U&t=288",
      label: "Watch video (4:48) \u2197"
    },
    quickwheel: {
      url: "https://youtu.be/R0k9WfskKGI?si=gFWmAk0lN2ca7l5P&t=422",
      label: "Watch video (7:02) \u2197"
    },
    cto: {
      url: "https://store.steampowered.com/app/4972790/Click_to_Obsolete/",
      label: "Steam page \u2197"
    }
  };

  const LIGHTBOX_GROUPS = {
    cosmetics: [
      {
        type: "video",
        src: "images/cosmetics-ap-qa.mp4",
        title: "Cosmetics Moderation: Safety & Quality",
        caption: "Interactive Figma prototype walkthrough of Queue A: safety check, quality check, and structured rejection reasons."
      },
      {
        type: "video",
        src: "images/cosmetics-style-tags.mp4",
        title: "Cosmetics Moderation: Style, Themes & Keywords",
        caption: "Interactive Figma prototype walkthrough of Queue B: style validation, inline reassignment, themes, and search keywords."
      }
    ],
    "creator-jobs": [
      {
        src: "images/creator-jobs-creators.webp",
        title: "Creator Jobs: Creators Directory",
        caption: "Creators directory with clear availability labels (Looking for work, Open to offers, Not looking) and a Guild-approved toggle."
      },
      {
        src: "images/creator-jobs-teams.webp",
        title: "Creator Jobs: Teams Directory",
        caption: "Teams directory showing member count, open roles, ratings, and size sliders to filter between small mod groups and big servers."
      },
      {
        src: "images/creator-jobs-modal.webp",
        title: "Creator Jobs: Open Position Modal",
        caption: "Opening a listing shows pay, remote status, and Quick Apply in a modal so you don't lose your sidebar filters or scroll position."
      },
      {
        src: "images/creator-jobs-creator-profile.webp",
        title: "Creator Jobs: Creator Profile",
        caption: "Three-column creator profile keeping past teams on the left, projects in the middle, and tools, languages, and timezone on the right."
      },
      {
        src: "images/creator-jobs-team-profile.webp",
        title: "Creator Jobs: Team Profile",
        caption: "Team profile listing shipped projects, open positions, admins, and how many members speak each language."
      },
      {
        src: "images/creator-jobs-add-project.webp",
        title: "Creator Jobs: Add a Project",
        caption: "Two-step project upload (Overview then Description) using skill and tool tags so work shows up cleanly in search."
      },
      {
        src: "images/creator-jobs-messages.webp",
        title: "Creator Jobs: Messages",
        caption: "Built-in chat with All / Unread / Archived filters and the sender's team role right in the header (Hugo | BlockShot Admin)."
      },
      {
        src: "images/creator-jobs-login.webp",
        title: "Creator Jobs: Login",
        caption: "Simple split-screen login with Google sign-in alongside Hytale artwork."
      }
    ],
    cto: [
      {
        type: "video",
        src: "images/cto-trailer.mp4",
        title: "Click to Obsolete: Announcement Trailer",
        caption: "Announcement trailer for Click to Obsolete, released on Steam in 2026 (unmute in the player for audio)."
      },
      {
        src: "images/cto-1.webp",
        title: "Click to Obsolete: Core Systems Dashboard",
        caption: "Main terminal layout balancing a 6-resource top bar, milestone tracker, left navigation rail, and primary action button."
      },
      {
        src: "images/cto-5.webp",
        title: "Click to Obsolete: Automated Algorithms",
        caption: "Compute allocation screen letting players split compute between Trading Bots and Data Scrapers using quick [-] / [+] controls."
      },
      {
        src: "images/cto-10.webp",
        title: "Click to Obsolete: Lunar Robot Factory",
        caption: "Late-game space production tab tracking moon stockpile, auto-assembly progress, and earth deployment."
      },
      {
        src: "images/cto-2.webp",
        title: "Click to Obsolete: Timed Event Modal",
        caption: "Crisis popups pin a compact resource strip beside the modal so players can weigh costs without closing the event."
      },
      {
        src: "images/cto-4.webp",
        title: "Click to Obsolete: Prestige Tech Tree",
        caption: "Skill tree screen with level pips and clean inline stat tooltips for permanent patent upgrades."
      }
    ],
    proximity: [
      {
        src: "images/proximity-1.webp",
        title: "Proximity & Party Voice Chat: Proximity Active",
        caption: "In-game Tab overlay with Proximity voice active, dimming the Party panel on the right to clarify which channel you're speaking in."
      },
      {
        src: "images/proximity-2.webp",
        title: "Proximity & Party Voice Chat: Party Active",
        caption: "Flipping the toggle switches to Party voice and brings the party roster into full focus."
      },
      {
        src: "images/proximity-3.webp",
        title: "Proximity & Party Voice Chat: Parties Tab",
        caption: "Server party browser showing member caps, lock icons, and quick Join or Leave actions."
      },
      {
        src: "images/proximity-4.webp",
        title: "Proximity & Party Voice Chat: Per-Player Controls",
        caption: "Clicking a player opens a quick popover with a 0-200% volume slider, mute, add friend, and report."
      }
    ],
    prefabs: [
      {
        src: "images/prefabs-list.webp",
        title: "Prefab Placement: List View",
        caption: "Folder tree, dimensions and block count per prefab, plus separate hotbars for items, prefabs, and brushes."
      },
      {
        src: "images/prefabs-grid.webp",
        title: "Prefab Placement: Grid View",
        caption: "Visual thumbnail grid paired with an expanded 9-row hotbar view."
      }
    ],
    healthbar: [
      {
        src: "images/healthbar-final.webp",
        title: "Health & Stamina HUD: Final Segmented Design",
        caption: "Slanted 5-segment health (25 HP per bar) and stamina bars anchored cleanly above the hotbar for quick combat glances."
      },
      {
        src: "images/healthbar-exp-1.webp",
        title: "Exploration 1: Rectangles",
        caption: "Testing straight rectangular segments split side by side between health and stamina."
      },
      {
        src: "images/healthbar-exp-2.webp",
        title: "Exploration 2: Full-Length Rectangles",
        caption: "Stacking full-width health and stamina bars across all 9 hotbar slots for wider visual resolution."
      },
      {
        src: "images/healthbar-exp-3.webp",
        title: "Exploration 3: Nested Dividers (25 / 100 HP)",
        caption: "Adding finer sub-dividers (25 HP small, 100 HP major) to test how well segmented bars scale at higher player health."
      },
      {
        src: "images/healthbar-fantasy.webp",
        title: "Exploration 4: Stylized Fantasy Frame",
        caption: "Exploring notched fantasy-styled bars combining health, stamina, and resource meters."
      }
    ],
    quickwheel: [
      {
        src: "images/quickwheel-ingame.webp",
        title: "Quick Wheel: In-Game Overlay",
        caption: "8-slot radial wheel for fast mid-combat/building switching without opening the full inventory."
      },
      {
        src: "images/quickwheel-inventory.webp",
        title: "Quick Wheel: Inventory Setup",
        caption: "Side-by-side radial slots inside the inventory screen for dragging items in."
      }
    ],
    hyglobe: [
      {
        src: "images/hyglobe-final.webp",
        title: "Hyglobe: Shipped Design",
        caption: "Final live community globe built for Simon, pairing interactive message pins with a Hytale-styled reader panel."
      },
      {
        src: "images/hyglobe-main.webp",
        title: "Hyglobe: Early Mockup",
        caption: "Initial layout exploration establishing the globe-and-card composition and Prev/Next traversal."
      },
      {
        src: "images/hyglobe-qa.webp",
        title: "Hyglobe: Design vs. Code QA",
        caption: "QA notes I sent the developer covering double-stroke borders, close button contrast, font loading, 8px icon gaps, and optical text padding."
      }
    ],
    misc: [
      {
        src: "images/misc-about-redesign.webp",
        title: "Hypixel Studios: About Us Redesign",
        caption: "Redesigning the Hypixel Studios About Us section with tighter visual hierarchy and character cutouts."
      },
      {
        src: "images/misc-blog-app.webp",
        title: "Hytale Blog App",
        caption: "Mobile reading feed concept for following Hytale development updates."
      },
      {
        src: "images/misc-ask-hytale-1.webp",
        title: "#AskHytale App: Questions Feed",
        caption: "Mobile Q&A feed concept organizing developer answers into scannable cards."
      },
      {
        src: "images/misc-ask-hytale-2.webp",
        title: "#AskHytale App: Answer Sheet",
        caption: "Bottom sheet view showing the full developer reply with a clear Ask a Question action."
      },
      {
        src: "images/misc-hytube.webp",
        title: "HyTube App Design",
        caption: "Mobile video player UI exploration tailored to Hytale community content."
      },
      {
        type: "video",
        src: "images/misc-throwing-knife.mp4",
        title: "Throwing Knife Tooltip Animation",
        caption: "Animated item reveal and RPG tooltip showing damage, DPS, speed, and potion synergy."
      }
    ]
  };

  /* Tabs + Side Arrows inside Case Study Viewers */
  const tabControllers = {};

  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const groupKey = group.getAttribute("data-tabs");
    const buttons = Array.from(group.querySelectorAll(".tab-btn"));
    const panels = Array.from(group.querySelectorAll(".viewer-panel"));
    const stepButtons = group.querySelectorAll("[data-tab-step]");

    function activateIndex(index) {
      const safeIndex = (index + buttons.length) % buttons.length;
      const target = buttons[safeIndex].getAttribute("data-tab");
      buttons.forEach((b, i) => {
        const active = i === safeIndex;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        const active = p.getAttribute("data-panel") === target;
        p.classList.toggle("is-active", active);
        const vid = p.querySelector("video");
        if (vid) {
          if (active) {
            vid.currentTime = 0;
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        }
      });
    }

    if (groupKey) {
      tabControllers[groupKey] = activateIndex;
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener("click", () => activateIndex(idx));
    });

    stepButtons.forEach((arrow) => {
      arrow.addEventListener("click", (e) => {
        e.stopPropagation();
        const delta = Number(arrow.getAttribute("data-tab-step") || "0");
        const currentIdx = buttons.findIndex((b) => b.classList.contains("is-active"));
        activateIndex((currentIdx === -1 ? 0 : currentIdx) + delta);
      });
    });
  });

  /* Lightbox */
  const lightbox = document.getElementById("lightbox");
  const lbMedia = document.getElementById("lb-media");
  const lbImg = document.getElementById("lb-img");
  const lbVideo = document.getElementById("lb-video");
  const lbTitleText = document.getElementById("lb-title-text");
  const lbCounter = document.getElementById("lb-counter");
  const lbCaption = document.getElementById("lb-caption");
  const lbVideoLink = document.getElementById("lb-video-link");
  const lbZoom = document.getElementById("lb-zoom");
  const lbDivider = document.querySelector(".lb-divider");
  const lbSidePrev = document.getElementById("lb-side-prev");
  const lbSideNext = document.getElementById("lb-side-next");
  const lbClose = document.getElementById("lb-close");

  let activeGroupKey = "";
  let activeItems = [];
  let activeIndex = 0;
  let lastFocused = null;
  let isZoomed = false;
  const preloaded = new Set();

  function setZoom(zoomed) {
    isZoomed = zoomed;
    if (lbMedia) {
      lbMedia.classList.toggle("is-zoomed", isZoomed);
      lbMedia.scrollTop = 0;
      lbMedia.scrollLeft = 0;
    }
    if (lbZoom) {
      lbZoom.textContent = isZoomed ? "Fit screen" : "Zoom 100%";
      lbZoom.classList.toggle("is-active", isZoomed);
    }
  }

  function preloadNeighbors() {
    if (activeItems.length <= 1) return;
    [-1, 1].forEach((delta) => {
      const item = activeItems[(activeIndex + delta + activeItems.length) % activeItems.length];
      if (item && item.type !== "video" && !preloaded.has(item.src)) {
        const img = new Image();
        img.src = item.src;
        preloaded.add(item.src);
      }
    });
  }

  function stopVideo() {
    if (!lbVideo) return;
    lbVideo.pause();
    lbVideo.removeAttribute("src");
    lbVideo.load();
    lbVideo.hidden = true;
  }

  function renderLightbox() {
    const item = activeItems[activeIndex];
    if (!item) return;

    setZoom(false);

    if (item.type === "video") {
      lbImg.hidden = true;
      lbVideo.hidden = false;
      lbVideo.src = item.src;
      lbVideo.currentTime = 0;
      lbVideo.play().catch(() => {});
      if (lbZoom) lbZoom.hidden = true;
    } else {
      stopVideo();
      lbImg.hidden = false;
      lbImg.src = item.src;
      lbImg.alt = item.title;
      if (lbZoom) lbZoom.hidden = false;
    }

    if (lbVideoLink) {
      const vidMeta = GROUP_VIDEOS[activeGroupKey];
      if (vidMeta) {
        lbVideoLink.href = vidMeta.url;
        lbVideoLink.textContent = vidMeta.label;
        lbVideoLink.hidden = false;
      } else {
        lbVideoLink.hidden = true;
        lbVideoLink.removeAttribute("href");
      }
    }

    if (lbDivider) {
      const hasLeftActions = (lbVideoLink && !lbVideoLink.hidden) || (lbZoom && !lbZoom.hidden);
      lbDivider.hidden = !hasLeftActions;
    }

    const single = activeItems.length <= 1;
    lbTitleText.textContent = item.title;
    lbCounter.textContent = !single ? `${activeIndex + 1} / ${activeItems.length}` : "";
    lbCaption.textContent = item.caption;
    if (lbSidePrev) lbSidePrev.hidden = single;
    if (lbSideNext) lbSideNext.hidden = single;

    preloadNeighbors();
  }

  function openLightbox(groupKey, index = 0) {
    const items = LIGHTBOX_GROUPS[groupKey];
    if (!items || !items.length) return;
    lastFocused = document.activeElement;
    activeGroupKey = groupKey;
    activeItems = items;
    activeIndex = Math.max(0, Math.min(index, items.length - 1));
    renderLightbox();
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }

  function closeLightbox() {
    if (tabControllers[activeGroupKey]) {
      tabControllers[activeGroupKey](activeIndex);
    }
    stopVideo();
    setZoom(false);
    lightbox.classList.remove("is-open");
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function stepLightbox(delta) {
    if (activeItems.length <= 1) return;
    activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
    if (tabControllers[activeGroupKey]) {
      tabControllers[activeGroupKey](activeIndex);
    }
    renderLightbox();
  }

  /* Touch swipe inside lightbox (when not zoomed) */
  let touchStartX = 0;
  let touchStartY = 0;
  if (lbMedia) {
    lbMedia.addEventListener(
      "touchstart",
      (e) => {
        if (isZoomed || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    lbMedia.addEventListener(
      "touchend",
      (e) => {
        if (isZoomed || !touchStartX) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = 0;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  document.querySelectorAll("[data-lightbox-group]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.getAttribute("data-lightbox-group");
      const idx = Number(el.getAttribute("data-lightbox-index") || "0");
      openLightbox(key, idx);
    });
  });

  if (lbSidePrev) lbSidePrev.addEventListener("click", () => stepLightbox(-1));
  if (lbSideNext) lbSideNext.addEventListener("click", () => stepLightbox(1));
  if (lbZoom) lbZoom.addEventListener("click", () => setZoom(!isZoomed));
  if (lbImg) lbImg.addEventListener("click", () => setZoom(!isZoomed));
  lbClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* Copy Email / Discord buttons */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      const orig = btn.getAttribute("data-label") || btn.textContent;
      const textEl = btn.querySelector(".copy-text") || btn;
      try {
        await navigator.clipboard.writeText(val);
        textEl.textContent = "Copied!";
        setTimeout(() => {
          textEl.textContent = orig;
        }, 1600);
      } catch {
        window.prompt("Copy:", val);
      }
    });
  });

  /* Active nav highlight */
  const sections = ["case-studies", "other-work", "about"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll(".nav a"));

  if ("IntersectionObserver" in window && sections.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
  }
})();
