const QUESTIONS = [
  // MUDANÇAS CLIMÁTICAS (10)
  {
    cat: "Mudanças Climáticas",
    q: "Qual gás é o principal responsável pelo aquecimento global causado por humanos?",
    opts: ["Dióxido de carbono (CO₂)", "Oxigênio (O₂)", "Hélio (He)", "Argônio (Ar)"],
    ans: 0,
    info: "A queima de petróleo, carvão e gás natural libera grandes quantidades de CO₂, que retém calor na atmosfera."
  },
  {
    cat: "Mudanças Climáticas",
    q: "O que acontece com o nível do mar quando as geleiras derretem?",
    opts: ["Ele diminui", "Ele sobe", "Ele congela", "Ele não muda"],
    ans: 1,
    info: "A água das geleiras vai para os oceanos e a água mais quente também se expande, elevando o nível do mar."
  },
  {
    cat: "Mudanças Climáticas",
    q: "O que é o efeito estufa natural da Terra?",
    opts: ["Um gás venenoso das fábricas", "A camada que mantém a Terra aquecida para a vida", "Um tipo de chuva ácida", "O derretimento de vulcões"],
    ans: 1,
    info: "Sem o efeito estufa natural, a Terra seria gelada demais. O problema atual é o excesso de gases que intensifica esse calor."
  },
  {
    cat: "Mudanças Climáticas",
    q: "Por que o desmatamento piora as mudanças climáticas?",
    opts: ["Porque árvores produzem petróleo", "Porque menos árvores absorvem CO₂ do ar", "Porque o solo fica mais frio", "Porque aumenta a neve"],
    ans: 1,
    info: "As florestas funcionam como estoques de carbono; quando são derrubadas ou queimadas, esse carbono volta para a atmosfera."
  },
  {
    cat: "Mudanças Climáticas",
    q: "O que causa o branqueamento dos corais nos oceanos?",
    opts: ["Excesso de peixes", "Aumento da temperatura da água", "Falta de sal no mar", "Ventos muito fortes"],
    ans: 1,
    info: "Com a água quente demais, os corais expulsam as algas que lhes dão cor e alimento, ficando brancos e fragilizados."
  },
  {
    cat: "Mudanças Climáticas",
    q: "Qual destas é uma fonte de energia limpa e renovável?",
    opts: ["Carvão mineral", "Óleo diesel", "Energia solar", "Gás natural"],
    ans: 2,
    info: "A energia solar e a eólica geram eletricidade sem queimar combustíveis fósseis e sem liberar CO₂ durante o uso."
  },
  {
    cat: "Mudanças Climáticas",
    q: "O que acontece quando os oceanos absorvem muito CO₂ da atmosfera?",
    opts: ["A água fica mais ácida", "A água vira doce", "As ondas param", "O mar seca"],
    ans: 0,
    info: "Esse processo se chama acidificação dos oceanos e prejudica conchas, corais e muitos animais marinhos."
  },
  {
    cat: "Mudanças Climáticas",
    q: "Qual é o objetivo principal do Acordo de Paris?",
    opts: ["Explorar Marte", "Limitar o aquecimento global", "Proibir aviões", "Aumentar o uso de carvão"],
    ans: 1,
    info: "Assinado por quase todos os países, o acordo busca manter o aquecimento bem abaixo de 2 °C, tentando limitar a 1,5 °C."
  },
  {
    cat: "Mudanças Climáticas",
    q: "Por que o gelo branco ajuda a manter a Terra mais fria?",
    opts: ["Ele absorve todo o calor", "Ele reflete a luz do Sol de volta ao espaço", "Ele cria nuvens de fumaça", "Ele puxa o vento"],
    ans: 1,
    info: "Esse reflexo se chama efeito albedo. Quando o gelo derrete, o mar escuro absorve mais calor e acelera o aquecimento."
  },
  {
    cat: "Mudanças Climáticas",
    q: "Qual gás potente do efeito estufa é liberado quando o solo congelado (permafrost) derrete?",
    opts: ["Metano", "Nitrogênio puro", "Vapor de ferro", "Ozônio líquido"],
    ans: 0,
    info: "O permafrost guarda matéria orgânica congelada há milhares de anos; ao descongelar, libera metano e CO₂."
  },

  // CITOLOGIA (10)
  {
    cat: "Citologia",
    q: "Qual estrutura é conhecida como a 'usina de energia' da célula?",
    opts: ["Mitocôndria", "Vacúolo", "Parede celular", "Centríolo"],
    ans: 0,
    info: "A mitocôndria realiza a respiração celular e produz ATP, a energia usada pela célula."
  },
  {
    cat: "Citologia",
    q: "Onde fica guardado o DNA nas células de animais e plantas?",
    opts: ["Na membrana", "No núcleo", "No ribossomo", "No lisossomo"],
    ans: 1,
    info: "Células eucariontes têm um núcleo organizado por membrana que protege o material genético."
  },
  {
    cat: "Citologia",
    q: "Qual parte envolve a célula e controla o que entra e sai dela?",
    opts: ["Membrana plasmática", "Ribossomo", "Núcleo", "Mitocôndria"],
    ans: 0,
    info: "A membrana plasmática age como um filtro seletivo que mantém o interior da célula equilibrado."
  },
  {
    cat: "Citologia",
    q: "Qual organela permite às plantas fazer fotossíntese?",
    opts: ["Lisossomo", "Cloroplasto", "Centríolo", "Flagelo"],
    ans: 1,
    info: "Os cloroplastos contêm clorofila, o pigmento verde que capta a luz do Sol para produzir alimento."
  },
  {
    cat: "Citologia",
    q: "Qual é a função principal dos ribossomos?",
    opts: ["Produzir proteínas", "Guardar água", "Fazer fotossíntese", "Quebrar ossos"],
    ans: 0,
    info: "Os ribossomos leem as instruções genéticas e montam as proteínas necessárias para o corpo."
  },
  {
    cat: "Citologia",
    q: "Qual estrutura existe na célula vegetal, mas não na célula animal?",
    opts: ["Núcleo", "Mitocôndria", "Parede celular", "Membrana plasmática"],
    ans: 2,
    info: "A parede celular de celulose dá firmeza e proteção extra às células das plantas."
  },
  {
    cat: "Citologia",
    q: "Qual ser vivo possui células procariontes (sem núcleo definido)?",
    opts: ["Bactéria", "Cachorro", "Árvore", "Cogumelo"],
    ans: 0,
    info: "As bactérias são simples e têm o DNA solto no citoplasma, sem envoltório nuclear."
  },
  {
    cat: "Citologia",
    q: "Qual organela faz a limpeza e digestão dentro da célula?",
    opts: ["Lisossomo", "Cloroplasto", "Parede celular", "Cílio"],
    ans: 0,
    info: "Os lisossomos têm enzimas que quebram restos celulares e substâncias que não servem mais."
  },
  {
    cat: "Citologia",
    q: "Para que serve o grande vacúolo nas células das plantas?",
    opts: ["Produzir sangue", "Armazenar água e substâncias", "Emitir luz", "Mover a folha"],
    ans: 1,
    info: "Quando o vacúolo está cheio de água, a planta fica firme; quando seca, a planta murcha."
  },
  {
    cat: "Citologia",
    q: "Qual organela empacota e envia proteínas para fora da célula?",
    opts: ["Complexo de Golgi", "Núcleo", "Cloroplasto", "Cromossomo"],
    ans: 0,
    info: "O Complexo de Golgi funciona como os 'correios' da célula, organizando e despachando substâncias."
  },

  // GENÉTICA & EVOLUÇÃO (10)
  {
    cat: "Genética & Evolução",
    q: "Qual molécula carrega as instruções hereditárias dos seres vivos?",
    opts: ["DNA", "Glicose", "Sal mineral", "Vitamina C"],
    ans: 0,
    info: "O DNA funciona como um manual de instruções que passa características de pais para filhos."
  },
  {
    cat: "Genética & Evolução",
    q: "Quantos cromossomos existem normalmente em uma célula comum do corpo humano?",
    opts: ["12", "23", "46", "92"],
    ans: 2,
    info: "Temos 46 cromossomos organizados em 23 pares — metade herdada da mãe e metade do pai."
  },
  {
    cat: "Genética & Evolução",
    q: "Quem ficou famoso pela teoria da evolução por seleção natural?",
    opts: ["Isaac Newton", "Charles Darwin", "Albert Einstein", "Marie Curie"],
    ans: 1,
    info: "Darwin explicou que seres mais bem adaptados ao ambiente têm mais chance de sobreviver e deixar descendentes."
  },
  {
    cat: "Genética & Evolução",
    q: "Quem é considerado o pai da Genética por estudar plantas de ervilha?",
    opts: ["Gregor Mendel", "Louis Pasteur", "Galileu Galilei", "Nikola Tesla"],
    ans: 0,
    info: "Mendel observou como características como cor e formato das sementes passavam de uma geração para outra."
  },
  {
    cat: "Genética & Evolução",
    q: "O que é uma mutação genética?",
    opts: ["Uma mudança na sequência do DNA", "Uma doença causada por frio", "Um tipo de vitamina", "O crescimento dos ossos"],
    ans: 0,
    info: "Mutações são alterações no DNA que podem ser neutras, prejudiciais ou até trazer vantagens na evolução."
  },
  {
    cat: "Genética & Evolução",
    q: "O que chamamos de fenótipo em genética?",
    opts: ["Apenas o DNA escondido", "As características visíveis de um ser vivo", "O nome científico da espécie", "O alimento do animal"],
    ans: 1,
    info: "Cor dos olhos, tipo de cabelo e altura são exemplos de fenótipo, resultado dos genes e do ambiente."
  },
  {
    cat: "Genética & Evolução",
    q: "Como os fósseis ajudam os cientistas a estudar a evolução?",
    opts: ["Mostram restos de seres vivos antigos", "Preveem o clima de amanhã", "Produzem energia elétrica", "Curam infecções"],
    ans: 0,
    info: "Os fósseis preservam marcas e ossos em rochas, mostrando como as espécies mudaram ao longo de milhões de anos."
  },
  {
    cat: "Genética & Evolução",
    q: "Por que a camuflagem ajuda alguns animais na natureza?",
    opts: ["Deixa o animal mais pesado", "Ajuda a se esconder de predadores ou presas", "Aumenta a sede", "Faz o animal voar"],
    ans: 1,
    info: "Animais que se misturam ao ambiente sobrevivem mais e passam essa característica adiante."
  },
  {
    cat: "Genética & Evolução",
    q: "Um gene dominante precisa de quantas cópias para se manifestar?",
    opts: ["Nenhuma", "Apenas uma", "Três", "Dez"],
    ans: 1,
    info: "Basta herdar uma cópia do alelo dominante (de um dos pais) para a característica aparecer."
  },
  {
    cat: "Genética & Evolução",
    q: "Qual par de cromossomos sexuais é típico do sexo feminino em humanos?",
    opts: ["XX", "XY", "YY", "XO"],
    ans: 0,
    info: "Em geral, células humanas femininas têm o par XX e masculinas têm o par XY."
  },

  // ECOLOGIA (10)
  {
    cat: "Ecologia",
    q: "Na cadeia alimentar, qual é o papel das plantas e algas?",
    opts: ["Produtores", "Decompositores", "Carnívoros", "Parasitas"],
    ans: 0,
    info: "Produtores fabricam o próprio alimento usando luz solar e servem de base para toda a cadeia alimentar."
  },
  {
    cat: "Ecologia",
    q: "Qual é a função de fungos e bactérias decompositores na natureza?",
    opts: ["Caçar animais grandes", "Reciclar matéria orgânica morta para o solo", "Poluir rios", "Impedir a chuva"],
    ans: 1,
    info: "Sem os decompositores, folhas e animais mortos se acumulariam e os nutrientes não voltariam para o solo."
  },
  {
    cat: "Ecologia",
    q: "Por que as abelhas são tão importantes para os ecossistemas?",
    opts: ["Elas comem lixo plástico", "Elas polinizam flores e ajudam a produzir frutos", "Elas filtram o petróleo", "Elas produzem chuva"],
    ans: 1,
    info: "Grande parte das frutas, verduras e plantas silvestres depende da polinização feita por abelhas e outros insetos."
  },
  {
    cat: "Ecologia",
    q: "O que significa biodiversidade?",
    opts: ["A variedade de seres vivos em um lugar", "A quantidade de prédios", "O volume de água salgada", "A velocidade do vento"],
    ans: 0,
    info: "Quanto maior a biodiversidade, mais equilibrado e resistente fica o ecossistema."
  },
  {
    cat: "Ecologia",
    q: "Qual é o maior bioma do Brasil em área?",
    opts: ["Pampa", "Pantanal", "Amazônia", "Caatinga"],
    ans: 2,
    info: "A Amazônia cobre cerca de metade do território brasileiro e abriga uma das maiores biodiversidades do planeta."
  },
  {
    cat: "Ecologia",
    q: "Como se chama a relação ecológica em que os dois seres vivos saem ganhando?",
    opts: ["Mutualismo", "Parasitismo", "Predatismo", "Competição"],
    ans: 0,
    info: "Um exemplo clássico é a abelha e a flor: a abelha ganha néctar e a flor é polinizada."
  },
  {
    cat: "Ecologia",
    q: "No ciclo da água, o que acontece quando a água líquida vira vapor com o calor do Sol?",
    opts: ["Evaporação", "Congelamento", "Fusão", "Precipitação"],
    ans: 0,
    info: "O vapor sobe, forma nuvens (condensação) e depois volta à Terra em forma de chuva (precipitação)."
  },
  {
    cat: "Ecologia",
    q: "Qual bioma brasileiro é típico do Nordeste e tem plantas adaptadas à seca, como cactos?",
    opts: ["Caatinga", "Pampa", "Amazônia", "Mata Atlântica"],
    ans: 0,
    info: "A Caatinga é um bioma exclusivamente brasileiro, com fauna e flora únicas adaptadas ao clima semiárido."
  },
  {
    cat: "Ecologia",
    q: "O que pode acontecer quando uma espécie invasora chega a um novo ambiente?",
    opts: ["Ela pode desequilibrar e ameaçar espécies nativas", "Ela sempre desaparece no mesmo dia", "Ela cria florestas instantâneas", "Ela limpa o ar"],
    ans: 0,
    info: "Sem predadores naturais no novo local, espécies invasoras podem se multiplicar rápido e competir com animais locais."
  },
  {
    cat: "Ecologia",
    q: "Qual atitude ajuda mais a reduzir o lixo que vai para os aterros?",
    opts: ["Reduzir, reutilizar e reciclar", "Queimar plástico no quintal", "Jogar pilhas no rio", "Usar mais descartáveis"],
    ans: 0,
    info: "Os 3 Rs diminuem a extração de recursos naturais e evitam a poluição do solo e da água."
  },

  // CORPO HUMANO (10)
  {
    cat: "Corpo Humano",
    q: "Qual órgão bombeia o sangue para todo o corpo humano?",
    opts: ["Coração", "Fígado", "Estômago", "Rim"],
    ans: 0,
    info: "O coração bate cerca de 100 mil vezes por dia para levar oxigênio e nutrientes a todas as células."
  },
  {
    cat: "Corpo Humano",
    q: "Qual é a principal função dos pulmões?",
    opts: ["Digerir alimentos", "Fazer a troca de oxigênio e gás carbônico", "Produzir ossos", "Filtrar urina"],
    ans: 1,
    info: "Nos alvéolos pulmonares, o oxigênio do ar passa para o sangue e o gás carbônico é eliminado."
  },
  {
    cat: "Corpo Humano",
    q: "Qual órgão filtra o sangue e produz a urina?",
    opts: ["Rim", "Pulmão", "Cérebro", "Pâncreas"],
    ans: 0,
    info: "Os dois rins removem resíduos e excesso de água do sangue para manter o organismo limpo."
  },
  {
    cat: "Corpo Humano",
    q: "Qual é o maior órgão do corpo humano?",
    opts: ["Coração", "Pele", "Fígado", "Estômago"],
    ans: 1,
    info: "A pele cobre todo o corpo, protege contra micróbios e ajuda a regular a temperatura."
  },
  {
    cat: "Corpo Humano",
    q: "Qual célula do sangue defende o corpo contra vírus e bactérias?",
    opts: ["Glóbulo branco", "Plaqueta", "Osso", "Neurônio"],
    ans: 0,
    info: "Os glóbulos brancos (leucócitos) formam o exército do sistema imunológico."
  },
  {
    cat: "Corpo Humano",
    q: "O que fazem os glóbulos vermelhos (hemácias) no sangue?",
    opts: ["Transportam oxigênio", "Produzem saliva", "Movem os músculos", "Guardam gordura"],
    ans: 0,
    info: "Eles contêm hemoglobina, proteína rica em ferro que leva oxigênio dos pulmões para o corpo."
  },
  {
    cat: "Corpo Humano",
    q: "Qual sistema comanda pensamentos, movimentos e sentidos?",
    opts: ["Sistema nervoso", "Sistema digestório", "Sistema urinário", "Sistema esquelético"],
    ans: 0,
    info: "O cérebro, a medula e os nervos enviam sinais elétricos rápidos por todo o corpo."
  },
  {
    cat: "Corpo Humano",
    q: "Para que servem as vacinas no organismo?",
    opts: ["Ensinar o sistema imune a se defender de doenças", "Substituir o sangue", "Fazer o cabelo crescer", "Aumentar a febre"],
    ans: 0,
    info: "A vacina prepara o corpo para reconhecer e combater micróbios perigosos antes de uma infecção grave."
  },
  {
    cat: "Corpo Humano",
    q: "Onde começa a digestão dos alimentos no corpo humano?",
    opts: ["Na boca", "No coração", "Nos rins", "Nos pulmões"],
    ans: 0,
    info: "Os dentes trituram a comida e a saliva já inicia a quebra de carboidratos."
  },
  {
    cat: "Corpo Humano",
    q: "Qual é a função principal do esqueleto humano?",
    opts: ["Sustentar o corpo e proteger órgãos internos", "Bombear sangue", "Absorver oxigênio", "Produzir urina"],
    ans: 0,
    info: "O crânio protege o cérebro, as costelas protegem coração e pulmões, e os ossos trabalham com os músculos no movimento."
  }
];

