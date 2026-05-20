/**
 * Lógica de la Aplicación del Planificador del Camino de Santiago
 * Gestiona el reproductor atmosférico Web Audio, el itinerario dinámico,
 * el peso de equipaje en tiempo real, las tarjetas de experiencia y el cambio de rutas.
 */

// ==========================================================================
// ESTADO GLOBAL DE LA APLICACIÓN
// ==========================================================================
const AppState = {
  activeRouteId: "frances-largo",
  activeRoute: null,
  expandedStages: {},
  itinerary: {
    startStageNum: 1,
    endStageNum: 8,
    pace: 20, // km/día
  },
  packing: {
    userWeight: 70, // kg
    checkedItems: {} // name: boolean
  },
  experienceFilter: "todos",
  packingFilter: "todos"
};

// ==========================================================================
// SISTEMA DE AUDIO ATMOSFÉRICO DE PEREGRINO (SÍNTESIS WEB AUDIO API)
// ==========================================================================
let audioCtx = null;
let isAudioPlaying = false;
let masterGainNode = null;

// Nodos de Audio
let noiseSource = null;
let rainFilter = null;
let rainGainNode = null;
let birdsGainNode = null;
let bellsGainNode = null;

// Estados de canales
let rainActive = true;
let birdsActive = true;
let bellsActive = true;

// Volúmenes de referencia
const RAIN_DEFAULT_VOL = 0.15;
const BIRDS_DEFAULT_VOL = 0.08;
const BELLS_DEFAULT_VOL = 0.08;

/**
 * Inicializa el contexto de Audio en respuesta a una interacción del usuario.
 * Cumple con las políticas de auto-reproducción de navegadores modernos.
 */
function initWebAudio() {
  if (audioCtx) return;

  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Nodo de ganancia maestro para control global de volumen y transiciones suaves
    masterGainNode = audioCtx.createGain();
    masterGainNode.gain.setValueAtTime(0, audioCtx.currentTime); // Inicia silenciado
    masterGainNode.connect(audioCtx.destination);
    
    // 1. GENERADOR DE LLUVIA DE GALICIA (Ruido blanco de baja frecuencia)
    const bufferSize = audioCtx.sampleRate * 2; // 2 segundos de buffer
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const channelData = noiseBuffer.getChannelData(0);
    
    // Rellenamos el buffer con ruido blanco
    for (let i = 0; i < bufferSize; i++) {
      channelData[i] = Math.random() * 2 - 1;
    }
    
    noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;
    
    // Filtro Pasa Bajos para simular el sonido denso y apagado de la lluvia
    rainFilter = audioCtx.createBiquadFilter();
    rainFilter.type = "lowpass";
    rainFilter.frequency.setValueAtTime(400, audioCtx.currentTime); // Frecuencia de corte baja
    
    rainGainNode = audioCtx.createGain();
    rainGainNode.gain.setValueAtTime(rainActive ? RAIN_DEFAULT_VOL : 0, audioCtx.currentTime);
    
    noiseSource.connect(rainFilter);
    rainFilter.connect(rainGainNode);
    rainGainNode.connect(masterGainNode); // Conectado al Master
    noiseSource.start();

    // 2. GENERADOR DE PÁJAROS EN LOS BOSQUES (Chirridos de alta frecuencia controlados)
    birdsGainNode = audioCtx.createGain();
    birdsGainNode.gain.setValueAtTime(birdsActive ? BIRDS_DEFAULT_VOL : 0, audioCtx.currentTime);
    birdsGainNode.connect(masterGainNode); // Conectado al Master
    scheduleNextBirdChirp();

    // 3. GENERADOR DE CAMPANAS DE MONASTERIO (Dualidad de osciladores para armónicos inarmónicos)
    bellsGainNode = audioCtx.createGain();
    bellsGainNode.gain.setValueAtTime(bellsActive ? BELLS_DEFAULT_VOL : 0, audioCtx.currentTime);
    bellsGainNode.connect(masterGainNode); // Conectado al Master
    scheduleNextMonasteryBell();

  } catch (error) {
    console.error("No se pudo iniciar el sintetizador Web Audio:", error);
  }
}

/**
 * Toca un acorde de campanas de bienvenida sutil e inmediato
 * para confirmar visual y auditivamente el funcionamiento del audio.
 */
function playWelcomeChime() {
  if (!audioCtx || !isAudioPlaying) return;
  
  try {
    const now = audioCtx.currentTime;
    // Acorde armónico ascendente de campana de bienvenida (Mi5 y Sol5)
    const notes = [659.25, 783.99]; // E5, G5
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      
      gainNode.gain.setValueAtTime(0, now + idx * 0.12);
      gainNode.gain.linearRampToValueAtTime(0.08, now + idx * 0.12 + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 0.6);
      
      osc.connect(gainNode);
      gainNode.connect(masterGainNode);
      
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.6);
    });
  } catch (e) {
    console.error("Error al reproducir la campana de bienvenida:", e);
  }
}

/**
 * Genera procedimentalmente el canto de un pájaro.
 * Crea osciladores temporales que cambian de tono rápidamente con rampas de ganancia.
 */
