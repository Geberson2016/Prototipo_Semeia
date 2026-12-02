(() => {
  const root = document.getElementById('trilha-palavra');
  const header = root.querySelector('.tp-header');
  const main = root.querySelector('.tp-main');
  const nav = root.querySelector('.tp-nav');
  const icon = name => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const artwork = ['bread','suitcase','house','ark','robe','bush','sea','dove','rainbow'];
  const artworkPosition = name => {
    const cell = artwork.indexOf(name);
    return `${(cell % 3) * 50}% ${Math.floor(cell / 3) * 50}%`;
  };
  const traditions = {
    presbiteriana: { name: 'Igreja Presbiteriana', theme: 'Aprender juntos', question: 'Ao ler, o que Esdras decidiu fazer?', answers: ['Guardar tudo para si', 'Estudar, praticar e ensinar', 'Deixar de ensinar'], correct: 1, note: 'Esdras se dedicou a estudar, praticar e ensinar. Esdras 7:10.' },
    reformada: { name: 'Igreja Presbiteriana Reformada', theme: 'Ler com atenção', question: 'O que os bereanos examinavam diariamente?', answers: ['As Escrituras', 'As leis romanas', 'Os mapas da cidade'], correct: 0, note: 'Os bereanos examinavam as Escrituras. Atos 17:11.' },
    assembleia: { name: 'Assembleia de Deus', theme: 'Orar em comunidade', question: 'O que a igreja fazia enquanto Pedro estava preso?', answers: ['Preparava uma viagem', 'Organizava uma festa', 'Orava por ele'], correct: 2, note: 'A igreja orava a Deus por Pedro. Atos 12:5.' },
    catolica: { name: 'Igreja Católica', theme: 'Caminhar juntos', question: 'Para onde iam os dois discípulos na passagem de Lucas 24?', answers: ['Belém', 'Emaús', 'Nazaré'], correct: 1, note: 'Os dois discípulos iam para Emaús. Lucas 24:13.' }
  };
  const lessons = [
    { id:'biblia', title:'Conhecendo a Bíblia', icon:'book-open', questions:[
      { question:'Em quais duas partes a Bíblia cristã é organizada?', answers:['Gênesis e Salmos','Antigo e Novo Testamento','Mateus e Apocalipse'], correct:1, note:'A divisão principal da Bíblia cristã é entre Antigo e Novo Testamento.' },
      { question:'Qual livro abre a Bíblia?', answers:['Gênesis','Êxodo','Mateus'], correct:0, note:'Gênesis é o primeiro livro da Bíblia.' },
      { question:'Onde ficam os quatro Evangelhos?', answers:['No livro de Salmos','No Antigo Testamento','No Novo Testamento'], correct:2, note:'Mateus, Marcos, Lucas e João abrem o Novo Testamento.' }
    ] },
    { id:'evangelhos', title:'Os quatro Evangelhos', icon:'library-big', questions:[
      { question:'Qual destes livros é um Evangelho?', answers:['Romanos','Atos','Lucas'], correct:2, note:'Lucas é um dos quatro Evangelhos.' },
      { question:'Em qual Evangelho lemos sobre o bom samaritano?', answers:['Lucas','Marcos','João'], correct:0, note:'A parábola do bom samaritano aparece em Lucas 10:25–37.' }
    ] },
    { id:'oracao', title:'O Pai Nosso', icon:'heart-handshake', questions:[
      { question:'Quem ensina o Pai Nosso em Mateus?', answers:['Pedro','Jesus','Moisés'], correct:1, note:'Jesus ensina o Pai Nosso no Sermão do Monte. Mateus 6:9–13.' },
      { question:'O que se pede para cada dia nessa oração?', answers:['O pão','Uma viagem','Uma nova casa'], art:['bread','suitcase','house'], correct:0, note:'O Pai Nosso inclui um pedido pelo pão de cada dia. Mateus 6:11.' }
    ] }
  ];
  const storyLessons = [
    { id:'noe', title:'Noé e a arca', icon:'sailboat', questions:[
      { question:'O que Deus pediu que Noé construísse?', answers:['Uma casa','Uma arca','Um arco-íris'], art:['house','ark','rainbow'], correct:1, note:'Deus pediu a Noé que construísse uma arca. Gênesis 6:14.' },
      { question:'Qual foi o sinal da aliança após o dilúvio?', answers:['Uma pomba','Uma arca','Um arco-íris'], art:['dove','ark','rainbow'], correct:2, note:'Deus colocou o arco-íris nas nuvens como sinal da aliança. Gênesis 9:13.' }
    ] },
    { id:'jose', title:'José e seus irmãos', icon:'shirt', questions:[
      { question:'O que Jacó deu de presente a José?', answers:['Uma túnica','Um pão','Uma casa'], art:['robe','bread','house'], correct:0, note:'Jacó deu uma túnica especial ao filho José. Gênesis 37:3.' },
      { question:'Para onde José foi levado?', answers:['Para Roma','Para o Egito','Para Belém'], correct:1, note:'José foi levado ao Egito. Gênesis 37:28.' }
    ] },
    { id:'moises', title:'Moisés e o Êxodo', icon:'waves', questions:[
      { question:'O que Moisés viu em chamas?', answers:['Uma casa','Uma arca','Um arbusto'], art:['house','ark','bush'], correct:2, note:'Moisés viu uma sarça, um arbusto que ardia sem se consumir. Êxodo 3:2.' },
      { question:'O que se abriu para o povo passar?', answers:['O mar','Uma arca','Uma casa'], art:['sea','ark','house'], correct:0, note:'O povo atravessou o mar em terra seca. Êxodo 14:21–22.' }
    ] }
  ];
  const practiceSize = 20;
  const demoPixCode = 'PIX-DEMONSTRACAO-DO-PROTOTIPO';
  const extraPracticeQuestions = [
    { question:'Qual era o nome do primeiro homem em Gênesis?', answers:['Adão','Abraão','Jacó'], correct:0, note:'Adão aparece entre os primeiros seres humanos. Gênesis 2:7 e 4:1.' },
    { question:'Onde ficava o jardim de Adão e Eva?', answers:['Em Canaã','No Éden','No Sinai'], correct:1, note:'Deus plantou um jardim no Éden. Gênesis 2:8.' },
    { question:'Qual era o nome do filho de Abraão e Sara?', answers:['Esaú','Samuel','Isaque'], correct:2, note:'Abraão chamou de Isaque o filho que Sara lhe deu. Gênesis 21:3.' },
    { question:'De qual país saíram os israelitas no Êxodo?', answers:['Do Egito','Da Grécia','Da Pérsia'], correct:0, note:'Os israelitas saíram do Egito. Êxodo 12:41.' },
    { question:'Em que monte Moisés recebeu as tábuas?', answers:['Carmelo','Sinai','Sião'], correct:1, note:'Moisés recebeu as tábuas no monte Sinai. Êxodo 31:18.' },
    { question:'No Salmo 23, o Senhor é comparado a quem?', answers:['A um pescador','A um lavrador','A um pastor'], correct:2, note:'O salmo começa chamando o Senhor de pastor. Salmo 23:1.' },
    { question:'Quem enfrentou Golias?', answers:['Davi','Salomão','Daniel'], correct:0, note:'Davi enfrentou Golias. 1 Samuel 17:48–50.' },
    { question:'O que Salomão pediu a Deus para governar?', answers:['Mais terras','Sabedoria','Um exército maior'], correct:1, note:'Salomão pediu discernimento para governar o povo. 1 Reis 3:9–12.' },
    { question:'De onde Jonas orou depois de ser engolido?', answers:['De uma caverna','De um navio','De dentro de um peixe'], correct:2, note:'Jonas orou de dentro do peixe. Jonas 2:1.' },
    { question:'Com quais animais Daniel ficou na cova?', answers:['Leões','Lobos','Ursos'], correct:0, note:'Daniel foi lançado na cova dos leões. Daniel 6:16.' },
    { question:'Quem falou com o rei para defender seu povo?', answers:['Rute','Ester','Sara'], correct:1, note:'Ester pediu ao rei que poupasse seu povo. Ester 7:3–4.' },
    { question:'Com quem Rute decidiu ficar?', answers:['Miriã','Isabel','Noemi'], correct:2, note:'Rute decidiu acompanhar Noemi. Rute 1:16.' },
    { question:'Segundo Mateus, onde Jesus nasceu?', answers:['Belém','Jericó','Nazaré'], correct:0, note:'Mateus situa o nascimento de Jesus em Belém. Mateus 2:1.' },
    { question:'Em que rio João Batista batizava?', answers:['Nilo','Jordão','Eufrates'], correct:1, note:'João batizava no rio Jordão. Mateus 3:5–6.' },
    { question:'Em Caná, em que a água se transformou?', answers:['Em azeite','Em leite','Em vinho'], correct:2, note:'Na festa de casamento, a água se transformou em vinho. João 2:7–9.' },
    { question:'Qual animal se perdeu na parábola de Lucas 15?', answers:['Uma ovelha','Um cabrito','Um jumento'], correct:0, note:'O pastor foi procurar a ovelha perdida. Lucas 15:4–6.' },
    { question:'Em que festa os discípulos estavam reunidos em Atos 2?', answers:['Páscoa','Pentecostes','Festa das Cabanas'], correct:1, note:'Os discípulos estavam juntos no dia de Pentecostes. Atos 2:1.' },
    { question:'Qual livro encerra o Novo Testamento?', answers:['Atos','Romanos','Apocalipse'], correct:2, note:'Apocalipse é o último livro do Novo Testamento.' }
  ];
  const practicePool = [...lessons, ...storyLessons].flatMap(lesson => lesson.questions).concat(extraPracticeQuestions);
  const sections = [
    { title:'Primeiros passos', description:'Conheça os fundamentos da Bíblia.', lessons, hasTradition:true, hasChest:true },
    { title:'Histórias da Bíblia', description:'Explore as histórias de Noé, José e Moisés.', lessons:storyLessons },
    { title:'Fé no dia a dia', description:'Explore como a Bíblia fala sobre escolhas do cotidiano.', topics:['Começar a orar', 'Aprender a perdoar', 'Amar o próximo'] },
    { title:'Pessoas da Bíblia', parent:1, description:'Conheça pessoas e escolhas que marcaram a história bíblica.', topics:['Rute e Noemi', 'Ester e seu povo', 'Paulo e suas viagens'] },
    { title:'Como ler a Bíblia', parent:0, description:'Aprenda a reconhecer diferentes tipos de texto bíblico.', topics:['Histórias e seu contexto', 'Poesia nos Salmos', 'Cartas do Novo Testamento'] }
  ];
  const chestMedal = { title:'Marco da jornada', requirement:'Abrir o baú de Primeiros passos', icon:'medal', earned: data => data.chestOpened };
  const medals = [
    { title:'Primeiro passo', requirement:'Concluir a primeira lição', icon:'sparkles', earned: data => data.completed.includes('biblia') },
    chestMedal,
    { title:'Fundamentos da Bíblia', requirement:'Concluir as três lições comuns', icon:'book-open', earned: data => lessons.every(lesson => data.completed.includes(lesson.id)) },
    { title:'Fé em comunidade', requirement:'Concluir a lição da sua vertente', icon:'award', earned: data => data.completed.some(id => id.startsWith('fe-')) },
    { title:'Explorador da Bíblia', requirement:'Concluir Histórias da Bíblia', icon:'scroll-text', earned: data => storyLessons.every(lesson => data.completed.includes(lesson.id)) }
  ];
  const knownIds = new Set([...lessons, ...storyLessons].map(lesson => lesson.id).concat(Object.keys(traditions).map(id => `fe-${id}`)));
  const dailyGoal = 5;
  const playableTrails = sections.flatMap((section, index) => section.lessons ? [index] : []);
  const recognizedLessons = values => Array.isArray(values) ? [...new Set(values.filter(id => knownIds.has(id)))] : [];
  const storedDay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
  const normalize = snapshot => ({
    tradition: Object.hasOwn(traditions, snapshot?.tradition) ? snapshot.tradition : null,
    completed: recognizedLessons(snapshot?.completed),
    chestOpened: snapshot?.chestOpened === true,
    lastTrail: playableTrails.includes(snapshot?.lastTrail) ? snapshot.lastTrail : playableTrails[0],
    daily: {
      day: storedDay(snapshot?.daily?.day),
      lessonIds: recognizedLessons(snapshot?.daily?.lessonIds),
      lastGoalDay: storedDay(snapshot?.daily?.lastGoalDay),
      streak: Number.isSafeInteger(snapshot?.daily?.streak) && snapshot.daily.streak > 0 ? snapshot.daily.streak : 0
    },
    resetVersion: Number.isSafeInteger(snapshot?.resetVersion) && snapshot.resetVersion >= 0 ? snapshot.resetVersion : 0
  });
  let saved = normalize(window.openai?.widgetState?.privateContent);
  let view = 'map';
  let activeSection = sections[0];
  let returnView = 'map';
  let draft = null;
  let session = null;
  let practiceSummary = null;
  let result = null;
  let preview = null;
  let transitionTimer;
  let renderedDay;
  const persist = () => window.openai?.setWidgetState?.({
    privateContent: saved
  })?.catch(() => {});

  function currentLessons(section = activeSection) {
    if (!section.hasTradition) return section.lessons;
    const tradition = traditions[saved.tradition];
    return [...section.lessons, {
      id: `fe-${saved.tradition}`, title:'Fé em comunidade', icon:'compass',
      theme: tradition?.theme,
      questions: tradition ? [tradition] : []
    }];
  }

  function calendarDay(date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  function dailyStatus(now = new Date()) {
    const today = calendarDay(now);
    const yesterday = calendarDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
    const { day, lessonIds, lastGoalDay, streak } = saved.daily;
    return {
      today,
      lessonIds: day === today ? lessonIds : [],
      streak: lastGoalDay === today || lastGoalDay === yesterday ? streak : 0
    };
  }

  function countDailyLesson(id) {
    const status = dailyStatus();
    if (status.lessonIds.includes(id)) return saved.daily;
    const lessonIds = [...status.lessonIds, id];
    const activity = { ...saved.daily, day: status.today, lessonIds };
    if (lessonIds.length === dailyGoal && activity.lastGoalDay !== status.today) {
      activity.lastGoalDay = status.today;
      activity.streak = status.streak + 1;
    }
    return activity;
  }

  function nextDailyLesson() {
    const { lessonIds } = dailyStatus();
    if (lessonIds.length >= dailyGoal) return null;
    const order = [saved.lastTrail, ...playableTrails.filter(index => index !== saved.lastTrail)];
    for (const reviewing of [false, true]) {
      for (const trail of order) {
        const track = currentLessons(sections[trail]);
        const position = track.findIndex((lesson, index) => {
          const unlocked = index === 0 || saved.completed.includes(track[index - 1].id);
          return unlocked && lesson.questions.length && !lessonIds.includes(lesson.id) && saved.completed.includes(lesson.id) === reviewing;
        });
        if (position !== -1) return { trail, position };
      }
    }
    return null;
  }

  const bar = (done, total, name) => `<div class="tp-meter" role="progressbar" aria-label="${name}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span style="width:${done / total * 100}%"></span></div>`;
  const trackDone = (track = currentLessons()) => track.filter(lesson => saved.completed.includes(lesson.id)).length;
  const dayLabel = days => `${days} ${days === 1 ? 'dia' : 'dias'} de ofensiva`;
  const flame = () => `<span class="tp-streak-flame">${icon('flame')}</span>`;
  const chestReady = () => lessons.slice(0, 2).every(lesson => saved.completed.includes(lesson.id));
  const bibleArt = (turning = false) => `<div class="tp-art" aria-hidden="true"><div class="tp-orbit"></div><span class="tp-page tp-page-left"></span><span class="tp-page tp-page-right"></span>${turning ? '<span class="tp-bible-cover">✦</span>' : ''}<span class="tp-star">✦</span><span class="tp-star tp-star-small">✦</span><span class="tp-star tp-star-other">✦</span></div>`;
  const chestArt = open => `<span class="tp-chest-art ${open ? 'tp-chest-open' : ''}" aria-hidden="true"><span class="tp-chest-base"></span><span class="tp-chest-lid"></span><span class="tp-chest-latch"></span></span>`;

  const mapArt = cell => `<span class="tp-map-art" style="background-position:${(cell % 3) * 50}% ${Math.floor(cell / 3) * 100}%" aria-hidden="true"></span>`;

  function mapButton(section, index) {
    const track = section.lessons ? currentLessons(section) : null;
    const subtrail = section.parent !== undefined;
    const detail = track ? `${trackDone(track)} de ${track.length} lições concluídas` : `${subtrail ? 'Subtrilha · ' : ''}${section.topics.length} temas`;
    return `<button type="button" class="tp-map-node cursor-interaction ${track ? 'tp-map-playable' : ''} ${subtrail ? 'tp-map-child' : ''}" data-action="${track ? 'trail' : 'preview'}" data-value="${index}">
      <span class="tp-map-marker">${mapArt(index)}</span><span><strong>${section.title}</strong><small>${detail}</small></span><span class="tp-map-tag">${icon(track ? 'play' : 'chevron-right')}${track ? 'Jogar' : 'Ver prévia'}</span>
    </button>`;
  }

  function renderMap() {
    const status = dailyStatus();
    const count = status.lessonIds.length;
    const remaining = dailyGoal - count;
    const pending = remaining === 1 ? 'Falta 1 lição' : `Faltam ${remaining} lições`;
    const reminderText = count ? `${pending} para concluir a meta de hoje.` : `Faça ${dailyGoal} lições hoje para ${status.streak ? 'manter' : 'iniciar'} sua ofensiva.`;
    const reminder = remaining > 0 && nextDailyLesson() ? `<aside class="tp-streak-card" aria-label="Meta da ofensiva">${flame()}<div class="tp-streak-copy"><strong class="tp-streak-name">Ofensiva · ${count}/${dailyGoal} hoje</strong><p>${reminderText}</p><button type="button" class="tp-streak-button cursor-interaction" data-action="daily-lesson">${count ? 'Continuar meta' : 'Começar as 5 lições'}</button></div></aside>` : '';
    const trails = sections.map((section, index) => {
      if (section.parent !== undefined) return '';
      const children = sections.map((child, childIndex) => child.parent === index ? `<li>${mapButton(child, childIndex)}</li>` : '').join('');
      return `<li>${index === saved.lastTrail ? reminder : ''}${mapButton(section, index)}${children ? `<ul class="tp-map-branches" aria-label="Subtrilhas de ${section.title}">${children}</ul>` : ''}</li>`;
    }).join('');
    return `<div class="tp-map-banner"><h2 class="tp-title">Mapa da jornada</h2><div class="tp-map-landscape" aria-hidden="true">${mapArt(5)}</div></div>
      <ol class="tp-map" aria-label="Trilhas bíblicas">${trails}</ol>`;
  }

  function renderPractice() {
    if (practiceSummary) {
      return `<div class="tp-practice-success" role="status"><span class="tp-icon">${icon('circle-check')}</span><h2 class="tp-title">Prática concluída!</h2><p>Você acertou ${practiceSummary.right} de ${practiceSize} perguntas na primeira tentativa.</p></div>
        <div class="tp-practice-next"><p>Quer voltar ao mapa ou praticar novamente?</p></div>
        <button type="button" class="tp-primary cursor-interaction" data-action="start-practice">Praticar novamente</button>
        <button type="button" class="tp-secondary cursor-interaction" data-action="map">Voltar ao mapa</button>`;
    }
    return `<div class="tp-practice-poster"><div><h2 class="tp-title">Praticar</h2><p class="tp-practice-details">${practiceSize} perguntas bíblicas sorteadas a cada rodada.</p></div>${mapArt(0)}</div>
      <button type="button" class="tp-primary cursor-interaction" data-action="start-practice">Começar prática</button>`;
  }

  function renderSupport() {
    return `<div class="tp-intro"><h2 class="tp-title">Apoiar</h2></div>
      <section class="tp-pix-card" aria-labelledby="tp-pix-title">
        <h3 id="tp-pix-title">Pix Copia e Cola</h3>
        <label class="tp-pix-label" for="tp-pix-field">Código de demonstração · sem pagamento</label>
        <textarea id="tp-pix-field" class="tp-pix-field" rows="2" readonly spellcheck="false">${demoPixCode}</textarea>
        <button type="button" class="tp-primary cursor-interaction" data-action="copy-pix">${icon('copy')} Copiar código</button>
        <p class="tp-pix-status" role="status"></p>
      </section>
      <section class="tp-support-steps" aria-labelledby="tp-offer-title">
        <h3 id="tp-offer-title">Como ofertar</h3>
        <ol><li>Copie o código acima.</li><li>Abra o app do seu banco.</li><li>Escolha <strong>Pix Copia e Cola</strong> e cole o código.</li></ol>
        <aside class="tp-support-note">${icon('triangle-alert')}<div><strong>Importante</strong><p>Você definirá o valor da doação diretamente no aplicativo do seu banco após colar o código.</p></div></aside>
      </section>`;
  }

  async function copyPix(button) {
    const field = main.querySelector('#tp-pix-field');
    const status = main.querySelector('.tp-pix-status');
    let copied;
    try {
      await navigator.clipboard.writeText(field.value);
      copied = true;
    } catch {
      if (!field.isConnected) return;
      field.focus({ preventScroll: true });
      field.select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      if (copied) button.focus({ preventScroll: true });
    }
    status.textContent = copied ? 'Código copiado.' : 'Código selecionado. Use a opção Copiar do seu dispositivo.';
  }

  function renderPreview() {
    const parent = sections[preview.parent];
    return `<div class="tp-intro"><p class="tp-kicker">${parent ? `Subtrilha de ${parent.title}` : 'Prévia da trilha'}</p><h2 class="tp-title">${preview.title}</h2><p class="tp-muted">${preview.description}</p></div>
      <ul class="tp-topic-list">${preview.topics.map(topic => `<li>${topic}</li>`).join('')}</ul>
      <button type="button" class="tp-primary cursor-interaction" data-action="map">Voltar ao mapa</button>`;
  }

  function chestStep() {
    const ready = chestReady();
    return `<button type="button" class="tp-step tp-chest-step cursor-interaction" data-action="reward" ${ready || saved.chestOpened ? '' : 'disabled'}>
      <span class="tp-icon">${chestArt(saved.chestOpened)}</span>
      <span class="tp-step-text"><strong>Baú da trilha</strong><small>${saved.chestOpened ? chestMedal.title : ready ? 'Uma medalha espera por você' : 'Desbloqueia após 2 lições'}</small></span>
      <span class="tp-step-action">${saved.chestOpened ? 'Coletada' : ready ? 'Abrir' : 'Fechado'}</span>
    </button>`;
  }

  function renderReward() {
    return `<div class="tp-result"><div class="tp-reward-art" aria-hidden="true">${chestArt(true)}<div class="tp-reward-medal">${icon('medal')}</div></div>
      <h2 class="tp-title">Medalha do baú</h2>${medalRow(chestMedal, true)}</div>
      <button type="button" class="tp-primary cursor-interaction" data-action="trail">Voltar à trilha</button>`;
  }

  function renderTransition() {
    return `<div class="tp-transition">${bibleArt(true)}<p class="tp-kicker">Próxima lição</p><h2 class="tp-title">${session.lesson.title}</h2></div>
      <button type="button" class="tp-secondary cursor-interaction" data-action="finish-transition">Ir para a lição</button>`;
  }

  function renderTrail() {
    const track = currentLessons();
    const done = trackDone(track);
    return `<button type="button" class="tp-map-link cursor-interaction" data-action="map">${icon('arrow-left')} Voltar ao mapa</button>
    <section class="tp-hero" aria-label="Sua trilha de leitura">
      ${bibleArt()}
      <div class="tp-hero-copy"><p class="tp-kicker">Trilha bíblica</p><h2 class="tp-title">${activeSection.title}</h2><p>${activeSection.description}</p></div>
      ${bar(done, track.length, 'Lições concluídas')}<div class="tp-meter-label"><span>${done} de ${track.length} lições concluídas</span><span>${Math.round(done / track.length * 100)}%</span></div>
    </section>
    <div class="tp-section-title"><h3>Sua trilha</h3><span>Lições rápidas</span></div>
    <div class="tp-path">${track.map((lesson, index) => {
      const completed = saved.completed.includes(lesson.id);
      const choose = activeSection.hasTradition && index === track.length - 1 && !saved.tradition;
      const locked = !completed && index > 0 && !saved.completed.includes(track[index - 1].id);
      const state = completed ? 'done' : locked ? 'locked' : choose ? 'choose' : 'next';
      const detail = lesson.theme || (choose ? 'Lição da sua vertente' : `${lesson.questions.length} ${lesson.questions.length === 1 ? 'pergunta' : 'perguntas'}`);
      const status = completed ? 'Revisar' : locked ? 'Bloqueada' : choose ? 'Escolher' : 'Começar';
      return `${activeSection.hasChest && index === 2 ? chestStep() : ''}<button type="button" class="tp-step cursor-interaction" data-state="${state}" data-action="${choose && !locked ? 'traditions' : 'lesson'}" data-value="${index}" ${locked ? 'disabled' : ''}>
        <span class="tp-icon">${icon(completed ? 'check' : locked ? 'lock-keyhole' : lesson.icon)}</span>
        <span class="tp-step-text"><strong>${lesson.title}</strong><small>${detail}</small></span><span class="tp-step-action">${status}</span>
      </button>`;
    }).join('')}</div>`;
  }

  function renderTraditions() {
    return `<div class="tp-intro"><h2 class="tp-title">Escolha sua vertente</h2><p class="tp-muted">A última lição de Primeiros passos muda com a sua escolha.</p></div>
      <div class="tp-choices">${Object.entries(traditions).map(([id, tradition]) => `<button type="button" class="tp-choice cursor-interaction" aria-pressed="${draft === id}" data-action="select-tradition" data-value="${id}"><span>${tradition.name}</span>${icon(draft === id ? 'circle-check' : 'circle')}</button>`).join('')}</div>
      <button type="button" class="tp-primary cursor-interaction" data-action="save-tradition" ${draft ? '' : 'disabled'}>Confirmar vertente</button>`;
  }

  function isReviewing() {
    return session.index === session.lesson.questions.length;
  }

  function currentQuestion() {
    return session.lesson.questions[isReviewing() ? session.retry[0] : session.index];
  }

  function renderLesson() {
    const { lesson, index, selected, checked } = session;
    const reviewing = isReviewing();
    const q = currentQuestion();
    const right = selected === q.correct;
    const finishLabel = session.practice ? 'Concluir prática' : 'Concluir lição';
    let nextLabel = 'Continuar';
    if (reviewing) nextLabel = right && session.retry.length === 1 ? finishLabel : 'Continuar revisão';
    else if (index === lesson.questions.length - 1) nextLabel = session.retry.length ? 'Revisar respostas' : finishLabel;
    const remaining = session.retry.length;
    const kicker = reviewing ? `Revisão · ${remaining} ${remaining === 1 ? 'pergunta' : 'perguntas'}` : `${lesson.title} · ${index + 1}/${lesson.questions.length}`;
    const meter = reviewing
      ? bar(session.reviewTotal - remaining + Number(checked && right), session.reviewTotal, 'Perguntas corrigidas na revisão')
      : bar(index + Number(checked), lesson.questions.length, 'Perguntas respondidas');
    const options = q.answers.map((answer, i) => {
      const feedback = checked && i === q.correct ? 'tp-right' : checked && i === selected ? 'tp-wrong' : '';
      const cue = q.art ? `<span class="tp-answer-art" data-art="${q.art[i]}" style="background-position:${artworkPosition(q.art[i])}" aria-hidden="true"></span>` : `<span class="tp-answer-letter" aria-hidden="true">${'ABC'[i]}</span>`;
      return `<button type="button" class="tp-choice cursor-interaction ${feedback}" aria-pressed="${selected === i}" data-action="select-answer" data-value="${i}" ${checked ? 'disabled' : ''}>${cue}<span>${answer}</span>${feedback ? icon(i === q.correct ? 'check' : 'x') : ''}</button>`;
    }).join('');
    return `<div class="tp-intro"><p class="tp-kicker">${kicker}</p>
      ${meter}<h2 id="tp-question" class="tp-title">${q.question}</h2></div>
      <div class="tp-choices ${q.art ? 'tp-illustrated' : ''}" role="group" aria-labelledby="tp-question">${options}</div><div aria-live="polite">${checked ? `<div class="tp-feedback ${right ? '' : 'tp-error'}"><strong>${right ? 'Isso mesmo!' : 'Resposta correta: ' + q.answers[q.correct]}</strong><span>${q.note}</span></div>` : ''}</div>
      <button type="button" class="tp-primary cursor-interaction" data-action="${checked ? 'next-question' : 'check'}" ${selected === null ? 'disabled' : ''}>${checked ? nextLabel : 'Conferir resposta'}</button>`;
  }

  function medalRow(medal, earned) {
    return `<div class="tp-award ${earned ? 'tp-award-earned' : ''}"><span class="tp-icon">${icon(earned ? medal.icon : 'lock-keyhole')}</span><div><strong>${medal.title}</strong><small>${medal.requirement}</small></div><small>${earned ? 'Conquistada' : 'A conquistar'}</small></div>`;
  }

  function renderProgress() {
    const earned = medals.filter(medal => medal.earned(saved)).length;
    const status = dailyStatus();
    const count = Math.min(status.lessonIds.length, dailyGoal);
    const trails = sections.filter(section => section.lessons).map(section => {
      const track = currentLessons(section);
      return `<div class="tp-stat"><strong>${trackDone(track)}/${track.length}</strong>${section.title}</div>`;
    }).join('');
    return `<div class="tp-intro"><h2 class="tp-title">Seu progresso</h2><p class="tp-muted">${traditions[saved.tradition]?.name || 'Trilha bíblica'}</p></div>
      <section class="tp-streak-card" aria-label="Ofensiva">${flame()}<div class="tp-streak-copy"><strong class="tp-streak-name">${dayLabel(status.streak)}</strong><p>${count}/${dailyGoal} lições hoje${count === dailyGoal ? ' · Meta concluída' : ''}</p>${bar(count, dailyGoal, 'Lições da meta diária')}</div></section>
      <div class="tp-stats">${trails}<div class="tp-stat"><strong>${earned}/${medals.length}</strong>Medalhas</div></div>
      <div class="tp-section-title"><h3>Coleção de medalhas</h3></div><div class="tp-awards">${medals.map(medal => medalRow(medal, medal.earned(saved))).join('')}</div>`;
  }

  function renderResult() {
    const nextPosition = session.position + 1;
    const next = currentLessons()[nextPosition];
    const status = dailyStatus();
    const guidedNext = session.fromDaily ? nextDailyLesson() : null;
    const guidedDone = session.fromDaily && !guidedNext;
    const canContinue = session.fromDaily ? Boolean(guidedNext) : Boolean(next?.questions.length);
    const showChest = !session.fromDaily && activeSection.hasChest && session.position === 1 && chestReady() && !saved.chestOpened;
    const streakResult = result.goalReached || session.fromDaily ? `<div class="tp-streak-card tp-streak-result" role="status">${flame()}<div><strong>${result.goalReached ? 'Meta do dia concluída!' : 'Ofensiva'}</strong><p>${result.goalReached ? dayLabel(status.streak) : `${Math.min(status.lessonIds.length, dailyGoal)}/${dailyGoal} lições hoje`}</p></div></div>` : '';
    return `<div class="tp-result"><span class="tp-icon">${icon('circle-check')}</span><h2 class="tp-title">Lição concluída!</h2><p class="tp-muted">${result.right} de ${result.total} ${result.total === 1 ? 'resposta correta' : 'respostas corretas'} na primeira tentativa</p>${result.newMedals.map(medal => medalRow(medal, true)).join('')}</div>
      ${streakResult}
      ${showChest ? '<button type="button" class="tp-primary cursor-interaction" data-action="reward">Abrir baú</button>' : ''}
      ${canContinue ? `<button type="button" class="${showChest ? 'tp-secondary' : 'tp-primary'} cursor-interaction" ${guidedNext ? 'data-action="daily-lesson"' : `data-action="lesson" data-value="${nextPosition}"`}>Próxima lição</button>` : ''}
      ${guidedDone ? '<button type="button" class="tp-primary cursor-interaction" data-action="map">Voltar ao mapa</button>' : ''}
      <button type="button" class="${showChest || canContinue || guidedDone ? 'tp-secondary' : 'tp-primary'} cursor-interaction" data-action="trail">Voltar à trilha</button>`;
  }

  function renderReset() {
    return `<div class="tp-intro"><p class="tp-kicker">Protótipo</p><h2 class="tp-title">Resetar progresso?</h2><p class="tp-muted">As lições, as medalhas, o baú e a ofensiva voltam ao início. Sua vertente fica selecionada.</p></div>
      <button type="button" class="tp-primary cursor-interaction" data-action="confirm-reset">Resetar progresso</button>
      <button type="button" class="tp-secondary cursor-interaction" data-action="back">Cancelar</button>`;
  }

  function render() {
    renderedDay = calendarDay(new Date());
    const showSelector = ['map', 'trail', 'practice', 'progress'].includes(view);
    const inMap = view === 'map' || view === 'trail' || view === 'support';
    const lessonExitLabel = session?.practice ? 'Sair da prática' : 'Sair da lição';
    const exitLabel = view === 'lesson' ? lessonExitLabel : 'Voltar';
    const navigation = showSelector
      ? `<button type="button" class="tp-select cursor-interaction" data-action="traditions" aria-label="${saved.tradition ? 'Trocar vertente, ' + traditions[saved.tradition].name : 'Escolher vertente'}">${traditions[saved.tradition]?.name || 'Escolher vertente'}${icon('chevron-down')}</button>`
      : `<button type="button" class="tp-back cursor-interaction" data-action="back">${icon('chevron-left')}${exitLabel}</button>`;
    const more = view === 'map' ? `<details class="tp-more"><summary class="cursor-interaction" aria-label="Mais opções"><span aria-hidden="true">⋯</span></summary>
      <div class="tp-more-options"><button type="button" class="cursor-interaction" data-action="support">${icon('heart')} Apoiar o projeto</button>
      <button type="button" class="cursor-interaction" data-action="reset">${icon('rotate-ccw')} Resetar progresso</button></div></details>` : '';
    header.innerHTML = `<div class="tp-brand"><span class="tp-brand-mark">${icon('book-open')}</span><span>Semeia</span></div>
      <div class="tp-header-actions">${navigation}${more}</div>`;
    main.innerHTML = ({ map: renderMap, preview: renderPreview, trail: renderTrail, traditions: renderTraditions, lesson: renderLesson, transition: renderTransition, reward: renderReward, practice: renderPractice, progress: renderProgress, support: renderSupport, result: renderResult, reset: renderReset })[view]();
    nav.innerHTML = showSelector || view === 'support' ? `<button type="button" class="cursor-interaction" data-action="map" ${inMap ? 'aria-current="page"' : ''}>${icon('map')} Mapa</button><button type="button" class="cursor-interaction" data-action="practice" ${view === 'practice' ? 'aria-current="page"' : ''}>${icon('list-checks')} Praticar</button><button type="button" class="cursor-interaction" data-action="progress" ${view === 'progress' ? 'aria-current="page"' : ''}>${icon('trophy')} Progresso</button>` : '';
    globalThis.lucide?.createIcons({ attrs: { width: 16, height: 16 } });
  }

  function focusMainControl() {
    const control = main.querySelector(view === 'reset' ? '[data-action="back"]' : 'button:not(:disabled)') ?? nav.querySelector('[aria-current]');
    control?.focus({ preventScroll: true });
  }

  function quizSession(lesson, details) {
    return { lesson, ...details, index: 0, retry: [], reviewTotal: 0, selected: null, checked: false, right: 0 };
  }

  function advanceQuestion() {
    if (isReviewing()) {
      const correct = session.selected === currentQuestion().correct;
      const previous = session.retry.shift();
      if (!correct) session.retry.push(previous);
    } else {
      session.index += 1;
      if (isReviewing()) session.reviewTotal = session.retry.length;
    }
    session.selected = null;
    session.checked = false;
    return !isReviewing() || session.retry.length > 0;
  }

  function startLesson(position, fromDaily = false) {
    const lesson = currentLessons()[position];
    if (!lesson?.questions.length) return;
    const lastTrail = sections.indexOf(activeSection);
    if (lastTrail !== saved.lastTrail) {
      saved = { ...saved, lastTrail };
      persist();
    }
    session = quizSession(lesson, { position, fromDaily });
    if (position === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      view = 'lesson';
      return;
    }
    view = 'transition';
    transitionTimer = window.setTimeout(() => {
      if (view !== 'transition') return;
      view = 'lesson';
      render();
      main.scrollTop = 0;
      focusMainControl();
    }, 1100);
  }

  function startPractice() {
    const questions = [...practicePool];
    for (let i = 0; i < practiceSize; i += 1) {
      const next = i + Math.floor(Math.random() * (questions.length - i));
      [questions[i], questions[next]] = [questions[next], questions[i]];
    }
    session = quizSession({ title: 'Prática', questions: questions.slice(0, practiceSize) }, { practice: true });
    view = 'lesson';
  }

  root.addEventListener('click', event => {
    const menu = header.querySelector('.tp-more[open]');
    if (menu && !menu.contains(event.target)) menu.open = false;
    const button = event.target.closest('button[data-action]');
    if (!button || button.disabled) return;
    const { action, value } = button.dataset;
    const previousView = view;
    switch (action) {
      case 'map':
      case 'practice':
      case 'support':
      case 'progress': view = action; break;
      case 'copy-pix': void copyPix(button); return;
      case 'trail':
        if (value !== undefined) activeSection = sections[Number(value)];
        view = 'trail';
        break;
      case 'preview': preview = sections[Number(value)]; view = 'preview'; break;
      case 'traditions': returnView = view; draft = saved.tradition; view = 'traditions'; break;
      case 'select-tradition': draft = value; break;
      case 'save-tradition': saved = { ...saved, tradition: draft }; persist(); view = returnView; break;
      case 'back':
        if (view === 'lesson' && session.practice) {
          session = null;
          view = 'practice';
        } else {
          view = ({ traditions: returnView, preview: 'map', reset: 'map', support: 'map' })[view] ?? 'trail';
        }
        break;
      case 'reset': view = 'reset'; break;
      case 'confirm-reset':
        saved = normalize({ tradition: saved.tradition, resetVersion: saved.resetVersion + 1 });
        session = null;
        result = null;
        practiceSummary = null;
        persist();
        view = 'map';
        break;
      case 'lesson': startLesson(Number(value)); break;
      case 'daily-lesson': {
        const next = nextDailyLesson();
        if (next) {
          activeSection = sections[next.trail];
          startLesson(next.position, true);
        }
        break;
      }
      case 'start-practice': startPractice(); break;
      case 'finish-transition': view = 'lesson'; break;
      case 'reward':
        if (!activeSection.hasChest || (!saved.chestOpened && !chestReady())) return;
        if (!saved.chestOpened) {
          saved = { ...saved, chestOpened: true };
          persist();
        }
        view = 'reward';
        break;
      case 'select-answer': session.selected = Number(value); break;
      case 'check':
        session.checked = true;
        if (!isReviewing()) {
          if (session.selected === currentQuestion().correct) session.right += 1;
          else session.retry.push(session.index);
        }
        break;
      case 'next-question':
        if (advanceQuestion()) break;
        if (session.practice) {
          practiceSummary = { right: session.right };
          session = null;
          view = 'practice';
        } else {
          const daily = countDailyLesson(session.lesson.id);
          const next = normalize({ ...saved, completed: [...saved.completed, session.lesson.id], daily });
          result = {
            right: session.right,
            total: session.lesson.questions.length,
            goalReached: next.daily.lastGoalDay !== saved.daily.lastGoalDay,
            newMedals: medals.filter(medal => medal.earned(next) && !medal.earned(saved))
          };
          saved = next;
          persist();
          view = 'result';
        }
        break;
    }
    if (view !== 'practice') practiceSummary = null;
    if (previousView === 'transition' && view !== 'transition') window.clearTimeout(transitionTimer);
    render();
    if (previousView !== view || action === 'next-question') {
      main.scrollTop = 0;
      focusMainControl();
    } else {
      const targetAction = action === 'check' ? 'next-question' : action;
      root.querySelector(`[data-action="${targetAction}"]${value === undefined ? '' : `[data-value="${value}"]`}`)?.focus({ preventScroll: true });
    }
  });

  root.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const menu = header.querySelector('.tp-more[open]');
    if (!menu) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });

  function refreshCalendar() {
    if (document.visibilityState === 'visible' && (view === 'map' || view === 'progress') && renderedDay !== calendarDay(new Date())) render();
  }
  window.addEventListener('focus', refreshCalendar);
  document.addEventListener('visibilitychange', refreshCalendar);

  window.addEventListener('openai:set_globals', event => {
    const snapshot = event.detail?.globals?.widgetState?.privateContent;
    if (snapshot && ['map', 'trail', 'practice', 'progress', 'support'].includes(view)) {
      const incoming = normalize(snapshot);
      if (incoming.resetVersion < saved.resetVersion) return;
      saved = incoming;
      render();
    }
  });
  render();
})();
