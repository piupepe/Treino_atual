const technique = {
  "Supino Reto (Barra)": {
    do: "Escápulas retraídas, pés firmes no chão, barra descendo controlada até a linha média do peito e subida com trajetória estável.",
    avoid: "Não tirar o quadril do banco, não quicar a barra no peito e não abrir demais os cotovelos.",
  },
  "Supino Inclinado (Halteres)": {
    do: "Banco entre 25 e 35 graus, halteres descendo ao lado do peitoral superior e subida sem bater os pesos.",
    avoid: "Não transformar em desenvolvimento de ombro e não encurtar a amplitude.",
  },
  "Crucifixo (Máquina)": {
    do: "Peito alto, cotovelos levemente flexionados e fechamento até sentir contração forte no centro do peito.",
    avoid: "Não deixar os ombros avançarem e não usar impulso no retorno.",
  },
  "Desenvolvimento (Halteres)": {
    do: "Core firme, halteres ao lado da cabeça e subida vertical até quase estender os cotovelos.",
    avoid: "Não arquear demais a lombar e não descer com velocidade.",
  },
  "Elevação Lateral (Halteres)": {
    do: "Cotovelos suaves, punhos neutros e subida até a linha dos ombros com controle.",
    avoid: "Não balançar o tronco e não deixar o trapézio dominar o movimento.",
  },
  "Rosca Direta (Barra)": {
    do: "Cotovelos fixos ao lado do corpo, subida forte e descida lenta até quase estender os braços.",
    avoid: "Não jogar o tronco para trás e não encurtar a fase excêntrica.",
  },
  "Tríceps (Corda)": {
    do: "Cotovelos presos ao corpo, abra a corda no final e contraia por 1 segundo.",
    avoid: "Não mexer os ombros e não subir a carga além do controle.",
  },
  "Tríceps (Rosca Francesa)": {
    do: "Braços estáveis, cotovelos apontados para cima e descida controlada atrás da cabeça.",
    avoid: "Não abrir os cotovelos demais e não forçar o ombro se houver dor.",
  },
  "Leg Press 45° (Máquina)": {
    do: "Pés na largura dos ombros, lombar colada no banco, desça até cerca de 90 graus e empurre pela base inteira do pé.",
    avoid: "Não travar os joelhos no topo, não deixar o quadril descolar e não fechar os joelhos para dentro.",
  },
  "Hack Squat": {
    do: "Costas firmes no apoio, joelhos acompanhando a ponta dos pés e descida controlada.",
    avoid: "Não cortar amplitude cedo e não subir empurrando só com a ponta dos pés.",
  },
  "Leg Extension (Máquina)": {
    do: "Ajuste o eixo no joelho, suba até contrair quadríceps e desça sem perder tensão.",
    avoid: "Não chutar a carga e não deixar o quadril levantar do assento.",
  },
  "Leg Curl Sentado": {
    do: "Quadril fixo no banco, puxe até máxima contração posterior e retorne devagar.",
    avoid: "Não roubar com a lombar e não soltar a pilha no retorno.",
  },
  "Panturrilha Máquina (em pé)": {
    do: "Suba no máximo, pause no pico e desça até alongar bem a panturrilha.",
    avoid: "Não fazer repetições curtas e rápidas.",
  },
  "Panturrilha Sentado": {
    do: "Joelhos alinhados, calcanhar descendo completo e subida com pausa.",
    avoid: "Não usar balanço e não descansar no fim da descida.",
  },
  "Remada Curvada (Barra)": {
    do: "Coluna neutra, tronco inclinado, puxe a barra em direção ao abdômen e controle a descida.",
    avoid: "Não arredondar a lombar e não transformar em encolhimento.",
  },
  "Remada Cavalo (Máquina)": {
    do: "Peito apoiado quando houver suporte, cotovelos para trás e escápulas fechando no final.",
    avoid: "Não puxar só com bíceps e não perder o peito do apoio.",
  },
  "Puxada Pronada (Lat)": {
    do: "Peito alto, puxe a barra para a parte alta do peito e mantenha escápulas deprimidas.",
    avoid: "Não puxar atrás da nuca e não balançar o corpo.",
  },
  "Crucifixo Inverso (Máquina)": {
    do: "Braços abertos com cotovelos suaves, foco no deltóide posterior e retorno controlado.",
    avoid: "Não encolher os ombros e não acelerar a volta.",
  },
  "Face Pull (Corda)": {
    do: "Puxe a corda na direção do rosto, cotovelos altos e rotação externa no final.",
    avoid: "Não jogar o tronco para trás e não puxar baixo demais.",
  },
  "Rosca Inclinada (Halteres)": {
    do: "Ombros apoiados no banco, cotovelos para baixo e subida sem mover o braço para frente.",
    avoid: "Não encurtar a descida e não usar impulso.",
  },
  "Rosca Concentrada (Dumbbell)": {
    do: "Braço apoiado na coxa, suba contraindo forte e desça com controle total.",
    avoid: "Não girar o tronco e não perder tensão no final.",
  },
  "Agachamento Búlgaro (Halteres)": {
    do: "Pé da frente firme, tronco levemente inclinado e joelho acompanhando a linha do pé.",
    avoid: "Não deixar o joelho cair para dentro e não empurrar com a perna de trás.",
  },
  "Leg Press (Máquina)": {
    do: "Pés firmes, amplitude controlada e joelhos alinhados durante todo o movimento.",
    avoid: "Não travar joelhos nem tirar a lombar do encosto.",
  },
  "Stiff Leg Deadlift (Barra)": {
    do: "Coluna neutra, quadril indo para trás, barra próxima ao corpo e tensão nos posteriores.",
    avoid: "Não arredondar as costas e não descer além da mobilidade.",
  },
  "Leg Curl (Máquina)": {
    do: "Quadril fixo, puxe até contrair posterior e retorne lentamente.",
    avoid: "Não levantar o quadril e não soltar a carga.",
  },
  "Extensora (Máquina)": {
    do: "Eixo alinhado ao joelho, suba contraindo quadríceps e segure o pico.",
    avoid: "Não bater a pilha nem usar impulso.",
  },
  "Gêmeos Sentado (Máquina)": {
    do: "Amplitude máxima, pausa no topo e alongamento completo embaixo.",
    avoid: "Não fazer repetições parciais por pressa.",
  },
};

