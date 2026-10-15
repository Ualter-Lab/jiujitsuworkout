// ===== Workout data =====
// videoKey: shared video identifier — same movement, same video on every day
const WORKOUT_DAYS = [
  {
    id: "monday",
    weekday: 1,
    short: "Seg",
    name: "Segunda",
    focus: "Peito + Tríceps",
    exercises: [
      { id: "seg-supino-reto", videoKey: "bench-press", name: "Supino reto", scheme: "4×8–10" },
      { id: "seg-supino-inclinado-halteres", videoKey: "db-incline-press", name: "Supino inclinado com halteres", scheme: "3×10", note: "Una os halteres no topo e aperte 1s" },
      { id: "seg-peck-deck", videoKey: "pec-deck", name: "Peck deck (voador)", scheme: "3×12", note: "Segure 1–2s com os braços juntos" },
      { id: "seg-triceps-corda", videoKey: "triceps-rope", name: "Tríceps corda", scheme: "3×12" },
      { id: "seg-triceps-testa", videoKey: "skull-crusher", name: "Tríceps testa", scheme: "3×10" },
    ],
  },
  {
    id: "tuesday",
    weekday: 2,
    short: "Ter",
    name: "Terça",
    focus: "Costas + Bíceps",
    exercises: [
      { id: "ter-puxada-frontal", videoKey: "lat-pulldown", name: "Puxada frontal", scheme: "4×8–10" },
      { id: "ter-remada-curvada", videoKey: "barbell-row", name: "Remada curvada", scheme: "3×10" },
      { id: "ter-remada-baixa", videoKey: "seated-row", name: "Remada baixa", scheme: "3×10" },
      { id: "ter-rosca-direta", videoKey: "barbell-curl", name: "Rosca direta", scheme: "3×10" },
      { id: "ter-rosca-martelo", videoKey: "hammer-curl", name: "Rosca martelo", scheme: "3×12" },
    ],
  },
  {
    id: "thursday",
    weekday: 4,
    short: "Qui",
    name: "Quinta",
    focus: "Braços + Pernas leve",
    exercises: [
      { id: "sab-rosca-alternada", videoKey: "alternating-curl", name: "Rosca alternada", scheme: "3×12" },
      { id: "sab-triceps-frances", videoKey: "french-press", name: "Tríceps francês", scheme: "3×12" },
      { id: "sab-rosca-concentrada", videoKey: "concentration-curl", name: "Rosca concentrada", scheme: "2×12" },
      { id: "sab-afundo", videoKey: "db-lunge", name: "Afundo", scheme: "3×12" },
      { id: "sab-stiff", videoKey: "stiff", name: "Stiff", scheme: "3×10" },
      { id: "sab-panturrilha-sentado", videoKey: "seated-calf-raise", name: "Panturrilha sentado", scheme: "3×15" },
    ],
  },
  {
    id: "friday",
    weekday: 5,
    short: "Sex",
    name: "Sexta",
    focus: "Peito + Costas",
    exercises: [
      { id: "sex-supino-inclinado", videoKey: "incline-bench", name: "Supino inclinado", scheme: "3×10" },
      { id: "sex-crossover", videoKey: "cable-crossover", name: "Crossover (mãos se cruzando)", scheme: "3×12–15", note: "Polia na altura do peito, cruze as mãos e aperte 1–2s" },
      { id: "sex-barra-fixa", videoKey: "pullup", name: "Barra fixa ou puxada", scheme: "3×8–10" },
      { id: "sex-remada-unilateral", videoKey: "one-arm-row", name: "Remada unilateral", scheme: "3×10" },
      { id: "sex-pullover", videoKey: "pullover", name: "Pullover", scheme: "3×12" },
    ],
  },
  {
    id: "saturday",
    weekday: 6,
    short: "Sáb",
    name: "Sábado",
    focus: "Perna completa",
    exercises: [
      { id: "qui-agachamento", videoKey: "squat", name: "Agachamento", scheme: "4×8–10" },
      { id: "qui-leg-press", videoKey: "leg-press", name: "Leg press", scheme: "3×12" },
      { id: "qui-extensora", videoKey: "leg-extension", name: "Cadeira extensora", scheme: "3×12" },
      { id: "qui-flexora", videoKey: "leg-curl", name: "Mesa flexora", scheme: "3×12" },
      { id: "qui-panturrilha-em-pe", videoKey: "standing-calf-raise", name: "Panturrilha em pé", scheme: "4×15" },
    ],
  },
];