const state = {
  mode: "solo", // solo | secret | turn
  players: [
    { name: "Jogador 1", score: 0, hits: 0 },
    { name: "Jogador 2", score: 0, hits: 0 }
  ],
  activePlayers: [],
  deck: [],
  qIndex: 0,
  turnIndex: 0,
  secretAnswers: [],
  locked: false,
  timeLeft: 30,
  timerId: null,
  settings: {
    fontScale: 1,
    highContrast: false,
    dyslexic: false,
    reduceMotion: false,
    extendedTime: false,
    sound: true
  }
};

const $ = (id) => document.getElementById(id);
const optionButtons = Array.from(document.querySelectorAll(".option-btn"));

let audioCtx = null;

function playTone(freq, duration = 0.14, type = "sine") {
  if (!state.settings.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

function announce(msg) {
  $("srStatus").textContent = msg;
}

function showScreen(name) {
  ["screenLobby", "screenPass", "screenQuiz", "screenPodium"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== name);
  });
  $("btnHome").classList.toggle("hidden", name === "screenLobby");
}

function getBaseTime() {
  return state.settings.extendedTime ? 60 : 30;
}

// Seleção de modo no Lobby
document.querySelectorAll(".mode-card").forEach((card) => {
  card.addEventListener("click", () => {
    state.mode = card.dataset.mode;
    document.querySelectorAll(".mode-card").forEach((c) => c.classList.toggle("active", c === card));
    $("playersBox").classList.toggle("hidden", state.mode === "solo");
    renderPlayerInputs();
  });
});