const exerciseVideos = {
  "Supino máquina": [
    "pPp5U-14RUo",
    "Supino vertical na máquina"
  ],
  "Remada com apoio peitoral": [
    "dCElUifELSI",
    "Remada sentada com apoio de peito"
  ],
  "Supino Inclinado (Halteres)": [
    "b9yWOPLO_CQ",
    "Supino inclinado com halteres"
  ],
  "Remada baixa neutra": [
    "HpWWreyaBN0",
    "Remada na polia: use a pegada neutra"
  ],
  "Elevação Lateral (Halteres)": [
    "IwWvZ0rlNXs",
    "Elevação lateral com halteres"
  ],
  "Rosca martelo": [
    "0qkQy8V2FC0",
    "Rosca martelo com halteres"
  ],
  "Tríceps (Corda)": [
    "3gYbjJ5ZoJM",
    "Tríceps na corda"
  ],
  "Rosca inversa": [
    "jbSr9CzJPmA",
    "Rosca inversa"
  ],
  "Leg Press 45° (Máquina)": [
    "EiltwxxREDc",
    "Leg press 45 graus"
  ],
  "Stiff com halteres": [
    "9-ddTPZ5gok",
    "Stiff com halteres — demonstração aos 7 min",
    420
  ],
  "Leg Curl (Máquina)": [
    "2-ULaRrQa7c",
    "Mesa flexora (deitado)"
  ],
  "Extensora (Máquina)": [
    "el3oHblB5DM",
    "Cadeira extensora"
  ],
  "Elevação pélvica": [
    "ptK0azwOXwM",
    "Elevação pélvica e variações"
  ],
  "Panturrilha Máquina (em pé)": [
    "824pMjvGXgc",
    "Panturrilha em pé na máquina"
  ],
  "Panturrilha Sentado": [
    "jMWs_p-W9gY",
    "Panturrilha sentada"
  ],
  "Abdominal máquina": [
    "vzpXQxRE34s",
    "Máquina abdominal — demonstração em japonês; confira o modelo"
  ],
  "Abdominal reverso": [
    "XY8KzdDcMFg",
    "Reverse crunch — demonstração em inglês"
  ],
  "Remada articulada": [
    "dCElUifELSI",
    "Remada articulada com apoio de peito"
  ],
  "Puxada neutra": [
    "pJM_rHhluK8",
    "Puxada vertical: use o triângulo/pegada neutra"
  ],
  "Crucifixo (Máquina)": [
    "FzCnfD0gOXo",
    "Peck deck"
  ],
  "Crucifixo Inverso (Máquina)": [
    "EaQy_Xn0SNw",
    "Crucifixo inverso na máquina"
  ],
  "Rosca Scott": [
    "zpTK6eihdSA",
    "Rosca Scott e variações"
  ],
  "Flexão de punho": [
    "3PDPiCoWF-Y",
    "Flexão de punho"
  ],
  "Panturrilha no leg press": [
    "wCXvfH_-BLg",
    "Panturrilha no leg press"
  ]
};
function exerciseVideoHtml(name){const v=exerciseVideos[name];if(!v)return "";const href="https://www.youtube.com/watch?v="+v[0]+(v[2]?"&amp;t="+v[2]+"s":"");return '<a class="exercise-video-link" href="'+href+'" target="_blank" rel="noopener noreferrer">▶ Assistir execução no YouTube</a><small class="exercise-video-caption">'+v[1]+' · requer internet. Confira o equipamento.</small>';}
const planStart = Date.UTC(2026,11,3);
function planDay(){ const d=new Date(); return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-planStart)/86400000); }
const workouts = [["upper-a-v3","Upper A","Peito, costas e antebraços",[["Supino máquina",4,"8-12",120,"Peito"],["Remada com apoio peitoral",4,"8-12",120,"Costas"],["Supino Inclinado (Halteres)",3,"10-12",120,"Peito"],["Remada baixa neutra",3,"10-12",90,"Costas"],["Elevação Lateral (Halteres)",3,"12-15",60,"Ombros"],["Rosca martelo",3,"10-12",60,"Bíceps"],["Tríceps (Corda)",3,"10-15",60,"Tríceps"],["Rosca inversa",3,"12-15",60,"Antebraços"]]],["lower-b-v3","Lower B","Pernas e abdômen",[["Leg Press 45° (Máquina)",3,"8-12",120,"Quads"],["Stiff com halteres",3,"8-12",120,"Posterior"],["Leg Curl (Máquina)",4,"10-15",90,"Posterior"],["Extensora (Máquina)",3,"10-15",60,"Quads"],["Elevação pélvica",3,"10-12",120,"Glúteos"],["Panturrilha Máquina (em pé)",4,"10-15",60,"Calf"],["Panturrilha Sentado",4,"15-20",60,"Calf"],["Abdominal máquina",3,"12-15",60,"Abdômen"],["Abdominal reverso",3,"12-15",60,"Abdômen"]]],["upper-c-v3","Upper C","Costas, peito, braços e panturrilhas",[["Remada articulada",4,"8-12",120,"Costas"],["Supino máquina",4,"8-12",120,"Peito"],["Puxada neutra",3,"10-12",90,"Costas"],["Crucifixo (Máquina)",3,"12-15",90,"Peito"],["Elevação Lateral (Halteres)",3,"12-15",60,"Ombros"],["Crucifixo Inverso (Máquina)",3,"12-15",60,"Ombros"],["Rosca Scott",3,"10-12",60,"Bíceps"],["Tríceps (Corda)",3,"10-15",60,"Tríceps"],["Flexão de punho",2,"15-20",60,"Antebraços"],["Panturrilha no leg press",4,"12-20",60,"Calf"]]]].map(([id,name,focus,rows])=>{
 const distribution={}; const exercises=rows.map(([name,sets,reps,rest,muscle],i)=>{
 const week=Math.max(0,Math.floor(planDay()/7));
 const target=week<2?Math.max(1,Math.round(sets*.75)):week===7?Math.max(1,Math.round(sets*.6)):sets;
 distribution[muscle]=(distribution[muscle]||0)+target;
 return {id:id+"-"+i,name,sets:target,reps,rest:rest+"s",rpe:week<2||week===7?"7":"8",notes:week<2||week===7?"3 repetições em reserva; não insista em dor no ombro.":"2 repetições em reserva; não insista em dor no ombro.",muscle,technique:technique[name]||{do:"Movimento controlado, amplitude confortável e carga moderada.",avoid:"Não use impulso nem force amplitude dolorosa."}};
 }); return {id,name,focus,day:"Ciclo de 5 dias",minutes:90,distribution,exercises};
});
const guides = [
  ["Antes do treino", ["Aquecimento geral: 5 min de bicicleta ou corrida leve", "Alongamento dinâmico: 5 min", "Aquecimento específico: 2 séries leves do primeiro exercício"]],
  ["Durante", ["RPE 1-10 mede esforço; 10 é máximo", "Respeite o descanso entre séries", "Amplitude confortável, sem provocar dor no ombro", "Contração de 1-2 segundos no pico"]],
  ["Progressão", ["Semanas 1-2: volume reduzido, RIR 3", "Semanas 3-4: progressão gradual se bem tolerada", "Semana 8: recuperação e reavaliação"]],
  ["Tracking", ["Anote todas as séries, reps e peso", "Procure aumentar 1-2 reps por semana", "Completou todas as reps: aumente peso na próxima", "Não bateu 6 reps: mantenha peso"]],
  ["Recuperação", ["Alongamento estático: 10 min depois", "Proteína + carboidrato no pós-treino", "Repouse 48h antes de repetir o mesmo grupo", "Durma 7-8h por noite"]],
  ["Nutrição", ["Proteína: 1.8-2.2g/kg", "Carboidrato: 3-4g/kg", "Gordura: 0.8-1g/kg", "Creatina: 5g/dia se já estiver usando"]],
].map(([title, items]) => ({ title, items }));