const RULES = [
  {
    title: "Séries e descanso",
    items: [
      "Descanse entre <strong>60 e 90 segundos</strong> entre as séries",
      "Chegue na <strong>falha técnica</strong> na última série de cada exercício",
    ],
  },
  {
    title: "Progressão",
    items: [
      "Aumente a carga quando completar <strong>todas as repetições</strong> de todas as séries",
    ],
  },
  {
    title: "Antes de treinar",
    items: ["Aqueça de <strong>5 a 10 minutos</strong> antes de começar"],
  },
  {
    title: "Recuperação",
    items: [
      "Durma de <strong>7 a 8 horas</strong> por noite",
      "Coma proteína suficiente ao longo do dia",
      "Descanso: <strong>quarta e domingo</strong>",
    ],
  },
];

// ===== Persistence (localStorage) =====
const storage = {
  read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
};

const VIDEOS_KEY = "workout-videos";
const LOADS_KEY = "workout-loads";
const DONE_KEY = "workout-done";

// Old per-day ids → new shared videoKeys (keeps videos saved before this update)
const LEGACY_VIDEO_IDS = {
  "mon-bench": "bench-press",
  "mon-weighted-pullup": "pullup",
  "mon-barbell-row": "barbell-row",
  "mon-ohp": "overhead-press",
  "mon-dips": "dips",
  "mon-farmers-walk": "farmers-walk",
  "mon-dead-hang": "dead-hang",
  "tue-squat": "squat",
  "tue-rdl": "rdl",
  "tue-lunge": "db-lunge",
  "tue-calf-raise": "standing-calf-raise",
  "tue-weighted-plank": "weighted-plank",
  "tue-leg-raise": "leg-raise",
  "wed-speed-bench": "speed-bench",
  "wed-pullup": "pullup",
  "wed-seated-row": "seated-row",
  "wed-face-pull": "face-pull",
  "wed-hammer-curl": "hammer-curl",
  "wed-triceps-rope": "triceps-rope",
  "wed-towel-hang": "towel-hang",
  "thu-deadlift": "deadlift",
  "thu-incline-bench": "incline-bench",
  "thu-pullup": "pullup",
  "thu-ohp": "overhead-press",
  "thu-heavy-farmers": "farmers-walk",
  "thu-cable-crunch": "cable-crunch",
  "fri-bench": "bench-press",
  "fri-one-arm-row": "one-arm-row",
  "fri-pullup": "pullup",
  "fri-curl": "barbell-curl",
  "fri-french-press": "french-press",
  "fri-dead-hang": "dead-hang",
  "fri-wrist-roller": "wrist-roller",
};

function migrateLegacyVideos() {
  const videos = storage.read(VIDEOS_KEY, {});
  let changed = false;
  for (const [oldId, videoKey] of Object.entries(LEGACY_VIDEO_IDS)) {
    if (videos[oldId]) {
      if (!videos[videoKey]) videos[videoKey] = videos[oldId];
      delete videos[oldId];
      changed = true;
    }
  }
  if (changed) storage.write(VIDEOS_KEY, videos);
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

// Done state resets automatically every day
function readDoneState() {
  const saved = storage.read(DONE_KEY, null);
  if (!saved || saved.date !== todayKey()) {
    return { date: todayKey(), items: {} };
  }
  return saved;
}

// ===== Video helpers =====
function parseYouTubeId(url) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/
  );
  return match ? match[1] : null;
}

function isValidUrl(url) {
  return /^https?:\/\//i.test(url);
}

// ===== Rendering =====
const app = document.getElementById("app");
const tabsNav = document.getElementById("day-tabs");

function renderTabs(activeId) {
  tabsNav.innerHTML = "";
  const tabs = [...WORKOUT_DAYS, { id: "rules", short: "Regras" }];

  for (const tab of tabs) {
    const btn = document.createElement("button");
    btn.className = "tab-btn" + (tab.id === activeId ? " active" : "");
    btn.textContent = tab.short;
    btn.addEventListener("click", () => selectTab(tab.id));
    tabsNav.appendChild(btn);
  }
}