function renderPlayerInputs() {
  const list = $("playersList");
  list.innerHTML = "";
  state.players.forEach((p, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "player-input-wrap";
    const inp = document.createElement("input");
    inp.type = "text";
    inp.maxLength = 18;
    inp.value = p.name;
    inp.setAttribute("aria-label", "Nome do jogador " + (idx + 1));
    inp.addEventListener("input", (e) => {
      state.players[idx].name = e.target.value.trim() || "Jogador " + (idx + 1);
    });
    wrap.appendChild(inp);
    list.appendChild(wrap);
  });
}

$("btnAddPlayer").addEventListener("click", () => {
  if (state.players.length < 4) {
    state.players.push({ name: "Jogador " + (state.players.length + 1), score: 0, hits: 0 });
    renderPlayerInputs();
  }
});

$("btnRemovePlayer").addEventListener("click", () => {
  if (state.players.length > 2) {
    state.players.pop();
    renderPlayerInputs();
  }
});

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGame() {
  clearInterval(state.timerId);
  const cat = $("selectCategory").value;
  const requested = parseInt($("selectCount").value, 10);

  let pool = cat === "all" ? QUESTIONS.slice() : QUESTIONS.filter((q) => q.cat === cat);
  pool = shuffle(pool).slice(0, Math.min(requested, pool.length));

  state.deck = pool;
  state.qIndex = 0;
  state.turnIndex = 0;
  state.secretAnswers = [];
  state.locked = false;

  if (state.mode === "solo") {
    state.activePlayers = [{ name: "Você", score: 0, hits: 0 }];
  } else {
    state.activePlayers = state.players.map((p, i) => ({
      name: p.name.trim() || "Jogador " + (i + 1),
      score: 0,
      hits: 0
    }));
  }

  if (state.mode === "solo") {
    openQuestionScreen();
  } else {
    openPassScreen();
  }
}