const storageKey = "treino-pro-history-v2";
const legacyStorageKey = "treino-pro-history-v1";
const draftKey = "treino-pro-draft-v3";
const activeKey = "treino-pro-active-v3";
function readActive(){try{return JSON.parse(localStorage.getItem(activeKey))||{}}catch{return {}}}
const active=readActive();
let selectedWorkoutId = workouts.some(w=>w.id===active.workoutId)?active.workoutId:getSuggestedWorkout().id;
let audioContext;
function unlockAudio() {
  try { const Audio = window.AudioContext || window.webkitAudioContext; if (!Audio) return; audioContext ||= new Audio(); if (audioContext.state === "suspended") audioContext.resume().catch(()=>{}); } catch {}
}
function restChime() {
  if (!audioContext || audioContext.state !== "running") return;
  [660,880,1040].forEach((frequency,i)=>{ const t=audioContext.currentTime+i*0.2; const o=audioContext.createOscillator(); const g=audioContext.createGain(); o.frequency.value=frequency; g.gain.setValueAtTime(0.15,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.18); o.connect(g); g.connect(audioContext.destination); o.start(t); o.stop(t+0.19); });
}
let timerSeconds = 90;
let timerTotal = 90;
let timerInterval = null;
let timerDeadline = 0;
let sessionStart = Number(active.startedAt)||0;
function saveActive(){localStorage.setItem(activeKey,JSON.stringify({workoutId:selectedWorkoutId,startedAt:sessionStart}));}
let timerContext = "Escolha uma série";
let draft = loadDraft();

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function getHistory() {
  try {
    const current = JSON.parse(localStorage.getItem(storageKey));
    if (current) return current;
    return JSON.parse(localStorage.getItem(legacyStorageKey)) || [];
  } catch {
    return [];
  }
}