function playBirdChirp() {
  if (!audioCtx || !isAudioPlaying || !birdsActive) return;

  const now = audioCtx.currentTime;
  const numChirps = 2 + Math.floor(Math.random() * 3); // 2 a 4 gorjeos seguidos
  let startTime = now;

  for (let i = 0; i < numChirps; i++) {
    const duration = 0.08 + Math.random() * 0.06;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    
    // Tono alto y modulación de pitch (gorjeo)
    const baseFreq = 1800 + Math.random() * 1200;
    osc.frequency.setValueAtTime(baseFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.6, startTime + duration);

    // Envolvente de volumen muy rápido
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.3, startTime + duration * 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(birdsGainNode);

    osc.start(startTime);
    osc.stop(startTime + duration);

    // Tiempo hasta el siguiente gorjeo en la ráfaga
    startTime += duration + 0.05 + Math.random() * 0.08;
  }
}

function scheduleNextBirdChirp() {
  const nextInterval = 4000 + Math.random() * 6000; // Cada 4-10 segundos
  setTimeout(() => {
    playBirdChirp();
    scheduleNextBirdChirp();
  }, nextInterval);
}

/**
 * Sintetiza el sonido rústico y solemne de una gran campana medieval.
 * Utiliza 5 osciladores sinusoidales en frecuencias inarmónicas de resonancia.
 */
function playMonasteryBell() {
  if (!audioCtx || !isAudioPlaying || !bellsActive) return;

  const now = audioCtx.currentTime;
  
  // Espectro de frecuencias de campana medieval (fundamental + armónicos inarmónicos)
  const bellFrequencies = [156, 312, 362, 468, 624, 825];
  const bellAmplitudes = [1.0, 0.6, 0.4, 0.3, 0.15, 0.08];
  const decayTime = 5.0; // Tiempo de desvanecimiento lento

  bellFrequencies.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    // Amortiguación exponencial natural
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(bellAmplitudes[idx] * 0.15, now + 0.05); // Ataque rápido
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decayTime); // Desvanecimiento largo

    osc.connect(gain);
    gain.connect(bellsGainNode);

    osc.start(now);
    osc.stop(now + decayTime);
  });
}

function scheduleNextMonasteryBell() {
  const nextInterval = 12000 + Math.random() * 12000; // Cada 12-24 segundos
  setTimeout(() => {
    playMonasteryBell();
    scheduleNextMonasteryBell();
  }, nextInterval);
}

/**
 * Alterna el estado del reproductor global (Play/Pause)
 */
function toggleGlobalAudio() {
  initWebAudio();

  const toggleBtn = document.getElementById("audio-toggle-btn");
  const light = document.getElementById("ambient-status-light");
  const subtitle = document.getElementById("ambient-status-text");

  isAudioPlaying = !isAudioPlaying;

  if (isAudioPlaying) {
    // 1. Asegurar que el contexto de audio esté corriendo antes de disparar sonidos
    if (audioCtx.state === "suspended") {
      audioCtx.resume().then(() => {
        playWelcomeChime();
        playBirdChirp();
        setTimeout(playMonasteryBell, 1000);
      });
    } else {
      playWelcomeChime();
      playBirdChirp();
      setTimeout(playMonasteryBell, 1000);
    }

    // 2. Desvanecer volumen maestro hacia 1 (activar sonido de forma progresiva sin clics)
    if (masterGainNode) {
      masterGainNode.gain.setValueAtTime(masterGainNode.gain.value, audioCtx.currentTime);
      masterGainNode.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 0.15);
    }

    light.classList.add("playing");
    subtitle.textContent = "Activo";
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
    `;
  } else {
    // 1. Desvanecer volumen maestro hacia 0 (silenciar suavemente)
    if (masterGainNode) {
      masterGainNode.gain.setValueAtTime(masterGainNode.gain.value, audioCtx.currentTime);
      masterGainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.15);
      
      // Suspender contexto de audio después de silenciar para ahorrar batería y CPU
      setTimeout(() => {
        if (!isAudioPlaying && audioCtx && audioCtx.state === "running") {
          audioCtx.suspend();
        }
      }, 200);
    }

    light.classList.remove("playing");
    subtitle.textContent = "Pausado";
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    `;
  }
}

/**
 * Alterna individualmente los canales del sintetizador (Lluvia, Pájaros, Campana)
 */
function toggleSoundChannel(channel) {
  initWebAudio();
  
  if (channel === "rain") {
    rainActive = !rainActive;
    const btn = document.getElementById("audio-rain-btn");
    btn.classList.toggle("active", rainActive);
    if (rainGainNode) {
      rainGainNode.gain.setValueAtTime(rainActive ? RAIN_DEFAULT_VOL : 0, audioCtx.currentTime);
    }
    btn.style.color = rainActive ? "var(--accent-gold)" : "var(--text-muted)";
  } else if (channel === "birds") {
    birdsActive = !birdsActive;
    const btn = document.getElementById("audio-birds-btn");
    btn.classList.toggle("active", birdsActive);
    if (birdsGainNode) {
      birdsGainNode.gain.setValueAtTime(birdsActive ? BIRDS_DEFAULT_VOL : 0, audioCtx.currentTime);
    }
    btn.style.color = birdsActive ? "var(--accent-gold)" : "var(--text-muted)";
    if (birdsActive && isAudioPlaying) playBirdChirp();
  } else if (channel === "bells") {
    bellsActive = !bellsActive;
    const btn = document.getElementById("audio-bells-btn");
    btn.classList.toggle("active", bellsActive);
    if (bellsGainNode) {
      bellsGainNode.gain.setValueAtTime(bellsActive ? BELLS_DEFAULT_VOL : 0, audioCtx.currentTime);
    }
    btn.style.color = bellsActive ? "var(--accent-gold)" : "var(--text-muted)";
    if (bellsActive && isAudioPlaying) playMonasteryBell();
  }
}