function openPassScreen() {
  clearInterval(state.timerId);
  const player = state.activePlayers[state.turnIndex];
  $("passPlayerName").textContent = player.name;

  if (state.mode === "secret") {
    $("passSubtitle").textContent = "Turno Secreto — passe o aparelho para:";
    $("passInfo").textContent = `Pergunta ${state.qIndex + 1} de ${state.deck.length}. Sua escolha ficará oculta até todos responderem.`;
  } else {
    $("passSubtitle").textContent = "Pergunta por Turno — vez de:";
    $("passInfo").textContent = `Pergunta ${state.qIndex + 1} de ${state.deck.length}. Prepare-se para responder!`;
  }

  showScreen("screenPass");
  announce("Vez de " + player.name);
}

$("btnReadyTurn").addEventListener("click", () => {
  openQuestionScreen();
});

function renderChips() {
  const container = $("playerChips");
  container.innerHTML = "";
  state.activePlayers.forEach((p, idx) => {
    const chip = document.createElement("span");
    chip.className = "player-chip" + (idx === state.turnIndex ? " current" : "");
    chip.textContent = `${p.name}: ${p.score} pts`;
    container.appendChild(chip);
  });
}

function openQuestionScreen() {
  clearInterval(state.timerId);
  const q = state.deck[state.qIndex];
  const player = state.activePlayers[state.turnIndex];

  state.locked = false;
  state.timeLeft = getBaseTime();

  $("activePlayerLabel").textContent = player.name;
  renderChips();
  $("metaProgress").textContent = `Pergunta ${state.qIndex + 1} de ${state.deck.length}`;
  $("metaCategory").textContent = q.cat;
  $("questionText").textContent = q.q;

  $("feedbackBox").classList.add("hidden");
  $("feedbackBox").classList.remove("ok", "bad");
  $("roundResults").classList.add("hidden");
  $("btnNext").classList.add("hidden");

  optionButtons.forEach((btn, idx) => {
    btn.disabled = false;
    btn.classList.remove("is-correct", "is-wrong");
    btn.querySelector(".option-label").textContent = q.opts[idx];
  });

  showScreen("screenQuiz");
  updateTimerUI();
  startTimer();
  announce(`Pergunta ${state.qIndex + 1}. Vez de ${player.name}. ${q.q}`);
}