function saveHistory(history) {
  localStorage.setItem(storageKey, JSON.stringify(history));
}

function loadDraft() {
  try {
    return JSON.parse(localStorage.getItem(draftKey)) || {};
  } catch {
    return {};
  }
}

function persistDraft() {
  localStorage.setItem(draftKey, JSON.stringify(draft));
}

function getSuggestedWorkout() { const phase=((planDay()%5)+5)%5; return workouts[phase===0?2:phase===4?1:0]; }

function getWorkout() {
  return workouts.find((workout) => workout.id === selectedWorkoutId);
}

function parseRest(rest) {
  if (rest.includes("2-3")) return 150;
  if (rest.includes("2 min")) return 120;
  const seconds = rest.match(/(\d+)s/);
  return seconds ? Number(seconds[1]) : 90;
}

function formatTimer(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const rest = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.style.display = "block";
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.style.display = "none";
  }, 2400);
}

function init() {
  renderToday();
  renderWorkoutOptions();
  renderWorkout();
  renderInlineTimer();
  renderHistory();
  renderAnalysis();
  renderGuides();
  bindEvents();
  const clock = document.createElement("div");
  clock.className = "metric";
  clock.setAttribute("role","timer");
  $("#inlineTimer").before(clock);
  const tick = () => { clock.textContent = "Tempo de sessão: " + formatTimer(sessionStart ? Math.floor((Date.now()-sessionStart)/1000) : 0); };
  tick(); window.setInterval(tick,1000);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

function renderToday() {
  const workout = getSuggestedWorkout();
  $("#todayWorkoutTitle").textContent = ([1,3].includes(((planDay()%5)+5)%5) ? "Dia de recuperação — treino opcional somente se adequado" : `${workout.name} - ${workout.focus}`);
  $("#todayWorkoutMeta").textContent = `${workout.day} · ${workout.minutes} min · ${workout.exercises.reduce((sum, ex) => sum + ex.sets, 0)} séries`;
}

function renderWorkoutOptions() {
  $("#workoutSelect").innerHTML = workouts.map((workout) => `<option value="${workout.id}">${workout.name}</option>`).join("");
  $("#workoutSelect").value = selectedWorkoutId;
}

function renderWorkout() {
  const workout = getWorkout();
  const totalSets = workout.exercises.reduce((sum, ex) => sum + ex.sets, 0);
  const doneSets = workout.exercises.reduce((sum, ex) => {
    const sets = draft[workout.id]?.[ex.id] || [];
    return sum + sets.slice(0,ex.sets).filter((set) => set?.done).length;
  }, 0);

  $("#workoutStats").innerHTML = [
    ["Séries", `${doneSets}/${totalSets}`],
    ["Tempo", `${workout.minutes} min`],
    ["Foco", workout.focus],
  ].map(([label, value]) => `<div class="metric"><span class="muted">${label}</span><strong>${value}</strong></div>`).join("");

  $("#exerciseList").innerHTML = workout.exercises.map(renderExerciseCard).join("");
}

function safeNumber(v){return /^\d+(?:[.,]\d+)?$/.test(String(v??""))?String(v):"";}
function numeric(v){return Number(String(v??"").replace(",","."))||0;}
function lastPerformance(exercise){for(const session of getHistory()){const e=session.entries.find(x=>x.exerciseName===exercise.name);if(e){const sets=e.sets.filter(x=>x.done!==false&&numeric(x.reps)>0);if(sets.length){const max=Number(exercise.reps.split("-").at(-1));const last=numeric(sets[0].weight);const canIncrease=sets.length>=exercise.sets&&sets.every(x=>numeric(x.reps)>=max&&x.rir!==undefined&&x.rir!==""&&numeric(x.rir)>=2)&&!session.shoulderPain;return `Última carga: ${last} kg. ${canIncrease?"Se recuperado e sem dor, considere +2–5% na próxima sessão.":"Mantenha a carga ou ajuste conforme técnica e RIR."}`;}}}return "Sem registro anterior neste exercício.";}
function renderExerciseCard(exercise) {
  const sets = draft[getWorkout().id]?.[exercise.id] || [];
  const rows = Array.from({ length: exercise.sets }, (_, index) => {
    const current = sets[index] || {};
    const restSeconds = parseRest(exercise.rest);
    return `
      <div class="set-item" data-exercise="${exercise.id}" data-set="${index}" data-rest="${restSeconds}" data-name="${exercise.name}">
        <div class="set-row">
          <span class="set-number">${index + 1}</span>
          <label><span>kg</span><input inputmode="decimal" aria-label="Peso série ${index + 1}" placeholder="0" value="${safeNumber(current.weight)}" data-field="weight" /></label>
          <label><span>reps</span><input inputmode="numeric" aria-label="Reps série ${index + 1}" placeholder="${exercise.reps}" value="${safeNumber(current.reps)}" data-field="reps" /></label>
        <label><span>RIR</span><input inputmode="numeric" aria-label="Repetições em reserva" placeholder="2–3" value="${safeNumber(current.rir)}" data-field="rir" /></label>
        </div>
        <div class="set-tools">
          <button class="mini-button start-rest" type="button">Descanso ${formatTimer(restSeconds)}</button>
          <button class="mini-button reset-rest" type="button">Reset</button>
          <button class="mini-button finish-set ${current.done ? "done" : ""}" type="button">${current.done ? "Concluída" : "Concluir set"}</button>
        </div>
      </div>
    `;
  }).join("");

  return `
    <article class="exercise-card">
      <div class="exercise-head">
        <div>
          <p class="muscle-tag">${exercise.muscle}</p>
          <h3>${exercise.name}</h3>
          <p class="muted">${exercise.notes}</p><p class="muted">${lastPerformance(exercise)}</p>
          <div class="exercise-meta">
            <span class="chip">${exercise.sets} sets</span>
            <span class="chip">${exercise.reps} reps</span>
            <span class="chip">${exercise.rest}</span>
            <span class="chip">RPE ${exercise.rpe}</span>
          </div>
        </div>
      </div>
      <div class="technique-grid">
        <div><strong>Execução correta</strong><p>${exercise.technique.do}</p></div>
        <div><strong>Não faça</strong><p>${exercise.technique.avoid}</p></div>
      </div>
      ${exerciseVideoHtml(exercise.name)}
      <div class="set-grid">${rows}</div>
    </article>
  `;
}

function bindEvents() {
  $$(".tab").forEach((tab) => tab.addEventListener("click", () => switchView(tab.dataset.view)));

  $("#startTodayBtn").addEventListener("click", () => {
    if(sessionStart && selectedWorkoutId!==getSuggestedWorkout().id && !confirm("Trocar sessão? O rascunho será mantido."))return;
    if(selectedWorkoutId!==getSuggestedWorkout().id){sessionStart=0;pauseTimer();}
    selectedWorkoutId = getSuggestedWorkout().id;
    if(!sessionStart)sessionStart=Date.now();saveActive();
    $("#workoutSelect").value = selectedWorkoutId;
    renderWorkout();
    switchView("workout");
  });

  $("#workoutSelect").addEventListener("change", (event) => {
    if(sessionStart && event.target.value!==selectedWorkoutId && !confirm("Trocar sessão? As séries digitadas ficam no rascunho, mas o cronômetro será reiniciado.")){event.target.value=selectedWorkoutId;return;}
    sessionStart=0; pauseTimer(); selectedWorkoutId = event.target.value; saveActive();
    renderWorkout();
  });

  $("#exerciseList").addEventListener("input", (event) => {
    if (!event.target.matches("input")) return;
    const row = event.target.closest(".set-item");
    updateSet(row.dataset.exercise, Number(row.dataset.set), event.target.dataset.field, event.target.value);
  });

  $("#exerciseList").addEventListener("click", (event) => {
    const item = event.target.closest(".set-item");
    if (!item) return;
    if (event.target.closest(".start-rest")) {
      timerContext = `${item.dataset.name} · set ${Number(item.dataset.set) + 1}`;
      setTimer(Number(item.dataset.rest));
      startTimer();
    }
    if (event.target.closest(".reset-rest")) {
      timerContext = `${item.dataset.name} · set ${Number(item.dataset.set) + 1}`;
      setTimer(Number(item.dataset.rest));
    }
    if (event.target.closest(".finish-set")) {
      toggleSetDone(item, event.target.closest(".finish-set"));
    }
  });

  $("#saveSessionBtn").addEventListener("click", saveSession);
  $("#inlineTimerStartPause").addEventListener("click", () => (timerInterval ? pauseTimer() : startTimer()));
  $("#inlineTimerReset").addEventListener("click", () => setTimer(timerTotal));
  $("#exportBtn").addEventListener("click", exportHistory);
  $("#chartExerciseSelect").addEventListener("change", renderChart);
  $("#installHintBtn").addEventListener("click", () => $("#installDialog").showModal());
  $("#installDialog button").addEventListener("click", () => $("#installDialog").close());
  $("#historyList").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-delete]");
    if (button && confirm("Excluir esta sessão do histórico?")) deleteSession(button.dataset.delete);
  });
}

