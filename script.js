(function () {
  const PROJECTS = [
    {
      id: "dr4b",
      season: "centerstage",
      seasonLabel: "FTC 17036 · 2023–2024 CENTERSTAGE",
      title: "3D-Printed Double Reverse Four Bar (DR4B) & Hang Hook",
      summary: "Replaced failure-prone string slides with a 3D-printed DR4B and integrated hang hook using a 2:1 gear reduction on dual 60 RPM motors; cleared the 14\" stage door and held full-robot hang loads after iterating to 100% infill.",
      links: [
        { label: "Open DR4B in Onshape ↗", url: "https://cad.onshape.com/documents/2e3600dfc4b156dc0fa736eb/w/8191c4534c583428a398c174/e/dc2748323ef0efaec3986b7c", secondary: false },
        { label: "Full Robot Assembly in Onshape ↗", url: "https://cad.onshape.com/documents/2e3600dfc4b156dc0fa736eb/w/8191c4534c583428a398c174/e/7e6c9d6f6b847ecf3833d0c9", secondary: true }
      ],
      specs: [
        ["Actuation", "2× 60 RPM goBILDA Yellow Jacket motors, 2:1 gear reduction (30 RPM output; <1 rev full extension)"],
        ["Gearing", "3D-printed synchronized herringbone gear pairs"],
        ["Material", "Polymaker PLA Pro · 4–5 walls, triangular infill, 100% infill on hang links"],
        ["Envelope", "Redesigned CAD to clear 14″ stage door for autonomous cycles"]
      ],
      notes: [
        ["Failure & structural iteration:", "Initial partial-infill print fractured during full-robot hang testing; reprinting load-bearing links at 100% infill sustained months of match play without structural failure or loss of alignment."],
        ["Material validation:", "Prototyped a CNC-machined leg variant to compare stiffness, then confirmed through load testing that optimized 3D-printed PLA Pro met structural demands with faster turnaround."],
        ["Control integration:", "Paired motor encoders with software hard-stops and a gravity-compensating feedforward hold constant for steady high-backdrop scoring."]
      ],
      media: [
        { type: "video", label: "Motion Loop", src: "assets/dr4b_motion.mp4", poster: "assets/dr4b_iso_top.jpg", tag: "KINEMATIC LOOP", caption: "Full Double Reverse Four Bar lift cycle modeled in Onshape." },
        { type: "image", label: "Translucent Gears", src: "assets/dr4b_translucent_side.png", tag: "TRANSLUCENT SIDE", caption: "Translucent side view showing internal 3D-printed herringbone gear mesh and integrated hang hook." },
        { type: "image", label: "Side Ortho", src: "assets/dr4b_solid_side.png", tag: "SIDE ORTHO", caption: "Side orthographic elevation showing linkage geometry and rear rigging hook profile." },
        { type: "image", label: "Isometric", src: "assets/dr4b_iso_top.jpg", tag: "ISOMETRIC ASSEMBLY", caption: "Isometric view of the dual-side DR4B mounted to vertical goBILDA channels." },
        { type: "image", label: "Extended Iso", src: "assets/dr4b_iso_extended.png", tag: "EXTENDED ISOMETRIC", caption: "Extended lift posture showing parallel linkage alignment and herringbone gear towers." },
        { type: "image", label: "Front Ortho", src: "assets/dr4b_front_ortho.png", tag: "FRONT ORTHO", caption: "Front orthographic view highlighting left/right symmetry and compact internal spacing." },
        { type: "image", label: "Built Hardware", photo: true, src: "assets/robot_dr4b_built.jpg", tag: "BUILT HARDWARE", caption: "Competition-ready FTC 17036 robot showing the 3D-printed DR4B lift, herringbone gears, and 3D-printed side panels." }
      ]
    },
    {
      id: "ee",
      season: "centerstage",
      seasonLabel: "FTC 17036 · 2023–2024 CENTERSTAGE",
      title: "3-DOF Dual-Piece End-Effector & Active Intake",
      summary: "Built a two-stage Axon MAX servo arm and dual-piece claw for hexagonal game pieces (pixels), fed by a 5-revision intake with swappable snap-in tray guides to limit reprinting during alignment tuning.",
      links: [
        { label: "Inspect Full Robot in Onshape ↗", url: "https://cad.onshape.com/documents/2e3600dfc4b156dc0fa736eb/w/8191c4534c583428a398c174/e/7e6c9d6f6b847ecf3833d0c9", secondary: false }
      ],
      specs: [
        ["Payload", "Simultaneous capture, transfer, and backdrop deposit of two hexagonal game pieces (pixels)"],
        ["Servos", "2× Axon MAX servos with external analog position feedback"],
        ["Iterations", "5 intake revisions: Compliant elastomer wheels → Tubing → Star-profile TPU paddles → Hybrid"],
        ["Modular DfAM", "Swappable internal steering guides inside reusable intake housing"]
      ],
      notes: [
        ["Iterative prototyping:", "Progressed from heavy compliant elastomer wheels through surgical tubing and custom star-profile TPU paddles before designing a hybrid ramp-and-tubing intake that balanced cycle speed with jam resistance."],
        ["Waste-reducing tray geometry:", "Separated internal steering guides as snap-in inserts inside the main tray so alignment geometry could be tuned without reprinting the full housing."],
        ["Automated handoff:", "Arm transitions ran on a single-button finite state machine synchronized with an auto-retracting intake to eliminate floor drag during transit."]
      ],
      media: [
        { type: "image", label: "Stowed Pickup", src: "assets/ee_stowed_iso.jpg", tag: "STOWED PICKUP ISO", caption: "Stowed end-effector picking two hexagonal game pieces from the modular intake tray." },
        { type: "image", label: "Deployed Scoring", src: "assets/ee_deployed_iso.png", tag: "DEPLOYED SCORING", caption: "Two-stage servo arm deployed out of the robot holding two hexagonal game pieces for backdrop placement." },
        { type: "image", label: "Side Ortho", src: "assets/ee_side_ortho.png", tag: "SIDE ORTHO", caption: "Side orthographic profile showing intake ramp geometry and extended wrist angle." },
        { type: "image", label: "Top Layout", src: "assets/ee_top_ortho.png", tag: "TOP LAYOUT", caption: "Top orthographic view detailing dual-servo arm layout, Yellow Jacket motor, and intake tray nesting." },
        { type: "image", label: "Built Hardware", photo: true, src: "assets/robot_ee_built.jpg", tag: "BUILT HARDWARE", caption: "Physical 3-DOF 3D-printed end-effector holding two hexagonal game pieces at the CENTERSTAGE backdrop." }
      ]
    },
    {
      id: "slides",
      season: "powerplay",
      seasonLabel: "FTC 17036 · 2022–2023 POWERPLAY",
      title: "Dual-Rail Multi-Stage Linear Slides & Herringbone Cone Claw",
      summary: "Dual-rail multi-stage MiSUMi linear slides with custom printed pulley blocks and a synchronized herringbone-gear claw. Cable maintenance on this lift directly motivated the zero-string DR4B the next season.",
      links: [],
      specs: [
        ["Slides", "Dual-rail multi-stage MiSUMi aluminum slides with custom 3D-printed caps"],
        ["Winch Drive", "Dual base-mounted motors driving synchronized spool drums"],
        ["Claw", "3D-printed herringbone-gear claw for rigid cone gripping"],
        ["Outcome", "NJ Southern League Event Champion · State Finalist Alliance"]
      ],
      notes: [
        ["High-speed vertical reach:", "Balanced dual-motor spool torque with low-friction MiSUMi extrusions and custom printed pulley blocks to cycle cones quickly across autonomous and driver-controlled (teleop) periods."],
        ["Cross-season engineering insight:", "Field maintenance on string-tensioned slides exposed cable wear and re-stringing downtime—directly motivating the zero-string DR4B architecture the following season."],
        ["Season recognition:", "Ran through the 2022–23 season as 17036 won NJ Southern League Event Champion, Control Award, and NJ State Turnpike Division Finalist Alliance."]
      ],
      media: [
        { type: "video", label: "Motion Loop", src: "assets/slides_motion.mp4", poster: "assets/slides_front_iso.png", tag: "TELESCOPING LOOP", caption: "Full extension and retraction cycle of the dual-stage MiSUMi linear slides." },
        { type: "image", label: "Front Iso", src: "assets/slides_front_iso.png", tag: "FRONT ISOMETRIC", caption: "Front isometric assembly showing MiSUMi slides, 3D-printed caps, and herringbone-gear cone claw." },
        { type: "image", label: "Side Ortho", src: "assets/slides_side_ortho.png", tag: "SIDE ORTHO", caption: "Side orthographic view showing base spool drive alignment and angled claw clearance." },
        { type: "image", label: "Rear Spool Drive", src: "assets/slides_rear_iso.png", tag: "REAR SPOOL DRIVE", caption: "Rear isometric view of the dual-motor base winch and structural channel bracing." }
      ]
    }
  ];

  let modalProjectIndex = 0;
  let modalViewIndex = 0;

  const modal = document.getElementById("projectModal");
  const modalSeason = document.getElementById("modalSeason");
  const modalCounter = document.getElementById("modalCounter");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalLinks = document.getElementById("modalLinks");
  const modalStage = document.getElementById("modalStage");
  const modalTag = document.getElementById("modalTag");
  const modalViewName = document.getElementById("modalViewName");
  const modalCaption = document.getElementById("modalCaption");
  const modalViewTabs = document.getElementById("modalViewTabs");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalNotes = document.getElementById("modalNotes");
  const modalToggleVideo = document.getElementById("modalToggleVideo");

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function renderModalMedia() {
    const project = PROJECTS[modalProjectIndex];
    if (!project) return;
    const item = project.media[modalViewIndex];
    if (!item) return;

    const existing = modalStage.querySelector("img, video");
    if (existing) existing.remove();

    let el;
    if (item.type === "video") {
      el = document.createElement("video");
      el.preload = "metadata";
      if (item.poster) el.poster = item.poster;
      el.src = item.src + "#t=0.1";
      el.autoplay = true;
      el.loop = true;
      el.muted = true;
      el.playsInline = true;
      el.controls = true;
    } else {
      el = document.createElement("img");
      el.src = item.src;
      el.alt = item.caption;
    }

    modalStage.classList.toggle("photo-mode", Boolean(item.photo));
    modalStage.insertBefore(el, modalStage.firstChild);

    modalTag.textContent = item.tag;
    if (modalViewName) modalViewName.textContent = item.tag;
    modalCaption.textContent = item.caption;

    if (item.type === "video") {
      modalToggleVideo.style.display = "inline-block";
      modalToggleVideo.textContent = "Pause";
    } else {
      modalToggleVideo.style.display = "none";
    }

    modalViewTabs.querySelectorAll(".view-tab").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === modalViewIndex);
    });
  }

  function resetModalScroll() {
    const scrollBox = modal.querySelector(".modal-scroll");
    if (scrollBox) scrollBox.scrollTop = 0;
    modal.scrollTop = 0;
  }

  function renderModalProject() {
    const project = PROJECTS[modalProjectIndex];
    if (!project) return;

    modalSeason.textContent = project.seasonLabel;
    modalCounter.textContent = "Project " + (modalProjectIndex + 1) + " of " + PROJECTS.length;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalLinks.innerHTML = "";
    project.links.forEach((lnk) => {
      const a = document.createElement("a");
      a.href = lnk.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "onshape-btn mono" + (lnk.secondary ? " secondary" : "");
      a.textContent = lnk.label;
      modalLinks.appendChild(a);
    });
    modalLinks.style.display = project.links.length ? "flex" : "none";

    modalViewTabs.innerHTML = "";
    project.media.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "view-tab mono" + (idx === modalViewIndex ? " active" : "");
      btn.textContent = m.label;
      btn.addEventListener("click", () => {
        modalViewIndex = idx;
        renderModalMedia();
      });
      modalViewTabs.appendChild(btn);
    });

    modalSpecs.innerHTML = "";
    project.specs.forEach(([k, v]) => {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.textContent = k;
      const td = document.createElement("td");
      td.textContent = v;
      tr.appendChild(th);
      tr.appendChild(td);
      modalSpecs.appendChild(tr);
    });

    modalNotes.innerHTML = "";
    project.notes.forEach(([lead, body]) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = lead + " ";
      li.appendChild(strong);
      li.appendChild(document.createTextNode(body));
      modalNotes.appendChild(li);
    });

    renderModalMedia();
    resetModalScroll();
    requestAnimationFrame(resetModalScroll);
  }

  function openProjectModal(projectId) {
    const foundIndex = PROJECTS.findIndex((p) => p.id === projectId);
    modalProjectIndex = foundIndex >= 0 ? foundIndex : 0;
    modalViewIndex = 0;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    renderModalProject();
  }

  function closeProjectModal() {
    resetModalScroll();
    modal.classList.remove("open");
    document.body.style.overflow = "";
    const media = modalStage.querySelector("img, video");
    if (media) media.remove();
  }

  document.querySelectorAll(".project-tile").forEach((tile) => {
    const projectId = tile.dataset.projectOpen;
    if (!projectId) return;
    tile.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openProjectModal(projectId);
    });
    const plate = tile.querySelector(".tile-plate");
    if (plate) {
      plate.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(projectId);
        }
      });
    }
  });

  document.getElementById("modalClose").addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.getElementById("modalPrevProject").addEventListener("click", () => {
    modalProjectIndex = (modalProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
    modalViewIndex = 0;
    renderModalProject();
  });

  document.getElementById("modalNextProject").addEventListener("click", () => {
    modalProjectIndex = (modalProjectIndex + 1) % PROJECTS.length;
    modalViewIndex = 0;
    renderModalProject();
  });

  document.getElementById("modalPrevView").addEventListener("click", () => {
    const project = PROJECTS[modalProjectIndex];
    if (!project) return;
    modalViewIndex = (modalViewIndex - 1 + project.media.length) % project.media.length;
    renderModalMedia();
  });

  document.getElementById("modalNextView").addEventListener("click", () => {
    const project = PROJECTS[modalProjectIndex];
    if (!project) return;
    modalViewIndex = (modalViewIndex + 1) % project.media.length;
    renderModalMedia();
  });

  modalToggleVideo.addEventListener("click", () => {
    const vid = modalStage.querySelector("video");
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      modalToggleVideo.textContent = "Pause";
    } else {
      vid.pause();
      modalToggleVideo.textContent = "Play";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeProjectModal();
    if (e.key === "ArrowLeft") document.getElementById("modalPrevView").click();
    if (e.key === "ArrowRight") document.getElementById("modalNextView").click();
  });

  // Copy email buttons with inline "Copied" state
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const email = btn.dataset.copyEmail;
      const originalLabel = btn.dataset.originalLabel || btn.textContent;
      btn.dataset.originalLabel = originalLabel;

      function markCopied() {
        btn.textContent = "Copied";
        btn.classList.add("copied");
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          btn.textContent = originalLabel;
          btn.classList.remove("copied");
        }, 2000);
        showToast("Copied " + email);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(markCopied, () => fallbackCopy(email, markCopied));
      } else {
        fallbackCopy(email, markCopied);
      }
    });
  });

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      if (onSuccess) onSuccess();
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