function updateTimerUI() {
  const total = getBaseTime();
  const pct = Math.max(0, (state.timeLeft / total) * 100);
  $("metaTimer").textContent = `⏱️ ${state.timeLeft}s`;
  $("metaTimer").classList.toggle("danger", state.timeLeft <= 7);
  $("timerBar").style.width = pct + "%";
}

function startTimer() {
  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    state.timeLeft -= 1;
    updateTimerUI();
    if (state.timeLeft <= 0) {
      clearInterval(state.timerId);
      handleAnswer(-1);
    }
  }, 1000);
}

function handleAnswer(chosenIdx) {
  if (state.locked) return;
  state.locked = true;
  clearInterval(state.timerId);

  const q = state.deck[state.qIndex];
  const player = state.activePlayers[state.turnIndex];
  const isCorrect = chosenIdx === q.ans;
  const earned = isCorrect ? 100 + state.timeLeft * 5 : 0;

  if (state.mode === "secret") {
    state.secretAnswers.push({
      playerIndex: state.turnIndex,
      chosenIdx,
      isCorrect,
      earned
    });

    if (isCorrect) {
      player.score += earned;
      player.hits += 1;
    }

    playTone(520, 0.1);
    optionButtons.forEach((btn) => {
      btn.disabled = true;
    });

    if (state.turnIndex < state.activePlayers.length - 1) {
      state.turnIndex += 1;
      openPassScreen();
    } else {
      revealSecretRound(q);
    }
    return;
  }

  if (isCorrect) {
    player.score += earned;
    player.hits += 1;
    playTone(660, 0.16);
  } else {
    playTone(220, 0.2, "sawtooth");
  }

  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.ans) btn.classList.add("is-correct");
    else if (idx === chosenIdx) btn.classList.add("is-wrong");
  });

  renderChips();
  const fb = $("feedbackBox");
  fb.classList.remove("hidden", "ok", "bad");
  fb.classList.add(isCorrect ? "ok" : "bad");

  if (chosenIdx === -1) {
    $("feedbackTitle").textContent = "⏰ Tempo esgotado!";
  } else if (isCorrect) {
    $("feedbackTitle").textContent = `✅ Muito bem, ${player.name}! +${earned} pontos`;
  } else {
    $("feedbackTitle").textContent = `❌ Quase! A resposta certa era: ${q.opts[q.ans]}`;
  }

  $("didYouKnow").innerHTML = `<strong>Você sabia?</strong> ${q.info}`;
  $("btnNext").textContent = state.qIndex + 1 >= state.deck.length ? "🏆 Ver Pódio Final" : "Próxima Pergunta ➡️";
  $("btnNext").classList.remove("hidden");
  announce($("feedbackTitle").textContent);
}