function switchView(view) {
  $$(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === view));
  $$(".view").forEach((section) => section.classList.toggle("active", section.id === `${view}View`));
  if (view === "analysis") renderAnalysis();
  if (view === "history") renderHistory();
}

function updateSet(exerciseId, setIndex, field, value) {
  if (!sessionStart) sessionStart = Date.now();
  saveActive();
  const workoutId = selectedWorkoutId;
  draft[workoutId] ||= {};
  draft[workoutId][exerciseId] ||= [];
  draft[workoutId][exerciseId][setIndex] ||= {};
  draft[workoutId][exerciseId][setIndex][field] = field==="done"?value:String(value).replace(/[^0-9.,]/g,"");
  persistDraft();
}

function toggleSetDone(item, button) {
  const next = !button.classList.contains("done");
  updateSet(item.dataset.exercise, Number(item.dataset.set), "done", next);
  button.classList.toggle("done", next);
  button.textContent = next ? "Concluída" : "Concluir set";
  renderWorkout();
  if (next) {
    timerContext = item.dataset.name + " · série " + (Number(item.dataset.set)+1);
    setTimer(Number(item.dataset.rest));
    startTimer();
  }
}

function saveSession() {
  const workout = getWorkout();
  const entries = workout.exercises.map((exercise) => ({
    exerciseId: exercise.id,
    exerciseName: exercise.name,
    muscle: exercise.muscle,
    targetSets: exercise.sets,
    targetReps: exercise.reps,
    rest: exercise.rest,
    rpe: exercise.rpe,
    sets: (draft[workout.id]?.[exercise.id] || []).slice(0,exercise.sets).filter((set) => set?.done),
  }));
  const completedSets = entries.reduce((sum, entry) => sum + entry.sets.length, 0);

  if (!completedSets) {
    showToast("Registre pelo menos uma série antes de salvar.");
    return;
  }

  const session = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: new Date().toISOString(),
    workoutId: workout.id,
    workoutName: workout.name,
    focus: workout.focus,
    shoulderPain: $("#shoulderPain").checked,
    recovery: $("#recovery").value,
    durationSeconds: sessionStart ? Math.round((Date.now()-sessionStart)/1000) : null,
    plannedSets: workout.exercises.reduce((sum, exercise) => sum + exercise.sets, 0),
    entries,
  };
  saveHistory([session, ...getHistory()]);
  sessionStart = 0;
  saveActive();
  pauseTimer();
  delete draft[workout.id];
  persistDraft();
  renderWorkout();
  renderHistory();
  renderAnalysis();
  showToast("Sessão salva na memória do aparelho.");
}

