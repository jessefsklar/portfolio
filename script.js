(function () {
  const MEDIA = {
    dr4b: [
      { type: "video", src: "assets/dr4b_motion.mp4", tag: "SIM // KINEMATIC LOOP", caption: "Full Double Reverse Four Bar lift cycle modeled in Onshape." },
      { type: "image", src: "assets/dr4b_translucent_side.png", tag: "FIG 01 // TRANSLUCENT SIDE", caption: "Translucent side view showing internal 3D-printed herringbone gear mesh and integrated hang hook." },
      { type: "image", src: "assets/dr4b_solid_side.png", tag: "FIG 02 // SOLID SIDE ORTHO", caption: "Side orthographic elevation showing linkage geometry and rear rigging hook profile." },
      { type: "image", src: "assets/dr4b_iso_top.jpg", tag: "FIG 03 // ISOMETRIC ASSEMBLY", caption: "Isometric view of the dual-side DR4B mounted to vertical goBILDA channels." },
      { type: "image", src: "assets/dr4b_iso_extended.png", tag: "FIG 04 // EXTENDED ISOMETRIC", caption: "Extended lift posture showing parallel linkage alignment and herringbone gear towers." },
      { type: "image", src: "assets/dr4b_front_ortho.png", tag: "FIG 05 // FRONT ORTHO", caption: "Front orthographic view highlighting left/right symmetry and compact internal spacing." },
      { type: "image", photo: true, src: "assets/robot_dr4b_built.jpg", tag: "PHOTO // BUILT HARDWARE", caption: "Competition-ready FTC 17036 robot showing the 3D-printed DR4B lift, herringbone gears, and 3D-printed side panels." }
    ],
    ee: [
      { type: "image", src: "assets/ee_stowed_iso.jpg", tag: "FIG 01 // STOWED PICKUP ISO", caption: "Stowed end-effector picking two hexagonal pixels from the modular intake tray." },
      { type: "image", src: "assets/ee_deployed_iso.png", tag: "FIG 02 // DEPLOYED SCORING", caption: "Two-stage servo arm deployed out of the robot holding two pixels for backdrop placement." },
      { type: "image", src: "assets/ee_side_ortho.png", tag: "FIG 03 // SIDE ORTHO", caption: "Side orthographic profile showing intake ramp geometry and extended wrist angle." },
      { type: "image", src: "assets/ee_top_ortho.png", tag: "FIG 04 // TOP LAYOUT", caption: "Top orthographic view detailing dual-servo arm layout, Yellow Jacket motor, and pixel tray nesting." },
      { type: "image", photo: true, src: "assets/robot_ee_built.jpg", tag: "PHOTO // BUILT HARDWARE", caption: "Physical 3-jointed 3D-printed end-effector holding two pixels positioned at the CENTERSTAGE backdrop." }
    ],
    slides: [
      { type: "video", src: "assets/slides_motion.mp4", tag: "SIM // TELESCOPING LOOP", caption: "Full extension and retraction cycle of the dual-stage MiSUMi linear slides." },
      { type: "image", src: "assets/slides_front_iso.png", tag: "FIG 01 // FRONT ISOMETRIC", caption: "Front isometric assembly showing MiSUMi slides, 3D-printed caps, and herringbone-gear cone claw." },
      { type: "image", src: "assets/slides_side_ortho.png", tag: "FIG 02 // SIDE ORTHO", caption: "Side orthographic view showing base spool drive alignment and angled claw clearance." },
      { type: "image", src: "assets/slides_rear_iso.png", tag: "FIG 03 // REAR SPOOL DRIVE", caption: "Rear isometric view of the dual-motor base winch and structural channel bracing." }
    ]
  };

  const activeIndex = { dr4b: 0, ee: 0, slides: 0 };
  let lightboxState = { projectId: "dr4b", index: 0 };

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function renderStage(projectId, idx) {
    const items = MEDIA[projectId];
    if (!items || !items[idx]) return;
    activeIndex[projectId] = idx;
    const item = items[idx];
    const stage = document.getElementById("stage-" + projectId);
    if (!stage) return;

    const existingMedia = stage.querySelector("img, video");
    if (existingMedia) existingMedia.remove();

    let el;
    if (item.type === "video") {
      el = document.createElement("video");
      el.src = item.src;
      el.autoplay = true;
      el.loop = true;
      el.muted = true;
      el.playsInline = true;
    } else {
      el = document.createElement("img");
      el.src = item.src;
      el.alt = item.caption;
    }
    stage.classList.toggle("photo-mode", Boolean(item.photo));
    stage.insertBefore(el, stage.firstChild);

    const tagEl = document.getElementById("tag-" + projectId);
    if (tagEl) tagEl.textContent = item.tag;

    const capEl = document.getElementById("cap-" + projectId);
    if (capEl) capEl.textContent = item.caption;

    const pauseBtn = stage.querySelector('[data-toggle-video="' + projectId + '"]');
    if (pauseBtn) {
      pauseBtn.style.display = item.type === "video" ? "inline-block" : "none";
      pauseBtn.textContent = "Pause";
    }

    const switcher = document.querySelector('[data-switcher="' + projectId + '"]');
    if (switcher) {
      switcher.querySelectorAll(".view-tab").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.index) === idx);
      });
    }
  }

  // View switcher listeners
  document.querySelectorAll("[data-switcher]").forEach((switcher) => {
    const projectId = switcher.dataset.switcher;
    switcher.addEventListener("click", (e) => {
      const btn = e.target.closest(".view-tab");
      if (!btn) return;
      renderStage(projectId, Number(btn.dataset.index));
    });
  });

  // Pause/Play video toggle
  document.querySelectorAll("[data-toggle-video]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectId = btn.dataset.toggleVideo;
      const stage = document.getElementById("stage-" + projectId);
      const vid = stage ? stage.querySelector("video") : null;
      if (!vid) return;
      if (vid.paused) {
        vid.play();
        btn.textContent = "Pause";
      } else {
        vid.pause();
        btn.textContent = "Play";
      }
    });
  });

  // Project details tabs (Key Specs / Design Notes)
  document.querySelectorAll("[data-detail-tabs]").forEach((tabBar) => {
    const band = tabBar.closest(".project-details-band");
    if (!band) return;
    tabBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".detail-tab");
      if (!btn) return;
      const target = btn.dataset.detailTarget;
      tabBar.querySelectorAll(".detail-tab").forEach((t) => {
        const active = t === btn;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      band.querySelectorAll("[data-detail-panel]").forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.detailPanel === target);
      });
    });
  });

  // Season filter tabs
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".project-card").forEach((card) => {
        const show = filter === "all" || card.dataset.season === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightboxStage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");

  function renderLightbox() {
    const items = MEDIA[lightboxState.projectId];
    const item = items[lightboxState.index];
    lightboxTitle.textContent = item.tag + " (" + (lightboxState.index + 1) + " / " + items.length + ")";
    lightboxCaption.textContent = item.caption;
    lightboxStage.innerHTML = "";
    if (item.type === "video") {
      const v = document.createElement("video");
      v.src = item.src;
      v.autoplay = true;
      v.loop = true;
      v.muted = true;
      v.controls = true;
      v.playsInline = true;
      lightboxStage.appendChild(v);
    } else {
      const im = document.createElement("img");
      im.src = item.src;
      im.alt = item.caption;
      lightboxStage.appendChild(im);
    }
  }

  function openLightbox(projectId) {
    lightboxState = { projectId, index: activeIndex[projectId] || 0 };
    renderLightbox();
    lightbox.classList.add("open");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxStage.innerHTML = "";
  }

  document.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn.dataset.openLightbox));
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.getElementById("lightboxPrev").addEventListener("click", () => {
    const len = MEDIA[lightboxState.projectId].length;
    lightboxState.index = (lightboxState.index - 1 + len) % len;
    renderLightbox();
  });

  document.getElementById("lightboxNext").addEventListener("click", () => {
    const len = MEDIA[lightboxState.projectId].length;
    lightboxState.index = (lightboxState.index + 1) % len;
    renderLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") document.getElementById("lightboxPrev").click();
    if (e.key === "ArrowRight") document.getElementById("lightboxNext").click();
  });

  // Copy email buttons
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const email = btn.dataset.copyEmail;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          () => showToast("Copied " + email),
          () => fallbackCopy(email)
        );
      } else {
        fallbackCopy(email);
      }
    });
  });

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied " + text);
    } catch (e) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