function revealSecretRound(q) {
  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.ans) btn.classList.add("is-correct");
  });

  renderChips();
  const fb = $("feedbackBox");
  fb.classList.remove("hidden", "ok", "bad");
  fb.classList.add("ok");
  $("feedbackTitle").textContent = `🎯 Resposta correta: ${q.opts[q.ans]}`;

  const resultsEl = $("roundResults");
  resultsEl.innerHTML = "";
  resultsEl.classList.remove("hidden");

  state.secretAnswers.forEach((item) => {
    const p = state.activePlayers[item.playerIndex];
    const badge = document.createElement("span");
    badge.className = "round-badge";
    if (item.isCorrect) {
      badge.textContent = `✅ ${p.name} (+${item.earned} pts)`;
    } else if (item.chosenIdx === -1) {
      badge.textContent = `⏰ ${p.name} (tempo esgotado)`;
    } else {
      badge.textContent = `❌ ${p.name}`;
    }
    resultsEl.appendChild(badge);
  });

  $("didYouKnow").innerHTML = `<strong>Você sabia?</strong> ${q.info}`;
  $("btnNext").textContent = state.qIndex + 1 >= state.deck.length ? "🏆 Ver Pódio Final" : "Próxima Rodada ➡️";
  $("btnNext").classList.remove("hidden");
}