function renderInlineTimer() {
  $("#inlineTimerDisplay").textContent = formatTimer(timerSeconds);
  $("#inlineTimerContext").textContent = timerContext;
  $("#inlineTimerStartPause").textContent = timerInterval ? "Pausar" : "Iniciar";
}

function setTimer(seconds) {
  timerSeconds = seconds;
  timerTotal = seconds;
  pauseTimer();
  renderInlineTimer();
}

function startTimer() {
  unlockAudio();
  if (timerInterval) return;
  if (!timerSeconds) timerSeconds = timerTotal;
  timerDeadline = Date.now() + timerSeconds * 1000;
  timerInterval = window.setInterval(() => {
    timerSeconds = Math.max(0, Math.ceil((timerDeadline - Date.now()) / 1000));
    renderInlineTimer();
    if (timerSeconds === 0) {
      pauseTimer();
      showToast("Descanso finalizado.");
      restChime();
      if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
    }
  }, 1000);
  renderInlineTimer();
}

function pauseTimer() {
  window.clearInterval(timerInterval);
  timerInterval = null;
  renderInlineTimer();
}

function getSessionVolume(session) {
  return session.entries.reduce((total, entry) => {
    return total + entry.sets.reduce((sum, set) => sum + (numeric(set.weight)) * (numeric(set.reps)), 0);
  }, 0);
}

