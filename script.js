/* ==========================================================================
   Prevencija vršnjačkog nasilja — Application JavaScript
   ========================================================================== */

const prefersReducedMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches === true;

/* ------------------------------------------------------------------ */
/* Mobile navigation                                                  */
/* ------------------------------------------------------------------ */
(function initMobileNav() {
  const btn = document.querySelector(".mobile-menu-btn");
  const panel = document.getElementById("mobile-menu");
  const overlay = document.getElementById("nav-overlay");
  if (!btn || !panel || !overlay) return;

  let open = false;

  function setOpen(isOpen) {
    open = isOpen;
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Zatvori navigaciju" : "Otvori navigaciju");
    panel.classList.toggle("open", open);
    overlay.classList.toggle("visible", open);
    document.body.style.overflow = open ? "hidden" : "";
    btn.innerHTML = open
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
  }

  btn.addEventListener("click", () => setOpen(!open));
  overlay.addEventListener("click", () => setOpen(false));

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setOpen(false);
      btn.focus();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      btn.focus();
    }
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 1200 && open) setOpen(false);
    },
    { passive: true }
  );
})();

/* ------------------------------------------------------------------ */
/* Scroll reveal animations                                           */
/* ------------------------------------------------------------------ */
(function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();

/* ------------------------------------------------------------------ */
/* Back to top                                                        */
/* ------------------------------------------------------------------ */
(function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  function update() {
    if (window.scrollY > 300) btn.classList.add("visible");
    else btn.classList.remove("visible");
  }

  window.addEventListener("scroll", update, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  update();
})();

/* ------------------------------------------------------------------ */
/* Smooth anchor scroll                                               */
/* ------------------------------------------------------------------ */
(function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
        history.pushState(null, null, id);
      }
    });
  });
})();

/* ------------------------------------------------------------------ */
/* Interactive quiz                                                   */
/* ------------------------------------------------------------------ */
(function initQuiz() {
  const form = document.getElementById("quiz-form");
  if (!form) return;

  const questions = [
    {
      id: "q1",
      text: "Da li je ismijavanje nekoga zbog njegovog izgleda oblik nasilja?",
      correct: "da",
      options: [
        { value: "da", label: "Da" },
        { value: "ne", label: "Ne" },
      ],
    },
    {
      id: "q2",
      text: "Da li dijeljenje ponižavajućih fotografija bez dozvole može predstavljati cyberbullying?",
      correct: "da",
      options: [
        { value: "da", label: "Da" },
        { value: "ne", label: "Ne" },
      ],
    },
    {
      id: "q3",
      text: "Da li osoba koja doživljava nasilje treba sama riješiti problem?",
      correct: "ne",
      options: [
        { value: "da", label: "Da" },
        { value: "ne", label: "Ne" },
      ],
    },
    {
      id: "q4",
      text: "Šta je najbolje uraditi kada vidiš nasilje?",
      correct: "odrasla",
      options: [
        { value: "smijanje", label: "Smijati se" },
        { value: "ignorisanje", label: "Ignorisati sve" },
        { value: "odrasla", label: "Obratiti se odrasloj osobi i pružiti podršku kada je sigurno" },
      ],
    },
    {
      id: "q5",
      text: "Da li je prijavljivanje nasilja znak slabosti?",
      correct: "ne",
      options: [
        { value: "da", label: "Da" },
        { value: "ne", label: "Ne" },
      ],
    },
  ];

  let current = 0;
  let score = 0;
  let answered = false;

  const progressEl = document.getElementById("quiz-progress");
  const questionBlock = document.getElementById("quiz-question-block");
  const questionText = document.getElementById("quiz-question");
  const optionsContainer = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("quiz-next");
  const scoreBox = document.getElementById("quiz-score");
  const scoreValue = document.getElementById("quiz-score-value");
  const scoreMessage = document.getElementById("quiz-message");
  const restartBtn = document.getElementById("quiz-restart");

  function render() {
    answered = false;
    const q = questions[current];

    if (progressEl) progressEl.textContent = `Pitanje ${current + 1} od ${questions.length}`;
    if (questionText) questionText.textContent = q.text;

    questionBlock.classList.remove("exit");
    optionsContainer.innerHTML = "";

    q.options.forEach((opt) => {
      const id = `opt-${q.id}-${opt.value}`;
      const label = document.createElement("label");
      label.className = "option-btn";
      label.htmlFor = id;

      const input = document.createElement("input");
      input.type = "radio";
      input.name = q.id;
      input.id = id;
      input.value = opt.value;
      input.addEventListener("change", () => selectOption(opt));

      const check = document.createElement("span");
      check.className = "option-check";

      const text = document.createElement("span");
      text.textContent = opt.label;

      label.appendChild(input);
      label.appendChild(check);
      label.appendChild(text);
      optionsContainer.appendChild(label);
    });

    if (feedbackEl) feedbackEl.style.display = "none";
    if (nextBtn) {
      nextBtn.style.display = "none";
      nextBtn.disabled = true;
    }
    if (scoreBox) scoreBox.classList.remove("show");
  }

  function selectOption(opt) {
    if (answered) return;
    answered = true;

    const q = questions[current];
    const isCorrect = opt.value === q.correct;
    if (isCorrect) score++;

    const labels = optionsContainer.querySelectorAll(".option-btn");
    labels.forEach((label) => {
      const input = label.querySelector("input");
      if (!input) return;
      const correctVal = q.correct;

      if (input.value === correctVal) {
        label.classList.add("correct");
      }
      if (input.value === opt.value && !isCorrect) {
        label.classList.add("wrong");
      }
      input.disabled = true;
    });

    if (feedbackEl) {
      feedbackEl.textContent = isCorrect
        ? "Tačno! Odlično ste razumjeli."
        : "Nije tačno. Pokušajte ponovno razmisliti o ovoj situaciji.";
      feedbackEl.className = "feedback " + (isCorrect ? "correct" : "wrong");
      feedbackEl.style.display = "block";
    }

    if (nextBtn) {
      nextBtn.style.display = "inline-flex";
      nextBtn.disabled = false;
    }
  }

  function nextQuestion() {
    if (current < questions.length - 1) {
      questionBlock.classList.add("exit");
      setTimeout(() => {
        current++;
        render();
      }, 350);
    } else {
      showScore();
    }
  }

  function showScore() {
    optionsContainer.innerHTML = "";
    if (questionText) questionText.style.display = "none";
    if (feedbackEl) feedbackEl.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
    if (progressEl) progressEl.textContent = "Kviz završen";

    let msg = "";
    if (score === questions.length) {
      msg = "Odlično! Prepoznajete nasilje i znate kako reagovati.";
    } else if (score >= 3) {
      msg = "Dobro rad! Još malo pa ćete znati sve važne stvari.";
    } else {
      msg = "Ne brinite, važno je da se učite i pitate.";
    }

    if (scoreValue) scoreValue.textContent = `${score}`;
    if (scoreMessage) scoreMessage.textContent = msg;
    if (scoreBox) scoreBox.classList.add("show");
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", nextQuestion);
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      current = 0;
      score = 0;
      answered = false;
      questionText.style.display = "";
      scoreBox.classList.remove("show");
      render();
    });
  }

  render();
})();