$("btnNext").addEventListener("click", () => {
  state.qIndex += 1;
  if (state.qIndex >= state.deck.length) {
    showPodium();
    return;
  }

  if (state.mode === "solo") {
    openQuestionScreen();
  } else if (state.mode === "secret") {
    state.turnIndex = 0;
    state.secretAnswers = [];
    openPassScreen();
  } else {
    state.turnIndex = (state.turnIndex + 1) % state.activePlayers.length;
    openPassScreen();
  }
});

function showPodium() {
  clearInterval(state.timerId);
  const ranked = state.activePlayers.slice().sort((a, b) => b.score - a.score);
  const list = $("podiumList");
  list.innerHTML = "";

  const medals = ["🥇", "🥈", "🥉", "🏅"];
  ranked.forEach((p, idx) => {
    const item = document.createElement("div");
    item.className = "podium-item" + (idx === 0 ? " first" : "");
    item.innerHTML = `<span>${medals[idx] || "🏅"} ${p.name}</span><span>${p.score} pts (${p.hits} acertos)</span>`;
    list.appendChild(item);
  });

  $("podiumSummary").textContent =
    state.mode === "solo"
      ? `Você concluiu ${state.deck.length} perguntas e acertou ${ranked[0].hits}!`
      : `Vitória de ${ranked[0].name} com ${ranked[0].score} pontos!`;

  showScreen("screenPodium");
  playTone(784, 0.25);
}