// ==========================================================================
// RENDERIZADO Y LOGICA DE NAVEGACION / RUTAS
// ==========================================================================

/**
 * Cambia la ruta del camino activa y actualiza la UI al completo
 */
function setActiveRoute(routeId) {
  AppState.activeRouteId = routeId;
  AppState.activeRoute = CAMINOS_DATA.routes.find(r => r.id === routeId);
  AppState.expandedStages = {}; // Resetear estados de colapso

  // Guardar en localStorage
  localStorage.setItem("peregrino_selected_route_id", routeId);

  // Actualizar botones selectores visuales
  document.querySelectorAll(".selector-btn").forEach(btn => {
    const active = btn.getAttribute("data-route") === routeId;
    btn.classList.toggle("active", active);
  });

  // Renderizar Dashboard
  renderDashboard();

  // Renderizar Timeline de Etapas
  renderStagesTimeline();

  // Actualizar parámetros del Planificador Personalizado
  setupPlannerDropdowns();
}

/**
 * Renderiza la tarjeta principal de resumen de la ruta y las épocas del año
 */
function renderDashboard() {
  const route = AppState.activeRoute;
  if (!route) return;

  // Actualizar elementos principales
  const badgeEl = document.getElementById("dash-route-badge");
  const titleEl = document.getElementById("dash-route-title");
  const descEl = document.getElementById("dash-route-desc");

  if (badgeEl) badgeEl.textContent = route.name.includes("Largo") ? "Ruta Legendaria" : "Camino del Peregrino";
  if (titleEl) titleEl.textContent = route.name;
  if (descEl) descEl.textContent = route.description;

  // Actualizar estadísticas
  const distEl = document.getElementById("dash-stat-distance");
  const stagesEl = document.getElementById("dash-stat-stages");
  const diffEl = document.getElementById("dash-stat-difficulty");
  const elevEl = document.getElementById("dash-stat-elevation");

  if (distEl) distEl.innerHTML = `${route.distance} <span>km</span>`;
  if (stagesEl) stagesEl.innerHTML = `${route.stages.length} <span>etapas</span>`;
  if (diffEl) diffEl.textContent = route.difficulty;
  if (elevEl) elevEl.innerHTML = `${route.elevation.max} <span>m máx</span>`;

  // Renderizar Lista de Estaciones
  const seasonsContainer = document.getElementById("dash-seasons-list");
  if (!seasonsContainer) return;
  seasonsContainer.innerHTML = "";

  const seasonsData = [
    { key: "spring", name: "Primavera", icon: "🌱", class: "season-spring" },
    { key: "summer", name: "Verano", icon: "☀️", class: "season-summer" },
    { key: "autumn", name: "Otoño", icon: "🍁", class: "season-autumn" },
    { key: "winter", name: "Invierno", icon: "❄️", class: "season-winter" }
  ];

  seasonsData.forEach(season => {
    const data = route.seasons[season.key];
    const item = document.createElement("div");
    item.className = `season-item ${season.class}`;
    
    // Crear estrellas doradas según valoración
    let starsHtml = "";
    const ratingInt = Math.floor(data.rating);
    const ratingHalf = data.rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
      if (i < ratingInt) {
        starsHtml += "★";
      } else if (i === ratingInt && ratingHalf) {
        starsHtml += "½";
      } else {
        starsHtml += "☆";
      }
    }

    item.innerHTML = `
      <div class="season-icon-container">${season.icon}</div>
      <div class="season-info">
        <div class="season-header">
          <span class="season-name">${season.name}</span>
          <span class="season-rating">${starsHtml} (${data.rating}/5)</span>
        </div>
        <div class="season-desc">${data.desc}</div>
      </div>
    `;
    seasonsContainer.appendChild(item);
  });
}

/**
 * Renderiza la línea de tiempo vertical de las etapas con sus posadas y restaurantes
 */