/* ------------------------------------------------------------------ */
/* Myths — click to reveal                                            */
/* ------------------------------------------------------------------ */
(function initMyths() {
  document.querySelectorAll(".myth-card").forEach((card) => {
    const btn = card.querySelector(".reveal-btn");
    const fact = card.querySelector(".fact");
    if (!btn || !fact) return;

    let revealed = false;

    btn.addEventListener("click", () => {
      revealed = !revealed;
      card.classList.toggle("revealed", revealed);
      btn.setAttribute("aria-expanded", revealed);
      btn.textContent = revealed ? "Sakrij činjenicu" : "Otkrij činjenicu";
    });
  });
})();

/* ------------------------------------------------------------------ */
/* Checklist — visual check state                                     */
/* ------------------------------------------------------------------ */
(function initChecklist() {
  document.querySelectorAll(".checklist input").forEach((input) => {
    input.addEventListener("change", () => {
      const label = input.closest("label");
      if (!label) return;
      if (input.checked) {
        label.classList.add("checked");
      } else {
        label.classList.remove("checked");
      }
    });
  });
})();

/* ------------------------------------------------------------------ */
/* Header scroll effect                                               */
/* ------------------------------------------------------------------ */
(function initHeaderEffect() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  let lastScroll = 0;
  window.addEventListener(
    "scroll",
    () => {
      const scroll = window.scrollY;
      if (scroll > lastScroll && scroll > 100) {
        header.style.transform = "translateY(-100%)";
      } else {
        header.style.transform = "translateY(0)";
      }
      lastScroll = scroll;
    },
    { passive: true }
  );
})();

/* ------------------------------------------------------------------ */
/* Hero 3D Scene — Three.js                                           */
/* ------------------------------------------------------------------ */
(function initHero3D() {
  if (prefersReducedMotion) return;
  const container = document.querySelector(".hero");
  if (!container || typeof THREE === "undefined") return;

  const sceneWrapper = document.createElement("div");
  sceneWrapper.className = "scene-3d";
  sceneWrapper.style.position = "absolute";
  sceneWrapper.style.inset = "0";
  sceneWrapper.style.zIndex = "1";
  sceneWrapper.style.pointerEvents = "none";
  container.prepend(sceneWrapper);

  let camera, scene3d, mesh, renderer, raycaster, mouse;
  let material;

  function init() {
    camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 120;

    scene3d = new THREE.Scene();
    scene3d.fog = new THREE.FogExp2(0xf5f7fa, 0.002);

    const geometry = new THREE.IcosahedronGeometry(14, 0);
    material = new THREE.MeshStandardMaterial({
      color: 0x5476a8,
      wireframe: true,
      flatShading: true
    });
    mesh = new THREE.Mesh(geometry, material);
    scene3d.add(mesh);

    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(50, 50, 50);
    scene3d.add(pointLight);
    scene3d.add(new THREE.AmbientLight(0xffffff, 0.6));

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    sceneWrapper.appendChild(renderer.domElement);

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    animate();
  }

  function onResize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function onMouseMove(event) {
    const rect = container.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function animate() {
    requestAnimationFrame(animate);
    mesh.rotation.x += 0.004;
    mesh.rotation.y += 0.006;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObject(mesh);
    if (intersects.length > 0) {
      material.color.setHex(0x75c8d6);
    } else {
      material.color.setHex(0x5476a8);
    }

    renderer.render(scene3d, camera);
  }

  init();
})();