function selectTab(id) {
  renderTabs(id);
  if (id === "rules") {
    renderRules();
  } else {
    renderDay(WORKOUT_DAYS.find((d) => d.id === id));
  }
}

function renderRules() {
  app.innerHTML = "";
  const title = document.createElement("h2");
  title.className = "day-title";
  title.textContent = "📋 Regras do treino";
  app.appendChild(title);

  for (const section of RULES) {
    const box = document.createElement("section");
    box.className = "rules-section";
    box.innerHTML = `<h3>${section.title}</h3><ul>${section.items
      .map((item) => `<li>${item}</li>`)
      .join("")}</ul>`;
    app.appendChild(box);
  }
}

function renderDay(day) {
  app.innerHTML = "";

  const title = document.createElement("h2");
  title.className = "day-title";
  title.textContent = day.name;
  app.appendChild(title);

  const focus = document.createElement("p");
  focus.className = "day-focus";
  focus.textContent = day.focus;
  app.appendChild(focus);

  const progress = document.createElement("div");
  progress.className = "progress-wrap";
  progress.innerHTML = `
    <div class="progress-label"></div>
    <div class="progress-bar"><div class="progress-fill"></div></div>
  `;
  app.appendChild(progress);

  for (const exercise of day.exercises) {
    app.appendChild(buildExerciseCard(exercise, day));
  }

  updateProgress(day);
}

function updateProgress(day) {
  const done = readDoneState();
  const total = day.exercises.length;
  const completed = day.exercises.filter((e) => done.items[e.id]).length;

  const label = app.querySelector(".progress-label");
  const fill = app.querySelector(".progress-fill");
  if (!label || !fill) return;

  label.textContent = `${completed} de ${total} exercícios concluídos hoje`;
  fill.style.width = `${(completed / total) * 100}%`;
}

function buildExerciseCard(exercise, day) {
  const card = document.createElement("article");
  card.className = "exercise-card";

  const doneState = readDoneState();
  if (doneState.items[exercise.id]) card.classList.add("done");

  // --- Header: checkbox + name + load input ---
  const header = document.createElement("div");
  header.className = "exercise-header";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "exercise-check";
  checkbox.checked = Boolean(doneState.items[exercise.id]);
  checkbox.setAttribute("aria-label", `Concluir ${exercise.name}`);
  checkbox.addEventListener("change", () => {
    const state = readDoneState();
    state.items[exercise.id] = checkbox.checked;
    storage.write(DONE_KEY, state);
    card.classList.toggle("done", checkbox.checked);
    updateProgress(day);
  });

  const info = document.createElement("div");
  info.className = "exercise-info";

  const name = document.createElement("div");
  name.className = "exercise-name";
  name.textContent = exercise.name;
  info.appendChild(name);

  if (exercise.note) {
    const note = document.createElement("div");
    note.className = "exercise-note";
    note.textContent = exercise.note;
    info.appendChild(note);
  }

  const badges = document.createElement("div");
  badges.className = "badges";
  badges.appendChild(buildBadge(exercise.scheme, "badge-scheme"));
  if (exercise.grip) badges.appendChild(buildBadge("✊ Pegada", "badge-grip"));
  if (exercise.core) badges.appendChild(buildBadge("Core", "badge-core"));
  info.appendChild(badges);

  const loadWrap = document.createElement("div");
  loadWrap.className = "load-wrap";
  const loadInput = document.createElement("input");
  loadInput.type = "number";
  loadInput.inputMode = "decimal";
  loadInput.className = "load-input";
  loadInput.placeholder = "—";
  loadInput.setAttribute("aria-label", `Carga de ${exercise.name} em kg`);
  const loads = storage.read(LOADS_KEY, {});
  if (loads[exercise.id] != null) loadInput.value = loads[exercise.id];
  loadInput.addEventListener("change", () => {
    const current = storage.read(LOADS_KEY, {});
    current[exercise.id] = loadInput.value;
    storage.write(LOADS_KEY, current);
  });
  const unit = document.createElement("span");
  unit.className = "load-unit";
  unit.textContent = "kg";
  loadWrap.append(loadInput, unit);

  header.append(checkbox, info, loadWrap);
  card.appendChild(header);

  // --- Video section ---
  const videoSection = document.createElement("div");
  videoSection.className = "video-section";
  card.appendChild(videoSection);
  renderVideoSection(videoSection, exercise);

  return card;
}

