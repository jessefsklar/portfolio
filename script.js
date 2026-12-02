(function () {
  const PROJECTS = [
    {
      id: "dr4b",
      season: "centerstage",
      seasonLabel: "FTC 17036 · 2023–2024 Centerstage",
      title: "3D-Printed Double Reverse Four Bar (DR4B) & Hang Hook",
      summary: "Vertical lift and integrated endgame rigging hook designed in Onshape to replace string-driven linear slides, eliminating cable failures while keeping the center of mass inside the chassis footprint.",
      links: [
        { label: "Open DR4B in Onshape ↗", url: "https://cad.onshape.com/documents/2e3600dfc4b156dc0fa736eb/w/8191c4534c583428a398c174/e/dc2748323ef0efaec3986b7c", secondary: false },
        { label: "Full Robot Assembly in Onshape ↗", url: "https://cad.onshape.com/documents/2e3600dfc4b156dc0fa736eb/w/8191c4534c583428a398c174/e/7e6c9d6f6b847ecf3833d0c9", secondary: true }
      ],
      specs: [
        ["Actuation", "2× 60 RPM goBILDA Yellow Jacket motors, 1:2 geared (30 RPM; <1 rev full extension)"],
        ["Gearing", "3D-printed synchronized herringbone gear pairs"],
        ["Material", "Polymaker PLA Pro · 4–5 walls, triangular infill, 100% infill on hang links"],
        ["Envelope", "Redesigned CAD to clear 14″ stage door for autonomous cycles"]
      ],
      notes: [
        ["Failure & structural iteration:", "Initial partial-infill print snapped during full-robot hang testing; reprinting load-bearing links at 100% infill survived months of match play without wear."],
        ["Material validation:", "Prototyped a CNC leg variant to compare stiffness, then confirmed through load testing that optimized 3D-printed PLA Pro met structural demands with faster turnaround."],
        ["Control integration:", "Paired motor encoders with software hard-stops and a gravity-compensating feedforward hold constant for steady high-backdrop scoring."]
      ],
      media: [
        { type: "video", label: "Motion Loop", src: "assets/dr4b_motion.mp4", tag: "Kinematic Loop", caption: "Full Double Reverse Four Bar lift cycle modeled in Onshape." },
        { type: "image", label: "Translucent Gears", src: "assets/dr4b_translucent_side.png", tag: "Translucent Side", caption: "Translucent side view showing internal 3D-printed herringbone gear mesh and integrated hang hook." },
        { type: "image", label: "Side Ortho", src: "assets/dr4b_solid_side.png", tag: "Side Ortho", caption: "Side orthographic elevation showing linkage geometry and rear rigging hook profile." },
        { type: "image", label: "Isometric", src: "assets/dr4b_iso_top.jpg", tag: "Isometric Assembly", caption: "Isometric view of the dual-side DR4B mounted to vertical goBILDA channels." },
        { type: "image", label: "Extended Iso", src: "assets/dr4b_iso_extended.png", tag: "Extended Isometric", caption: "Extended lift posture showing parallel linkage alignment and herringbone gear towers." },
        { type: "image", label: "Front Ortho", src: "assets/dr4b_front_ortho.png", tag: "Front Ortho", caption: "Front orthographic view highlighting left/right symmetry and compact internal spacing." },
        { type: "image", label: "Built Hardware", photo: true, src: "assets/robot_dr4b_built.jpg", tag: "Built Hardware", caption: "Competition-ready FTC 17036 robot showing the 3D-printed DR4B lift, herringbone gears, and 3D-printed side panels." }
      ]
    },
    {
      id: "ee",
      season: "centerstage",
      seasonLabel: "FTC 17036 · 2023–2024 Centerstage",
      title: "3-Jointed Dual-Pixel End-Effector & Active Intake",
      summary: "Servo-actuated two-stage arm and dual-pixel claw paired with a five-iteration active intake and modular alignment tray that indexes game elements inside the robot for repeatable handoff.",
      links: [
        { label: "Inspect Full Robot in Onshape ↗", url: "https://cad.onshape.com/documents/2e3600dfc4b156dc0fa736eb/w/8191c4534c583428a398c174/e/7e6c9d6f6b847ecf3833d0c9", secondary: false }
      ],
      specs: [
        ["Payload", "Simultaneous 2-pixel capture, transfer, and backdrop deposit"],
        ["Servos", "2× Axon MAX servos with external analog position feedback"],
        ["Iterations", "5 intake revisions: Gecko wheels → Tubing → TPU Ninja Stars → Hybrid"],
        ["Modular DFM", "Swappable internal pixel steering guides inside reusable tray"]
      ],
      notes: [
        ["Iterative prototyping:", "Progressed from heavy goBILDA Gecko wheels through surgical tubing and TPU 3D-printed ninja stars before CADing a hybrid ramp-and-tubing intake that balanced speed with jam resistance."],
        ["Waste-reducing tray geometry:", "Separated pixel steering guides as snap-in inserts inside the main tray so alignment geometry could be tuned without reprinting the full housing."],
        ["Automated handoff:", "Arm transitions ran on a single-button finite state machine synchronized with an auto-retracting intake to eliminate floor drag during transit."]
      ],
      media: [
        { type: "image", label: "Stowed Pickup", src: "assets/ee_stowed_iso.jpg", tag: "Stowed Pickup Iso", caption: "Stowed end-effector picking two hexagonal pixels from the modular intake tray." },
        { type: "image", label: "Deployed Scoring", src: "assets/ee_deployed_iso.png", tag: "Deployed Scoring", caption: "Two-stage servo arm deployed out of the robot holding two pixels for backdrop placement." },
        { type: "image", label: "Side Ortho", src: "assets/ee_side_ortho.png", tag: "Side Ortho", caption: "Side orthographic profile showing intake ramp geometry and extended wrist angle." },
        { type: "image", label: "Top Layout", src: "assets/ee_top_ortho.png", tag: "Top Layout", caption: "Top orthographic view detailing dual-servo arm layout, Yellow Jacket motor, and pixel tray nesting." },
        { type: "image", label: "Built Hardware", photo: true, src: "assets/robot_ee_built.jpg", tag: "Built Hardware", caption: "Physical 3-jointed 3D-printed end-effector holding two pixels positioned at the CENTERSTAGE backdrop." }
      ]
    },
    {
      id: "slides",
      season: "powerplay",
      seasonLabel: "FTC 17036 · 2022–2023 Powerplay",
      title: "Dual-Stage MiSUMi Linear Slides & Herringbone Cone Claw",
      summary: "High-reach vertical telescoping lift and synchronized 3D-printed herringbone-gear claw engineered for fast cone stacking on high junctions during the 2022–2023 Powerplay season.",
      links: [],
      specs: [
        ["Slides", "Dual multi-stage MiSUMi aluminum slides with custom 3D-printed caps"],
        ["Winch Drive", "Dual base-mounted motors driving synchronized spool drums"],
        ["Claw", "3D-printed herringbone-gear claw for rigid cone gripping"],
        ["Outcome", "NJ Southern League Event Champion · State Finalist Alliance"]
      ],
      notes: [
        ["High-speed vertical reach:", "Balanced dual-motor spool torque with low-friction MiSUMi extrusions and custom printed pulley blocks to cycle cones quickly in autonomous and teleop."],
        ["Cross-season engineering insight:", "Field maintenance on string-tensioned slides exposed cable wear and re-stringing downtime—directly motivating the zero-string DR4B architecture the following season."],
        ["Season recognition:", "Powered 17036 to NJ Southern League Tournament Event Champion, Control Award Winner, and NJ State Championship Turnpike Division Finalist Alliance."]
      ],
      media: [
        { type: "video", label: "Motion Loop", src: "assets/slides_motion.mp4", tag: "Telescoping Loop", caption: "Full extension and retraction cycle of the dual-stage MiSUMi linear slides." },
        { type: "image", label: "Front Iso", src: "assets/slides_front_iso.png", tag: "Front Isometric", caption: "Front isometric assembly showing MiSUMi slides, 3D-printed caps, and herringbone-gear cone claw." },
        { type: "image", label: "Side Ortho", src: "assets/slides_side_ortho.png", tag: "Side Ortho", caption: "Side orthographic view showing base spool drive alignment and angled claw clearance." },
        { type: "image", label: "Rear Spool Drive", src: "assets/slides_rear_iso.png", tag: "Rear Spool Drive", caption: "Rear isometric view of the dual-motor base winch and structural channel bracing." }
      ]
    }
  ];

  let activeFilter = "all";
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

  function getVisibleProjects() {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.season === activeFilter);
  }

  function renderModalMedia() {
    const visible = getVisibleProjects();
    const project = visible[modalProjectIndex];
    if (!project) return;
    const item = project.media[modalViewIndex];
    if (!item) return;

    const existing = modalStage.querySelector("img, video");
    if (existing) existing.remove();

    let el;
    if (item.type === "video") {
      el = document.createElement("video");
      el.src = item.src;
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

  function renderModalProject() {
    const visible = getVisibleProjects();
    const project = visible[modalProjectIndex];
    if (!project) return;

    modalSeason.textContent = project.seasonLabel;
    modalCounter.textContent = "Project " + (modalProjectIndex + 1) + " of " + visible.length;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalLinks.innerHTML = "";
    project.links.forEach((lnk) => {
      const a = document.createElement("a");
      a.href = lnk.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "onshape-btn" + (lnk.secondary ? " secondary" : "");
      a.textContent = lnk.label;
      modalLinks.appendChild(a);
    });
    modalLinks.style.display = project.links.length ? "flex" : "none";

    modalViewTabs.innerHTML = "";
    project.media.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "view-tab" + (idx === modalViewIndex ? " active" : "");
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

    const scrollBox = modal.querySelector(".modal-scroll");
    if (scrollBox) scrollBox.scrollTop = 0;

    renderModalMedia();
  }

  function openProjectModal(projectId) {
    const visible = getVisibleProjects();
    const foundIndex = visible.findIndex((p) => p.id === projectId);
    modalProjectIndex = foundIndex >= 0 ? foundIndex : 0;
    modalViewIndex = 0;
    renderModalProject();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    const media = modalStage.querySelector("img, video");
    if (media) media.remove();
  }

  document.querySelectorAll("[data-project-open]").forEach((tile) => {
    tile.addEventListener("click", () => openProjectModal(tile.dataset.projectOpen));
  });

  document.getElementById("modalClose").addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.getElementById("modalPrevProject").addEventListener("click", () => {
    const len = getVisibleProjects().length;
    modalProjectIndex = (modalProjectIndex - 1 + len) % len;
    modalViewIndex = 0;
    renderModalProject();
  });

  document.getElementById("modalNextProject").addEventListener("click", () => {
    const len = getVisibleProjects().length;
    modalProjectIndex = (modalProjectIndex + 1) % len;
    modalViewIndex = 0;
    renderModalProject();
  });

  document.getElementById("modalPrevView").addEventListener("click", () => {
    const project = getVisibleProjects()[modalProjectIndex];
    if (!project) return;
    const len = project.media.length;
    modalViewIndex = (modalViewIndex - 1 + len) % len;
    renderModalMedia();
  });

  document.getElementById("modalNextView").addEventListener("click", () => {
    const project = getVisibleProjects()[modalProjectIndex];
    if (!project) return;
    const len = project.media.length;
    modalViewIndex = (modalViewIndex + 1) % len;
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

  // Season filter tabs
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".project-tile").forEach((tile) => {
        const show = activeFilter === "all" || tile.dataset.season === activeFilter;
        tile.classList.toggle("hidden", !show);
      });
    });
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