function getMuscleSummary(session) {
  return session.entries.reduce((summary, entry) => {
    summary[entry.muscle] ||= { sets: 0, volume: 0 };
    summary[entry.muscle].sets += entry.sets.length;
    summary[entry.muscle].volume += entry.sets.reduce((sum, set) => sum + (numeric(set.weight)) * (numeric(set.reps)), 0);
    return summary;
  }, {});
}

function renderHistory() {
  const history = getHistory();
  $("#historyList").innerHTML = history.length ? history.map(renderHistoryItem).join("") : `
    <div class="history-item">
      <h3>Nenhuma sessão salva ainda</h3>
      <p class="muted">Quando você salvar um treino, ele aparece aqui com séries por exercício, volume e grupos treinados.</p>
    </div>
  `;
}

function renderHistoryItem(session) {
  const sets = session.entries.reduce((sum, entry) => sum + entry.sets.length, 0);
  const volume = getSessionVolume(session);
  const muscles = getMuscleSummary(session);
  const details = session.entries
    .filter((entry) => entry.sets.length)
    .map((entry) => {
      const best = entry.sets.reduce((top, set) => Math.max(top, numeric(set.weight)), 0);
      const reps = entry.sets.reduce((sum, set) => sum + (numeric(set.reps)), 0);
      return `<div class="history-exercise"><span>${entry.exerciseName}</span><strong>${entry.sets.length}/${entry.targetSets || entry.sets.length} séries · ${reps} reps · ${best || 0} kg máx</strong></div>`;
    })
    .join("");
  const muscleRows = Object.entries(muscles)
    .map(([muscle, item]) => `<span class="chip">${muscle}: ${item.sets} séries</span>`)
    .join("");

  return `
    <article class="history-item">
      <div class="history-top">
        <div>
          <h3>${session.workoutName} · ${session.focus}</h3>
          <p class="muted">${new Date(session.date).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</p>
        </div>
        <strong>${Math.round(volume)} kg</strong>
      </div>
      <div class="history-summary">
        <span>${sets}/${session.plannedSets || sets} séries feitas</span>
        <span>${Object.keys(muscles).length} grupos</span><span>${session.durationSeconds==null?"":formatTimer(session.durationSeconds)+" min"}</span>
      </div>
      <div class="exercise-meta">${muscleRows}</div>
      <div class="history-detail">${details}</div>
      <div class="history-actions">
        <button class="secondary-button" type="button" data-delete="${session.id}">Excluir</button>
      </div>
    </article>
  `;
}

function deleteSession(id) {
  saveHistory(getHistory().filter((session) => session.id !== id));
  renderHistory();
  renderAnalysis();
  showToast("Sessão removida.");
}