function buildBadge(text, className) {
  const badge = document.createElement("span");
  badge.className = `badge ${className}`;
  badge.textContent = text;
  return badge;
}

function renderVideoSection(container, exercise) {
  container.innerHTML = "";
  const videos = storage.read(VIDEOS_KEY, {});
  const url = videos[exercise.videoKey];

  if (url) {
    const videoId = parseYouTubeId(url);

    if (videoId) {
      const frame = document.createElement("div");
      frame.className = "video-frame";
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
      iframe.title = `Vídeo: ${exercise.name}`;
      iframe.allow = "accelerometer; encrypted-media; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      frame.appendChild(iframe);
      container.appendChild(frame);
    } else {
      // Non-YouTube link: show it as a clickable link
      const link = document.createElement("a");
      link.className = "video-link";
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "🔗 Abrir vídeo do exercício";
      container.appendChild(link);
    }

    const actions = document.createElement("div");
    actions.className = "video-actions";

    const changeBtn = document.createElement("button");
    changeBtn.className = "btn";
    changeBtn.textContent = "Trocar vídeo";
    changeBtn.addEventListener("click", () => showVideoForm(container, exercise));

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn btn-danger";
    removeBtn.textContent = "Remover";
    removeBtn.addEventListener("click", () => {
      const current = storage.read(VIDEOS_KEY, {});
      delete current[exercise.videoKey];
      storage.write(VIDEOS_KEY, current);
      renderVideoSection(container, exercise);
    });

    actions.append(changeBtn, removeBtn);
    container.appendChild(actions);
  } else {
    const addBtn = document.createElement("button");
    addBtn.className = "btn";
    addBtn.textContent = "🎥 Adicionar vídeo";
    addBtn.addEventListener("click", () => showVideoForm(container, exercise));
    container.appendChild(addBtn);
  }
}

function showVideoForm(container, exercise) {
  container.innerHTML = "";

  const form = document.createElement("form");
  form.className = "video-form";

  const input = document.createElement("input");
  input.type = "url";
  input.className = "video-input";
  input.placeholder = "Cole o link do YouTube aqui";
  input.required = true;

  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "btn btn-primary";
  saveBtn.textContent = "Salvar";

  form.append(input, saveBtn);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = input.value.trim();
    if (!isValidUrl(url)) {
      input.setCustomValidity("Cole um link válido começando com http:// ou https://");
      input.reportValidity();
      return;
    }
    const videos = storage.read(VIDEOS_KEY, {});
    videos[exercise.videoKey] = url;
    storage.write(VIDEOS_KEY, videos);
    renderVideoSection(container, exercise);
  });

  input.addEventListener("input", () => input.setCustomValidity(""));

  const hint = document.createElement("p");
  hint.className = "video-hint";
  hint.textContent = "O vídeo vale para este exercício em todos os dias da semana.";

  container.append(form, hint);
  input.focus();
}

// ===== Init =====
function init() {
  migrateLegacyVideos();

  const now = new Date();

  const todayLabel = document.getElementById("today-label");
  todayLabel.textContent = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const weekday = now.getDay(); // 0 = domingo, 6 = sábado
  const todayWorkout = WORKOUT_DAYS.find((d) => d.weekday === weekday);

  if (todayWorkout) {
    selectTab(todayWorkout.id);
  } else {
    // Rest day: show the next workout with a rest banner on top
    const nextWorkout = findNextWorkout(weekday);
    selectTab(nextWorkout.id);
    const banner = document.createElement("div");
    banner.className = "rest-banner";
    banner.textContent = `🧘 Hoje é descanso. Próximo treino: ${nextWorkout.name}.`;
    app.prepend(banner);
  }
}

function findNextWorkout(weekday) {
  for (let offset = 1; offset <= 7; offset++) {
    const day = (weekday + offset) % 7;
    const workout = WORKOUT_DAYS.find((d) => d.weekday === day);
    if (workout) return workout;
  }
  return WORKOUT_DAYS[0];
}

init();