optionButtons.forEach((btn, idx) => {
  btn.addEventListener("click", () => handleAnswer(idx));
});

document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
  if (!$("a11yModal").classList.contains("hidden")) {
    if (e.key === "Escape") $("a11yModal").classList.add("hidden");
    return;
  }

  if (!$("screenQuiz").classList.contains("hidden")) {
    const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    const k = e.key.toLowerCase();
    if (k in keyMap && !state.locked) {
      e.preventDefault();
      handleAnswer(keyMap[k]);
    } else if (e.key === "Enter" && !$("btnNext").classList.contains("hidden")) {
      e.preventDefault();
      $("btnNext").click();
    }
  } else if (!$("screenPass").classList.contains("hidden") && e.key === "Enter") {
    e.preventDefault();
    $("btnReadyTurn").click();
  }
});

$("btnStart").addEventListener("click", startGame);
$("btnPlayAgain").addEventListener("click", startGame);
$("btnBackLobby").addEventListener("click", () => {
  clearInterval(state.timerId);
  showScreen("screenLobby");
});
$("btnHome").addEventListener("click", () => {
  clearInterval(state.timerId);
  showScreen("screenLobby");
});

// Central de Acessibilidade
function applyA11y() {
  const s = state.settings;
  document.documentElement.style.setProperty("--font-scale", s.fontScale);
  document.body.classList.toggle("high-contrast", s.highContrast);
  document.body.classList.toggle("dyslexic-mode", s.dyslexic);
  document.body.classList.toggle("reduce-motion", s.reduceMotion);

  $("btnContrast").textContent = s.highContrast ? "Ligado" : "Desligado";
  $("btnDyslexic").textContent = s.dyslexic ? "Ligado" : "Desligado";
  $("btnMotion").textContent = s.reduceMotion ? "Ligado" : "Desligado";
  $("btnTime").textContent = s.extendedTime ? "60s (Estendido)" : "30s (Padrão)";
  $("btnSound").textContent = s.sound ? "Ligado" : "Desligado";

  try {
    localStorage.setItem("bioarena_a11y", JSON.stringify(s));
  } catch (_) {}
}

try {
  const saved = JSON.parse(localStorage.getItem("bioarena_a11y") || "null");
  if (saved) Object.assign(state.settings, saved);
} catch (_) {}
applyA11y();

$("btnA11y").addEventListener("click", () => $("a11yModal").classList.remove("hidden"));
$("btnCloseA11y").addEventListener("click", () => $("a11yModal").classList.add("hidden"));
$("a11yModal").addEventListener("click", (e) => {
  if (e.target === $("a11yModal")) $("a11yModal").classList.add("hidden");
});

$("btnFontUp").addEventListener("click", () => {
  state.settings.fontScale = Math.min(1.35, +(state.settings.fontScale + 0.1).toFixed(2));
  applyA11y();
});
$("btnFontDown").addEventListener("click", () => {
  state.settings.fontScale = Math.max(0.85, +(state.settings.fontScale - 0.1).toFixed(2));
  applyA11y();
});
$("btnContrast").addEventListener("click", () => {
  state.settings.highContrast = !state.settings.highContrast;
  applyA11y();
});
$("btnDyslexic").addEventListener("click", () => {
  state.settings.dyslexic = !state.settings.dyslexic;
  applyA11y();
});
$("btnMotion").addEventListener("click", () => {
  state.settings.reduceMotion = !state.settings.reduceMotion;
  applyA11y();
});
$("btnTime").addEventListener("click", () => {
  state.settings.extendedTime = !state.settings.extendedTime;
  applyA11y();
});
$("btnSound").addEventListener("click", () => {
  state.settings.sound = !state.settings.sound;
  applyA11y();
});

renderPlayerInputs();