async function exportHistory() {
  const history = getHistory();
  if (!history.length) {
    showToast("Ainda não há histórico para exportar.");
    return;
  }
  const payload = {
    exportedAt: new Date().toISOString(),
    app: "Treino Pro Upper/Lower",
    sessions: history,
  };
  const fileName = `historico-treino-pro-${new Date().toISOString().slice(0, 10)}.json`;
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const file = new File([blob], fileName, { type: "application/json" });

  if (navigator.canShare?.({ files: [file] }) && navigator.share) {
    try {
      await navigator.share({ title: "Histórico Treino Pro", text: "Histórico de treino em JSON", files: [file] });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  showToast("Arquivo de histórico gerado.");
}

function renderAnalysis() {
  const exerciseNames = [...new Set(workouts.flatMap((workout) => workout.exercises.map((exercise) => exercise.name)))];
  const select = $("#chartExerciseSelect");
  const previous = select.value || exerciseNames[0];
  select.innerHTML = exerciseNames.map((name) => `<option value="${name}">${name}</option>`).join("");
  select.value = exerciseNames.includes(previous) ? previous : exerciseNames[0];
  renderChart();
  renderBalanceReport();
}

function renderChart() {
  const canvas = $("#performanceChart");
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = 210;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#aebbb5";
  ctx.font = "12px system-ui";

  const selected = $("#chartExerciseSelect").value;
  const points = getHistory().slice().reverse().map((session) => {
    const entry = session.entries.find((item) => item.exerciseName === selected);
    if (!entry) return null;
    const volume = entry.sets.reduce((sum, set) => sum + (numeric(set.weight)) * (numeric(set.reps)), 0);
    return { label: new Date(session.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }), volume };
  }).filter(Boolean).slice(-8);

  if (points.length < 2) {
    ctx.fillText("Salve pelo menos 2 sessões deste exercício para ver a evolução.", 16, 32);
    return;
  }

  const padding = 34;
  const max = Math.max(...points.map((point) => point.volume), 1);
  const min = Math.min(...points.map((point) => point.volume), 0);
  const range = Math.max(max - min, 1);
  const coords = points.map((point, index) => ({
    x: padding + (index * (width - padding * 2)) / (points.length - 1),
    y: height - padding - ((point.volume - min) * (height - padding * 2)) / range,
    ...point,
  }));

  ctx.strokeStyle = "rgba(255,255,255,.14)";
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();

  ctx.strokeStyle = "#80e3b3";
  ctx.lineWidth = 3;
  ctx.beginPath();
  coords.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
  ctx.stroke();

  coords.forEach((point) => {
    ctx.fillStyle = "#f4c75b";
    ctx.beginPath();
    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#aebbb5";
    ctx.fillText(point.label, point.x - 16, height - 10);
  });
}

function renderBalanceReport() {
  const planned = getWeeklyPlanTotals();
  const performed = getRecentPerformedTotals();
  const totals = Object.keys(planned).reduce((acc, muscle) => {
    acc[muscle] = { planned: planned[muscle], done: performed[muscle] || 0 };
    return acc;
  }, {});
  const plannedValues = Object.values(planned);
  const average = plannedValues.reduce((sum, value) => sum + value, 0) / plannedValues.length;
  const max = Math.max(...plannedValues);
  const diagnostics = Object.entries(totals).map(([muscle, item]) => {
    const ratio = item.planned / average;
    const doneRatio = getHistory().some(x=>workouts.some(w=>w.id===x.workoutId)) && item.planned ? item.done / item.planned : null;
    let status = "Bom";
    let reason = `${item.planned} séries planejadas, perto da média do ciclo de ${average.toFixed(1)}.`;
    let action = "Mantenha progressão normal.";
    if (ratio < 0.65) {
      status = "Baixo";
      reason = `${muscle} recebe ${item.planned} séries, bem abaixo da média (${average.toFixed(1)}). Pode evoluir mais devagar que os grupos maiores.`;
      action = `Adicione 2-3 séries por ciclo de ${muscle} ou reduza volume dos grupos mais altos por 1 microciclo.`;
    } else if (ratio > 1.55) {
      status = "Alto";
      reason = `${muscle} recebe ${item.planned} séries, muito acima da média. Pode acumular fadiga e limitar recuperação.`;
      action = `Considere tirar 2-4 séries de ${muscle} no ciclo seguinte ou aplicar deload parcial.`;
    } else if (doneRatio !== null && doneRatio < 0.75) {
      status = "Incompleto";
      reason = `Nos registros recentes você completou ${item.done}/${item.planned} séries planejadas para ${muscle}.`;
      action = "Antes de aumentar carga, tente completar o volume prescrito com boa técnica.";
    }
    return { muscle, ...item, status, reason, action };
  });
  const unbalanced = diagnostics.filter((item) => item.status !== "Bom");

  $("#balanceReport").innerHTML = `
    <h3>${unbalanced.length ? "Diagnóstico: precisa de ajuste fino" : "Diagnóstico: plano bem distribuído"}</h3>
    <p class="muted">${unbalanced.length ? "O app compara séries planejadas por grupo com a média do ciclo e também olha o histórico recente salvo." : "Nenhum grupo ficou fora da faixa esperada. Continue registrando para validar pela execução real."}</p>
    <div class="report-list">
      ${diagnostics.map((item) => `
        <div class="diagnostic-card ${item.status.toLowerCase()}">
          <div class="balance-row">
            <span>${item.muscle}</span>
            <div class="bar"><span style="width:${Math.max(8, (item.planned / max) * 100)}%"></span></div>
            <strong>${item.planned}</strong>
          </div>
          <p><b>${item.status}.</b> ${item.reason}</p>
          <small>${item.action}</small>
        </div>
      `).join("")}
    </div>
  `;
}

function getWeeklyPlanTotals() {
  return workouts.reduce((totals, workout) => {
    Object.entries(workout.distribution).forEach(([muscle, sets]) => {
      totals[muscle] = (totals[muscle] || 0) + sets;
    });
    return totals;
  }, {});
}

function getRecentPerformedTotals() {
  const latestByWorkout = {};
  getHistory().forEach((session) => {
    if(!workouts.some(w=>w.id===session.workoutId))return;
    latestByWorkout[session.workoutId] ||= session;
  });
  return Object.values(latestByWorkout).reduce((totals, session) => {
    Object.entries(getMuscleSummary(session)).forEach(([muscle, item]) => {
      totals[muscle] = (totals[muscle] || 0) + item.sets;
    });
    return totals;
  }, {});
}

function renderGuides() {
  $("#guideContent").innerHTML = guides.map((guide) => `
    <article class="guide-card">
      <h3>${guide.title}</h3>
      <ul>${guide.items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </article>
  `).join("");
}

window.addEventListener("resize", () => {
  if ($("#analysisView").classList.contains("active")) renderChart();
});

init();