function renderStagesTimeline() {
  const timelineContainer = document.getElementById("stages-timeline-container");
  if (!timelineContainer) return;
  timelineContainer.innerHTML = "";

  // Línea de eje central
  const line = document.createElement("div");
  line.className = "timeline-line";
  timelineContainer.appendChild(line);

  const stages = AppState.activeRoute.stages;
  stages.forEach(stage => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    
    const isExpanded = AppState.expandedStages[stage.num] === true;

    // Nodo numérico en el eje
    const node = document.createElement("div");
    node.className = "timeline-node";
    node.textContent = stage.num;
    item.appendChild(node);

    // Tarjeta del tramo
    const card = document.createElement("div");
    card.className = `stage-card ${isExpanded ? "expanded" : ""}`;
    card.id = `stage-card-${stage.num}`;

    // Construcción de tags de hitos
    let highlightsHtml = "";
    if (stage.highlights && stage.highlights.length > 0) {
      highlightsHtml = `
        <h4 class="stage-highlights-title">Hitos del Camino</h4>
        <ul class="stage-highlights-list">
          ${stage.highlights.map(h => `<li class="highlight-tag">${h}</li>`).join("")}
        </ul>
      `;
    }

    // Construcción de Hospedajes
    let lodgingsHtml = "";
    if (stage.lodgings && stage.lodgings.length > 0) {
      lodgingsHtml = `
        <div class="services-column">
          <h4 class="services-column-title lodging-title">
            <svg viewBox="0 0 24 24"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>
            Hospedajes Selectos
          </h4>
          <div class="services-list-container">
            ${stage.lodgings.map(lodging => `
              <div class="service-item-card">
                <div class="service-item-header">
                  <span class="service-item-name">${lodging.name}</span>
                  <span class="service-item-badge lodging-badge">${lodging.type}</span>
                </div>
                <div class="service-item-meta">
                  <span class="service-price">${lodging.price}</span>
                  <span class="service-phone">${lodging.phone || ""}</span>
                </div>
                <div class="service-desc">${lodging.desc}</div>
                <div class="service-contact">
                  <a href="tel:${lodging.phone.replace(/\s+/g, '')}" class="contact-btn">
                    <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.045 15.045 0 0 1-6.59-6.59l2.2-2.2c.28-.28.36-.67.25-1.02A11.36 11.36 0 0 1 8.5 4c0-.55-.45-1-1-1H4.03C3.48 3 3 3.48 3 4.03 3 13.4 10.6 21 19.97 21c.55 0 1.03-.48 1.03-1.03V15.9c0-.55-.45-1-1.02-1z"/></svg>
                    Llamar
                  </a>
                  ${lodging.web ? `
                    <a href="https://${lodging.web}" target="_blank" class="contact-btn">
                      <svg viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>
                      Sitio Web
                    </a>
                  ` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    // Construcción de Restaurantes
    let restaurantsHtml = "";
    if (stage.restaurants && stage.restaurants.length > 0) {
      restaurantsHtml = `
        <div class="services-column">
          <h4 class="services-column-title restaurant-title">
            <svg viewBox="0 0 24 24"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm7-3c-1.66 0-3 1.34-3 3v13h2v-7h4v7h2V9c0-1.66-1.34-3-3-3h-2z"/></svg>
            Gastronomía & Posadas
          </h4>
          <div class="services-list-container">
            ${stage.restaurants.map(rest => `
              <div class="service-item-card">
                <div class="service-item-header">
                  <span class="service-item-name">${rest.name}</span>
                  <span class="service-item-badge restaurant-badge">${rest.type}</span>
                </div>
                <div class="service-item-meta">
                  <span class="service-price">${rest.price}</span>
                  <span class="service-phone">${rest.phone || ""}</span>
                </div>
                <div class="service-desc">
                  <strong>Especialidad:</strong> ${rest.specialty}<br>
                  ${rest.desc}
                </div>
                <div class="service-contact">
                  ${rest.phone ? `
                    <a href="tel:${rest.phone.replace(/\s+/g, '')}" class="contact-btn">
                      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.045 15.045 0 0 1-6.59-6.59l2.2-2.2c.28-.28.36-.67.25-1.02A11.36 11.36 0 0 1 8.5 4c0-.55-.45-1-1-1H4.03C3.48 3 3 3.48 3 4.03 3 13.4 10.6 21 19.97 21c.55 0 1.03-.48 1.03-1.03V15.9c0-.55-.45-1-1.02-1z"/></svg>
                      Llamar
                    </a>
                  ` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="stage-header" onclick="toggleStageExpansion(${stage.num})">
        <div class="stage-title-group">
          <span class="stage-route">
            ${stage.start}
            <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            ${stage.end}
          </span>
        </div>
        <div class="stage-meta">
          <span class="stage-badge badge-distance">${stage.distance} km</span>
          <span class="stage-badge badge-time">${stage.time}</span>
          <span class="stage-badge badge-diff">${stage.difficulty}</span>
          <svg class="stage-arrow" viewBox="0 0 24 24"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>
        </div>
      </div>
      <div class="stage-content">
        <div class="stage-body-inner">
          <div class="stage-summary-box">
            <p class="stage-summary-text">${stage.summary}</p>
            <div class="stage-terrain-info">
              <strong>Terreno:</strong> ${stage.terrain}
            </div>
          </div>
          ${highlightsHtml}
          <div class="services-grid">
            ${lodgingsHtml}
            ${restaurantsHtml}
          </div>
        </div>
      </div>
    `;

    item.appendChild(card);
    timelineContainer.appendChild(item);
  });
}

/**
 * Controla la apertura/cierre colapsable de las tarjetas de etapa
 */
function toggleStageExpansion(stageNum) {
  const card = document.getElementById(`stage-card-${stageNum}`);
  if (!card) return;

  const current = AppState.expandedStages[stageNum] === true;
  AppState.expandedStages[stageNum] = !current;

  card.classList.toggle("expanded", !current);
}

// ==========================================================================
// ALGORITMO DEL PLANIFICADOR DE ITINERARIO DINÁMICO
// ==========================================================================

/**
 * Inicializa y rellena los dropdowns del planificador de acuerdo a la ruta elegida
 */
function setupPlannerDropdowns() {
  const routeSelect = document.getElementById("planner-route-select");
  const startSelect = document.getElementById("planner-start-select");
  const endSelect = document.getElementById("planner-end-select");

  if (!routeSelect || !startSelect || !endSelect) return;

  // Sincronizar select de ruta
  routeSelect.value = AppState.activeRouteId;

  // Limpiar selects de etapa
  startSelect.innerHTML = "";
  endSelect.innerHTML = "";

  const stages = AppState.activeRoute.stages;

  // Añadir opciones de etapas
  stages.forEach(stage => {
    const optStart = document.createElement("option");
    optStart.value = stage.num;
    optStart.textContent = `Etapa ${stage.num}: ${stage.start} → ${stage.end} (${stage.distance} km)`;
    startSelect.appendChild(optStart);

    const optEnd = document.createElement("option");
    optEnd.value = stage.num;
    optEnd.textContent = `Etapa ${stage.num}: ${stage.start} → ${stage.end} (${stage.distance} km)`;
    endSelect.appendChild(optEnd);
  });

  // Valores por defecto
  startSelect.value = 1;
  endSelect.value = stages.length;

  // Escuchar cambios para validar que Fin esté después de Inicio
  startSelect.onchange = () => {
    const startNum = parseInt(startSelect.value);
    const currentEndNum = parseInt(endSelect.value);

    // Ajustar opciones de Fin
    Array.from(endSelect.options).forEach(opt => {
      const val = parseInt(opt.value);
      opt.disabled = val < startNum;
    });

    if (currentEndNum < startNum) {
      endSelect.value = startNum;
    }
  };
}

/**
 * Ejecuta el algoritmo de agrupamiento de etapas dinámicas (Greedy)
 * Une o divide etapas basándose en el ritmo (km/día) preferido.
 */
function generateItinerary() {
  const startNum = parseInt(document.getElementById("planner-start-select").value);
  const endNum = parseInt(document.getElementById("planner-end-select").value);
  const pace = parseInt(document.getElementById("planner-pace-range").value);

  const route = AppState.activeRoute;
  if (!route) return;

  // Filtrar etapas en el rango seleccionado
  const selectedStages = route.stages.filter(s => s.num >= startNum && s.num <= endNum);
  if (selectedStages.length === 0) return;

  // ALGORITMO: Agrupar etapas secuenciales hasta aproximar el ritmo
  const dailyPlans = [];
  let currentDayNum = 1;
  let currentDayStages = [];
  let currentDayDistance = 0;

  selectedStages.forEach(stage => {
    // Si añadir esta etapa excede el ritmo deseado, evaluamos si es mejor cerrar el día anterior
    if (currentDayDistance > 0 && (currentDayDistance + stage.distance) > (pace * 1.35)) {
      // Guardar día anterior
      dailyPlans.push({
        dayNum: currentDayNum,
        stages: [...currentDayStages],
        distance: currentDayDistance.toFixed(1)
      });
      // Empezar nuevo día
      currentDayNum++;
      currentDayStages = [stage];
      currentDayDistance = stage.distance;
    } else {
      currentDayStages.push(stage);
      currentDayDistance += stage.distance;
      
      // Si ya alcanzamos un ritmo ideal cercano al pace, cerramos el día
      if (currentDayDistance >= pace * 0.85) {
        dailyPlans.push({
          dayNum: currentDayNum,
          stages: [...currentDayStages],
          distance: currentDayDistance.toFixed(1)
        });
        currentDayNum++;
        currentDayStages = [];
        currentDayDistance = 0;
      }
    }
  });

  // Guardar última colilla de etapas
  if (currentDayStages.length > 0) {
    dailyPlans.push({
      dayNum: currentDayNum,
      stages: [...currentDayStages],
      distance: currentDayDistance.toFixed(1)
    });
  }

  // Guardar estado
  AppState.itinerary.startStageNum = startNum;
  AppState.itinerary.endStageNum = endNum;
  AppState.itinerary.pace = pace;

  // Renderizar Itinerario Generado
  renderItineraryResults(dailyPlans);
}

/**
 * Renderiza visualmente los días calculados en el panel derecho de la calculadora
 */
function renderItineraryResults(dailyPlans) {
  const resultsContainer = document.getElementById("planner-results-container");
  if (!resultsContainer) return;

  let totalDistance = 0;
  dailyPlans.forEach(d => totalDistance += parseFloat(d.distance));

  // Generar HTML de los días
  const daysHtml = dailyPlans.map(day => {
    const firstStage = day.stages[0];
    const lastStage = day.stages[day.stages.length - 1];

    // Buscar si hay hospedaje en la última etapa del día
    let lodgingName = "Albergue Peregrino / Posada Libre";
    if (lastStage.lodgings && lastStage.lodgings.length > 0) {
      lodgingName = `Sugerido: ${lastStage.lodgings[0].name}`;
    }

    return `
      <div class="itinerary-day-item">
        <div class="day-number-badge">${day.dayNum}</div>
        <div class="day-details">
          <div class="day-title">${firstStage.start} → ${lastStage.end}</div>
          <div class="day-lodging-suggestion">
            <svg viewBox="0 0 24 24"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>
            ${lodgingName}
          </div>
        </div>
        <div class="day-distance-badge">${day.distance} km</div>
      </div>
    `;
  }).join("");

  resultsContainer.innerHTML = `
    <div class="results-header">
      <div>
        <h4 class="results-title">Plan de ${dailyPlans.length} Días</h4>
        <p class="results-subtitle">Total a pie: ${totalDistance.toFixed(1)} km en el ${AppState.activeRoute.name}</p>
      </div>
      <button class="save-plan-btn" onclick="savePlanToLocalStorage()" title="Guardar Plan en tu navegador">
        <svg viewBox="0 0 24 24" style="width: 14px; height: 14px; fill: currentColor;"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/></svg>
        Guardar Plan
      </button>
    </div>
    <div class="itinerary-scroll">
      ${daysHtml}
    </div>
  `;
}

/**
 * Guarda la planificación actual en LocalStorage
 */
function savePlanToLocalStorage() {
  const plan = {
    routeId: AppState.activeRouteId,
    startNum: parseInt(document.getElementById("planner-start-select").value),
    endNum: parseInt(document.getElementById("planner-end-select").value),
    pace: parseInt(document.getElementById("planner-pace-range").value)
  };
  localStorage.setItem("peregrino_custom_plan", JSON.stringify(plan));
  
  // Retroalimentación visual temporizada en botón
  const btn = document.querySelector(".save-plan-btn");
  if (btn) {
    const originalText = btn.innerHTML;
    btn.innerHTML = "✓ Plan Guardado";
    btn.style.background = "var(--accent-green-glow)";
    btn.style.color = "var(--accent-green-text)";
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = "";
      btn.style.color = "";
    }, 2000);
  }
}

/**
 * Carga plan previamente guardado desde LocalStorage si existe
 */
function loadSavedPlan() {
  const saved = localStorage.getItem("peregrino_custom_plan");
  if (!saved) return;

  try {
    const plan = JSON.parse(saved);
    
    // Si la ruta guardada difiere de la activa, primero cambiamos la ruta
    if (plan.routeId !== AppState.activeRouteId) {
      setActiveRoute(plan.routeId);
    }

    // Esperar sincronización de selects y asignar valores
    setTimeout(() => {
      const startSelect = document.getElementById("planner-start-select");
      const endSelect = document.getElementById("planner-end-select");
      const paceRange = document.getElementById("planner-pace-range");
      const paceVal = document.getElementById("planner-pace-display-val");

      if (startSelect) startSelect.value = plan.startNum;
      if (endSelect) endSelect.value = plan.endNum;
      if (paceRange) {
        paceRange.value = plan.pace;
        if (paceVal) paceVal.textContent = `${plan.pace} km/día`;
      }

      // Volver a calcular
      generateItinerary();
    }, 100);

  } catch (error) {
    console.error("Error cargando plan guardado:", error);
  }
}

// ==========================================================================
// RENDERIZADO Y LOGICA DE TARJETAS DE EXPERIENCIA ENRIQUECEDORA
// ==========================================================================

/**
 * Renderiza la cuadrícula de tarjetas de consejos/rituales según categoría activa
 */
function renderExperienceCards() {
  const grid = document.getElementById("experience-cards-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const filter = AppState.experienceFilter;
  const cards = CAMINOS_DATA.experienceCards.filter(card => filter === "todos" || card.category === filter);

  cards.forEach(card => {
    const container = document.createElement("div");
    container.className = `experience-card-container category-${card.category}`;
    
    // Asignación de icono SVG de acuerdo a la propiedad del data.js
    let iconSvg = "";
    if (card.icon === "passport") {
      iconSvg = '<svg viewBox="0 0 24 24"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h2v3H9V4zm5 16H6v-2h8v2zm4-4H6v-2h12v2zm0-4H6V8h12v4zm0-6h-5V4h5v2z"/></svg>';
    } else if (card.icon === "socks") {
      iconSvg = '<svg viewBox="0 0 24 24"><path d="M21.59 11.59l-4.5-4.5c-.39-.39-1.02-.39-1.41 0L10 12.76 5.32 8.08C4.54 7.3 3.3 7.3 2.52 8.08c-.78.78-.78 2.05 0 2.83l5.5 5.5c.39.39 1.02.39 1.41 0l5.68-5.68 3.59 3.59c.78.78 2.05.78 2.83 0 .82-.78.82-2.05.06-2.83z"/></svg>';
    } else if (card.icon === "cross") {
      iconSvg = '<svg viewBox="0 0 24 24"><path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/></svg>';
    } else if (card.icon === "utensils") {
      iconSvg = '<svg viewBox="0 0 24 24"><path d="M8.1 21.8c-1.1 0-2-.9-2-2v-8h-3v8c0 2.8 2.2 5 5 5h8c2.8 0 5-2.2 5-5v-8h-3v8c0 1.1-.9 2-2 2H8.1zM16 2H8v8h8V2z"/></svg>';
    } else if (card.icon === "church") {
      iconSvg = '<svg viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2zm0 4.19L19.2 19H4.8L12 6.19zM11 10h2v4h-2v-4zm0 6h2v2h-2v-2z"/></svg>';
    } else if (card.icon === "arrow-up") {
      iconSvg = '<svg viewBox="0 0 24 24"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/></svg>';
    } else if (card.icon === "users") {
      iconSvg = '<svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>';
    } else {
      iconSvg = '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>';
    }

    container.innerHTML = `
      <div class="experience-card-inner">
        <!-- CARA FRONTAL -->
        <div class="card-front">
          <div>
            <div class="card-icon-wrapper">
              ${iconSvg}
            </div>
            <h3>${card.title}</h3>
            <div class="card-front-highlight">${card.highlight}</div>
            <p class="card-front-desc">${card.desc}</p>
          </div>
          <div class="card-flip-prompt">
            <svg viewBox="0 0 24 24"><path d="M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z"/></svg>
            Toca para girar
          </div>
        </div>
        <!-- CARA TRASERA -->
        <div class="card-back">
          <div>
            <h4>El Ritual en Detalle</h4>
            <div class="card-back-details">${card.details}</div>
          </div>
          <div class="card-back-tip-box">
            <div class="card-back-tip-title">
              <svg viewBox="0 0 24 24" style="width: 14px; height: 14px; fill: currentColor;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
              Consejo Peregrino
            </div>
            <div class="card-back-tip-text">${card.tip}</div>
          </div>
        </div>
      </div>
    `;

    // Soporte táctil en dispositivos móviles
    container.addEventListener("click", () => {
      container.classList.toggle("flipped");
      const inner = container.querySelector(".experience-card-inner");
      if (container.classList.contains("flipped")) {
        inner.style.transform = "rotateY(180deg)";
      } else {
        inner.style.transform = "rotateY(0deg)";
      }
    });

    grid.appendChild(container);
  });
}

/**
 * Cambia el filtro de categoría activa de los consejos
 */
function setExperienceFilter(category) {
  AppState.experienceFilter = category;
  
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-filter") === category);
  });

  renderExperienceCards();
}

// ==========================================================================
// LISTA DE EQUIPAJE INTELIGENTE Y CALCULADORA DE CARGA 10%
// ==========================================================================

/**
 * Renderiza la lista de equipaje checkeable de acuerdo al tab de categoría seleccionado
 */
function renderPackingList() {
  const container = document.getElementById("packing-items-container");
  if (!container) return;
  container.innerHTML = "";

  const filter = AppState.packingFilter;
  const items = CAMINOS_DATA.packingList.filter(item => filter === "todos" || item.category === filter);

  items.forEach(item => {
    const isChecked = AppState.packing.checkedItems[item.name] === true;
    const card = document.createElement("div");
    card.className = `packing-item ${isChecked ? "checked" : ""}`;
    
    card.innerHTML = `
      <div class="checkbox-custom">
        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
      </div>
      <div class="packing-item-name-group">
        <span class="packing-item-name">${item.name}</span>
        <span class="packing-item-tip">${item.tip}</span>
      </div>
      <span class="packing-item-weight">${item.weight} g</span>
    `;

    // Evento check toggle
    card.onclick = () => {
      togglePackingItem(item.name, item.weight);
    };

    container.appendChild(card);
  });

  // Actualizar estadísticas de peso acumulado
  recalculateBackpackWeight();
}

/**
 * Cambia el filtro de equipaje activo
 */
function setPackingFilter(category) {
  AppState.packingFilter = category;
  
  document.querySelectorAll(".packing-tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-cat") === category);
  });

  renderPackingList();
}

/**
 * Alterna el estado del objeto en la mochila y guarda en LocalStorage
 */
function togglePackingItem(name, weight) {
  const current = AppState.packing.checkedItems[name] === true;
  AppState.packing.checkedItems[name] = !current;

  // Cachar checked en LocalStorage
  localStorage.setItem("peregrino_checked_items", JSON.stringify(AppState.packing.checkedItems));

  // Volver a renderizar la lista y recalcular
  renderPackingList();
}

/**
 * Suma todos los gramos de objetos checkeados y evalúa la regla del 10%
 */
function recalculateBackpackWeight() {
  const items = CAMINOS_DATA.packingList;
  let totalGrams = 0;

  items.forEach(item => {
    if (AppState.packing.checkedItems[item.name] === true) {
      totalGrams += item.weight;
    }
  });

  const totalKg = totalGrams / 1000;
  const userWeight = AppState.packing.userWeight;
  const maxAllowedKg = userWeight * 0.1; // REGLA DEL 10%

  // Actualizar DOM numérico
  const totalValEl = document.getElementById("total-weight-val");
  const limitValEl = document.getElementById("weight-limit-val");
  const percentageEl = document.getElementById("weight-percentage-val");
  const barFillEl = document.getElementById("weight-bar-fill");
  const adviceEl = document.getElementById("weight-advice");

  if (totalValEl) totalValEl.textContent = `${totalKg.toFixed(2)} kg`;
  if (limitValEl) limitValEl.textContent = `${maxAllowedKg.toFixed(1)} kg`;

  const percent = Math.min(100, Math.round((totalKg / maxAllowedKg) * 100));
  if (percentageEl) percentageEl.textContent = `${percent}%`;

  // Ajustar barra de progreso
  if (barFillEl) {
    barFillEl.style.width = `${percent}%`;
    
    // Cambiar color de barra según peligrosidad de peso
    if (percent < 75) {
      barFillEl.style.background = "linear-gradient(to right, #10B981, #34D399)"; // Verde sano
    } else if (percent < 100) {
      barFillEl.style.background = "linear-gradient(to right, #F59E0B, #FBBF24)"; // Dorado precaución
    } else {
      barFillEl.style.background = "linear-gradient(to right, #EF4444, #F87171)"; // Rojo peligro
    }
  }

  // Generar consejos dinámicos interactivos
  if (adviceEl) {
    if (totalKg === 0) {
      adviceEl.innerHTML = "Tu mochila está vacía. ¡Empieza a meter equipo marcando las tarjetas!";
      adviceEl.className = "weight-advice-box";
    } else if (percent < 70) {
      adviceEl.innerHTML = `🌟 <strong>¡Mochila Pluma!</strong> Estás llevando un peso formidable de ${totalKg.toFixed(1)} kg. Tus pies y rodillas lo agradecerán enormemente en las subidas de O Cebreiro o el Puerto del Palo.`;
      adviceEl.className = "weight-advice-box weight-status-safe";
    } else if (percent <= 100) {
      adviceEl.innerHTML = `👍 <strong>Peso Adecuado.</strong> Estás a un paso del límite saludable con ${totalKg.toFixed(1)} kg. Intenta no cargar nada más de última hora a menos que sea comida o agua del día.`;
      adviceEl.className = "weight-advice-box weight-status-warning";
    } else {
      const surplus = (totalKg - maxAllowedKg).toFixed(1);
      adviceEl.innerHTML = `⚠️ <strong>¡Mochila Sobrecargada!</strong> Llevas ${totalKg.toFixed(1)} kg, excediendo tu límite en <strong>${surplus} kg</strong>. Te sugerimos desmarcar cosas no esenciales como el 'Jabón de lagarto' o toallas gruesas antes de emprender viaje.`;
      adviceEl.className = "weight-advice-box weight-status-danger";
    }
  }
}

/**
 * Escucha cambios en el peso del usuario y actualiza la regla
 */
function handleUserWeightChange(newWeight) {
  const val = parseFloat(newWeight);
  if (isNaN(val) || val < 30 || val > 150) return;

  AppState.packing.userWeight = val;
  localStorage.setItem("peregrino_user_body_weight", val);

  recalculateBackpackWeight();
}

// ==========================================================================
// ARRANQUE E INICIALIZACIÓN GENERAL
// ==========================================================================

/**
 * Evento al cargar la página
 */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Cargar datos del LocalStorage si existen
  const cachedRouteId = localStorage.getItem("peregrino_selected_route_id");
  const cachedUserWeight = localStorage.getItem("peregrino_user_body_weight");
  const cachedChecked = localStorage.getItem("peregrino_checked_items");

  if (cachedRouteId) {
    AppState.activeRouteId = cachedRouteId;
  }
  if (cachedUserWeight) {
    AppState.packing.userWeight = parseFloat(cachedUserWeight);
    const weightInput = document.getElementById("user-weight-input");
    if (weightInput) weightInput.value = cachedUserWeight;
  }
  if (cachedChecked) {
    try {
      AppState.packing.checkedItems = JSON.parse(cachedChecked);
    } catch (e) {
      AppState.packing.checkedItems = {};
    }
  }

  // 2. Establecer ruta inicial
  setActiveRoute(AppState.activeRouteId);

  // 3. Renderizar Experiencias y Equipaje iniciales
  renderExperienceCards();
  renderPackingList();

  // 4. Cargar plan guardado si existe
  loadSavedPlan();

  // 5. Vincular listeners de interfaz (Navbar interactivo al hacer scroll)
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });

  // Conectar Pace Range Slider
  const paceRange = document.getElementById("planner-pace-range");
  const paceDisplay = document.getElementById("planner-pace-display-val");
  if (paceRange && paceDisplay) {
    paceRange.oninput = () => {
      paceDisplay.textContent = `${paceRange.value} km/día`;
    };
  }

  // Configurar peso de usuario input listener
  const weightInput = document.getElementById("user-weight-input");
  if (weightInput) {
    weightInput.oninput = (e) => {
      handleUserWeightChange(e.target.value);
    };
  }

  // Escuchar clics en el cambio de filtros
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.onclick = () => {
      setExperienceFilter(btn.getAttribute("data-filter"));
    };
  });

  document.querySelectorAll(".packing-tab-btn").forEach(btn => {
    btn.onclick = () => {
      setPackingFilter(btn.getAttribute("data-cat"));
    };
  });

  // Conectar botones del Floating Player
  document.getElementById("audio-toggle-btn").onclick = toggleGlobalAudio;
  document.getElementById("audio-rain-btn").onclick = () => toggleSoundChannel("rain");
  document.getElementById("audio-birds-btn").onclick = () => toggleSoundChannel("birds");
  document.getElementById("audio-bells-btn").onclick = () => toggleSoundChannel("bells");

  // Conectar generador del planificador
  const calcBtn = document.getElementById("planner-generate-btn");
  if (calcBtn) {
    calcBtn.onclick = generateItinerary;
  }
});
