// ============================================
// DIREITOS HUMANOS APP — JavaScript Principal
// ============================================

const API = {
  artigos:    'api/artigos.php',
  noticias:   'api/noticias.php',
  comentarios:'api/comentarios.php',
  peticao:    'api/peticao.php',
};

// ---- STATE ----
const state = {
  artigos: [],
  noticias: [],
  comentarios: [],
  artigoFiltro: 'Todos',
  noticiaCat: 'Todas',
  quizIndex: 0,
  quizScore: 0,
  likedComments: new Set(JSON.parse(localStorage.getItem('dh_likes') || '[]')),
};

// ---- UTILITÁRIOS ----
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function toast(msg, tipo = 'sucesso') {
  const el = document.getElementById('toast');
  el.textContent = (tipo === 'sucesso' ? '✓ ' : '✕ ') + msg;
  el.className = `toast ${tipo} show`;
  setTimeout(() => el.classList.remove('show'), 3500);
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
}

function initials(name) {
  return name.split(' ').slice(0,2).map(w => w[0]).join('').toUpperCase();
}

// ---- NAVEGAÇÃO ----
function initNav() {
  const hamburger = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');
  hamburger?.addEventListener('click', () => links.classList.toggle('open'));

  // active link no scroll
  const sections = $$('section[id], div[id]');
  const navLinks = $$('.nav-links a[href^="#"]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));

  // fechar menu ao clicar em link
  links?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ---- ANIMAÇÕES DE ENTRADA ----
function initFadeIn() {
  const els = $$('.fade-in');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ---- HERO CONTADOR ----
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString('pt-BR'); clearInterval(timer); }
    else el.textContent = Math.floor(start).toLocaleString('pt-BR');
  }, 16);
}

// ---- ARTIGOS ----
async function loadArtigos() {
  const grid = document.getElementById('artigos-grid');
  if (!grid) return;
  grid.innerHTML = '<div class="empty-state"><div class="loading-spinner" style="width:32px;height:32px;border-color:rgba(26,86,160,0.2);border-top-color:var(--c-azul)"></div></div>';

  try {
    const params = new URLSearchParams();
    if (state.artigoFiltro !== 'Todos') params.set('categoria', state.artigoFiltro);
    const busca = document.getElementById('busca-artigos')?.value || '';
    if (busca) params.set('busca', busca);

    const res = await fetch(`${API.artigos}?action=list&${params}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    state.artigos = json.data;
    renderArtigos();
  } catch (e) {
    grid.innerHTML = `<div class="empty-state"><div class="icon">⚠</div><p>${e.message}</p></div>`;
  }
}

function renderArtigos() {
  const grid = document.getElementById('artigos-grid');
  if (!state.artigos.length) {
    grid.innerHTML = '<div class="empty-state"><div class="icon">🔍</div><p>Nenhum artigo encontrado.</p></div>';
    return;
  }

  const iconMap = { shield:'🛡', heart:'❤', people:'👥', chain:'⛓', gavel:'⚖', balance:'⚖', court:'🏛', lock:'🔒', eye:'👁', compass:'🧭', home:'🏠', flag:'🏳', brain:'🧠', speech:'💬', group:'👥', vote:'🗳', work:'💼', rest:'🌅', house:'🏘', book:'📚', music:'🎭', globe:'🌍', default:'📜' };

  grid.innerHTML = state.artigos.map(a => `
    <div class="artigo-card fade-in" onclick="abrirArtigo(${a.id})" tabindex="0" role="button" aria-label="Ver artigo ${a.numero}: ${a.titulo}">
      <div class="artigo-numero">ART. ${a.numero}</div>
      <div style="font-size:28px;margin-bottom:12px">${iconMap[a.icone] || iconMap.default}</div>
      <h3>${a.titulo}</h3>
      <p>${a.texto}</p>
      <span class="artigo-categoria">${a.categoria}</span>
    </div>
  `).join('');

  initFadeIn();
}

async function loadCategorias() {
  try {
    const res = await fetch(`${API.artigos}?action=categorias`);
    const json = await res.json();
    const tabs = document.getElementById('artigos-filtros');
    if (!tabs || !json.success) return;
    tabs.innerHTML = ['Todos', ...json.data].map(cat => `
      <button class="filter-tab ${cat === state.artigoFiltro ? 'active' : ''}" onclick="filtrarArtigos('${cat}')">${cat}</button>
    `).join('');
  } catch {}
}

function filtrarArtigos(cat) {
  state.artigoFiltro = cat;
  $$('.filter-tab').forEach(t => t.classList.toggle('active', t.textContent === cat));
  loadArtigos();
}

async function abrirArtigo(id) {
  try {
    const res = await fetch(`${API.artigos}?action=get&id=${id}`);
    const json = await res.json();
    if (!json.success) throw new Error();
    const a = json.data;
    const modal = document.getElementById('modal-artigo');
    modal.querySelector('.modal-artigo-num').textContent = `Artigo ${a.numero} da DUDH`;
    modal.querySelector('.modal-artigo-titulo').textContent = a.titulo;
    modal.querySelector('.modal-artigo-texto').textContent = a.texto;

    const comsEl = modal.querySelector('.modal-comentarios');
    if (comsEl) {
      comsEl.innerHTML = a.comentarios?.length
        ? a.comentarios.map(c => `<div style="padding:12px 0;border-bottom:1px solid var(--c-borda);font-size:0.875rem"><strong>${c.nome}</strong>${c.pais ? ` · ${c.pais}` : ''}<br><span style="color:var(--c-texto-sec)">${c.texto}</span></div>`).join('')
        : '<p style="color:var(--c-texto-muted);font-size:0.875rem">Nenhum comentário ainda.</p>';
    }

    // preenche o artigo_id no form de comentário
    const artSelect = document.getElementById('form-artigo-id');
    if (artSelect) artSelect.value = id;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  } catch { toast('Erro ao carregar artigo', 'erro'); }
}

function fecharModal(id) {
  document.getElementById(id)?.classList.remove('open');
  document.body.style.overflow = '';
}

// ---- NOTÍCIAS ----
async function loadNoticias() {
  const lista = document.getElementById('noticias-lista');
  const dest  = document.getElementById('noticia-destaque');
  if (!lista) return;

  try {
    const res = await fetch(`${API.noticias}?action=list&limit=10`);
    const json = await res.json();
    if (!json.success) throw new Error();
    state.noticias = json.data;
    renderNoticias();
  } catch {
    lista.innerHTML = '<div class="empty-state"><p>Erro ao carregar notícias.</p></div>';
  }
}

function renderNoticias() {
  const lista = document.getElementById('noticias-lista');
  const destArea = document.getElementById('noticia-destaque');

  const catAtiva = state.noticiaCat;
  const filtered = catAtiva === 'Todas' ? state.noticias : state.noticias.filter(n => n.categoria === catAtiva);

  const destaques = filtered.filter(n => n.destaque == 1);
  const demais    = filtered.filter(n => n.destaque != 1);

  const emojiCat = { 'Liberdade de Expressão':'🗣', 'Direitos Trabalhistas':'⚒', 'Educação':'📚', 'Direitos Econômicos':'📊', 'Direito ao Asilo':'🏕', 'Democracia':'🗳', 'Saúde':'🏥', default:'📰' };

  if (destArea && destaques.length) {
    const d = destaques[0];
    destArea.innerHTML = `
      <div class="noticia-destaque-card">
        <div class="noticia-destaque-img">${emojiCat[d.categoria] || emojiCat.default}</div>
        <div class="noticia-destaque-body">
          <span class="noticia-badge">⭐ Destaque</span>
          <h2>${d.titulo}</h2>
          <p>${d.resumo}</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="abrirNoticia(${d.id})">Ler matéria completa</button>
          </div>
          <div class="noticia-meta" style="margin-top:20px">
            <span>${d.fonte || 'Redação'}</span>
            <span>•</span>
            <span>${formatDate(d.publicado_em)}</span>
            <span>•</span>
            <span class="tag-categoria">${d.categoria}</span>
          </div>
        </div>
      </div>
    `;
  }

  if (!filtered.length) {
    lista.innerHTML = '<div class="empty-state"><div class="icon">📭</div><p>Nenhuma notícia encontrada.</p></div>';
    return;
  }

  lista.innerHTML = (destaques.length > 1 ? [...destaques.slice(1), ...demais] : demais).map(n => `
    <div class="noticia-card fade-in" onclick="abrirNoticia(${n.id})" tabindex="0">
      <div class="noticia-icon">${emojiCat[n.categoria] || emojiCat.default}</div>
      <div>
        <h4>${n.titulo}</h4>
        <p>${n.resumo}</p>
        <div class="noticia-info">
          <span class="tag-categoria">${n.categoria}</span>
          <span>${d?.fonte || n.fonte || 'Redação'}</span>
          <span>${formatDate(n.publicado_em)}</span>
        </div>
      </div>
    </div>
  `).join('');

  initFadeIn();
}

async function abrirNoticia(id) {
  try {
    const res = await fetch(`${API.noticias}?action=get&id=${id}`);
    const json = await res.json();
    if (!json.success) throw new Error();
    const n = json.data;
    const modal = document.getElementById('modal-noticia');
    modal.querySelector('.modal-noticia-cat').textContent    = n.categoria;
    modal.querySelector('.modal-noticia-titulo').textContent = n.titulo;
    modal.querySelector('.modal-noticia-meta').textContent   = `${n.fonte || 'Redação'} · ${formatDate(n.publicado_em)}`;
    modal.querySelector('.modal-noticia-body').textContent   = n.conteudo;

    const comsEl = modal.querySelector('.modal-comentarios');
    if (comsEl) {
      comsEl.innerHTML = n.comentarios?.length
        ? n.comentarios.map(c => `<div style="padding:12px 0;border-bottom:1px solid var(--c-borda);font-size:0.875rem"><strong>${c.nome}</strong><br><span style="color:var(--c-texto-sec)">${c.texto}</span></div>`).join('')
        : '<p style="color:var(--c-texto-muted);font-size:0.875rem">Nenhum comentário ainda.</p>';
    }

    const notSelect = document.getElementById('form-noticia-id');
    if (notSelect) notSelect.value = id;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  } catch { toast('Erro ao carregar notícia', 'erro'); }
}

async function loadCatsNoticias() {
  try {
    const res = await fetch(`${API.noticias}?action=categorias`);
    const json = await res.json();
    const tabs = document.getElementById('noticias-filtros');
    if (!tabs || !json.success) return;
    tabs.innerHTML = ['Todas', ...json.data].map(cat => `
      <button class="filter-tab ${cat === state.noticiaCat ? 'active' : ''}" onclick="filtrarNoticias('${cat}')">${cat}</button>
    `).join('');
  } catch {}
}

function filtrarNoticias(cat) {
  state.noticiaCat = cat;
  $$('#noticias-filtros .filter-tab').forEach(t => t.classList.toggle('active', t.textContent === cat));
  renderNoticias();
}

// ---- COMENTÁRIOS ----
async function loadComentarios() {
  const lista = document.getElementById('comentarios-lista');
  if (!lista) return;
  try {
    const res = await fetch(`${API.comentarios}?action=list&limit=12`);
    const json = await res.json();
    if (!json.success) throw new Error();
    state.comentarios = json.data;
    renderComentarios();
  } catch {
    lista.innerHTML = '<div class="empty-state"><p>Erro ao carregar comentários.</p></div>';
  }
}

function renderComentarios() {
  const lista = document.getElementById('comentarios-lista');
  if (!state.comentarios.length) {
    lista.innerHTML = '<div class="empty-state"><div class="icon">💬</div><p>Seja o primeiro a comentar!</p></div>';
    return;
  }
  lista.innerHTML = state.comentarios.map(c => `
    <div class="comentario-card fade-in" id="com-${c.id}">
      <div class="comentario-header">
        <div class="comentario-avatar">${initials(c.nome)}</div>
        <div class="comentario-meta">
          <div class="comentario-nome">${escapeHTML(c.nome)}</div>
          <div class="comentario-local">${c.pais ? '🌍 ' + escapeHTML(c.pais) : 'Cidadão do Mundo'}</div>
        </div>
      </div>
      <div class="comentario-texto">"${escapeHTML(c.texto)}"</div>
      <div class="comentario-footer">
        <span>${formatDate(c.created_at)}</span>
        <button class="btn-like ${state.likedComments.has(c.id) ? 'liked' : ''}" onclick="likeComentario(${c.id}, this)" aria-label="Curtir comentário">
          ♥ <span class="like-count">${c.likes}</span>
        </button>
      </div>
    </div>
  `).join('');
  initFadeIn();
}

async function likeComentario(id, btn) {
  if (state.likedComments.has(id)) return;
  try {
    const res = await fetch(`${API.comentarios}?action=like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    const json = await res.json();
    if (json.success) {
      state.likedComments.add(id);
      localStorage.setItem('dh_likes', JSON.stringify([...state.likedComments]));
      btn.classList.add('liked');
      const countEl = btn.querySelector('.like-count');
      countEl.textContent = parseInt(countEl.textContent) + 1;
    }
  } catch {}
}

// ---- FORM COMENTÁRIO ----
function initFormComentario() {
  const form = document.getElementById('form-comentario');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    btn.innerHTML = '<span class="loading-spinner"></span> Enviando…';

    const data = {
      nome:   form.nome.value,
      pais:   form.pais.value,
      email:  form.email.value,
      texto:  form.texto.value,
    };

    // limpar erros anteriores
    $$('.form-erro', form).forEach(el => el.textContent = '');
    const sucesso = form.querySelector('.form-sucesso');
    sucesso.style.display = 'none';

    try {
      const res = await fetch(`${API.comentarios}?action=criar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.errors) {
        Object.entries(json.errors).forEach(([campo, msg]) => {
          const el = form.querySelector(`[data-erro="${campo}"]`);
          if (el) el.textContent = msg;
        });
      } else if (json.success) {
        form.reset();
        sucesso.style.display = 'block';
        toast('Comentário publicado com sucesso!');
        loadComentarios();
      } else {
        toast(json.message || 'Erro ao enviar', 'erro');
      }
    } catch {
      toast('Erro de conexão', 'erro');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Publicar comentário';
    }
  });
}

// ---- PETIÇÃO ----
async function loadTotalPeticoes() {
  try {
    const res = await fetch(`${API.peticao}?action=total`);
    const json = await res.json();
    const el = document.getElementById('contador-peticao');
    if (el) animateCounter(el, json.total || 1247);
  } catch {
    const el = document.getElementById('contador-peticao');
    if (el) el.textContent = '1.247';
  }
}

function initFormPeticao() {
  const form = document.getElementById('form-peticao');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    btn.innerHTML = '<span class="loading-spinner"></span> Enviando…';
    $$('.form-erro', form).forEach(el => el.textContent = '');

    const data = {
      nome:     form.nome.value,
      email:    form.email.value,
      pais:     form.pais.value,
      mensagem: form.mensagem?.value || '',
    };

    try {
      const res = await fetch(`${API.peticao}?action=assinar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.errors) {
        Object.entries(json.errors).forEach(([campo, msg]) => {
          const el = form.querySelector(`[data-erro="${campo}"]`);
          if (el) el.textContent = msg;
        });
      } else if (json.success) {
        form.reset();
        toast('✊ Assinatura registrada! Obrigado pelo compromisso.');
        const el = document.getElementById('contador-peticao');
        if (el) animateCounter(el, json.total);
        form.innerHTML = `<div style="text-align:center;padding:20px"><div style="font-size:48px;margin-bottom:12px">✊</div><h3 style="color:#fff">Obrigado!</h3><p style="color:rgba(255,255,255,0.65)">Sua assinatura foi registrada.</p></div>`;
      } else {
        toast(json.message || 'Erro ao assinar', 'erro');
      }
    } catch {
      toast('Erro de conexão', 'erro');
    } finally {
      if (btn && btn.parentNode) {
        btn.disabled = false;
        btn.textContent = 'Assinar a petição';
      }
    }
  });
}

// ---- QUIZ ----
const perguntas = [
  {
    p: 'Em que ano foi adotada a Declaração Universal dos Direitos Humanos?',
    opcoes: ['1945', '1948', '1950', '1953'],
    correta: 1,
    exp: 'A DUDH foi adotada pela Assembleia Geral da ONU em 10 de dezembro de 1948, em Paris.'
  },
  {
    p: 'Quantos artigos contém a Declaração Universal dos Direitos Humanos?',
    opcoes: ['20', '25', '30', '35'],
    correta: 2,
    exp: 'A DUDH possui 30 artigos que estabelecem os direitos fundamentais de todos os seres humanos.'
  },
  {
    p: 'Qual órgão da ONU é responsável pela promoção dos direitos humanos?',
    opcoes: ['Conselho de Segurança', 'Alto Comissariado (ACNUDH)', 'FMI', 'UNESCO'],
    correta: 1,
    exp: 'O Alto Comissariado das Nações Unidas para os Direitos Humanos (ACNUDH) lidera a agenda da ONU nessa área.'
  },
  {
    p: 'O Artigo 3 da DUDH garante qual direito fundamental?',
    opcoes: ['Direito à educação', 'Direito à vida, liberdade e segurança', 'Liberdade de expressão', 'Direito ao trabalho'],
    correta: 1,
    exp: 'O Artigo 3 declara: "Todo indivíduo tem direito à vida, à liberdade e à segurança pessoal."'
  },
  {
    p: 'Qual princípio está na base de todos os direitos humanos?',
    opcoes: ['Soberania nacional', 'Dignidade inerente da pessoa humana', 'Igualdade econômica', 'Reciprocidade entre estados'],
    correta: 1,
    exp: 'A dignidade inerente de todos os membros da família humana é o fundamento da liberdade, da justiça e da paz.'
  },
];

function initQuiz() {
  state.quizIndex = 0;
  state.quizScore = 0;
  renderQuiz();
}

function renderQuiz() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  if (state.quizIndex >= perguntas.length) {
    container.innerHTML = `
      <div style="text-align:center">
        <div style="font-size:56px;margin-bottom:16px">${state.quizScore >= 4 ? '🏆' : state.quizScore >= 3 ? '🌟' : '📚'}</div>
        <h3 style="color:#fff;font-size:1.5rem;margin-bottom:12px">Resultado: ${state.quizScore}/${perguntas.length}</h3>
        <p style="color:rgba(255,255,255,0.65);margin-bottom:28px">${
          state.quizScore >= 4 ? 'Excelente! Você é um defensor dos direitos humanos!' :
          state.quizScore >= 3 ? 'Muito bem! Continue aprendendo sobre seus direitos.' :
          'Continue estudando! Os direitos humanos são para todos conhecerem.'
        }</p>
        <button class="btn btn-dourado" onclick="initQuiz()">Jogar novamente</button>
      </div>
    `;
    return;
  }

  const q = perguntas[state.quizIndex];
  container.innerHTML = `
    <div class="quiz-progress">
      ${perguntas.map((_, i) => `<div class="quiz-prog-bar ${i < state.quizIndex ? 'done' : i === state.quizIndex ? 'active' : ''}"></div>`).join('')}
    </div>
    <p style="font-size:0.8rem;color:rgba(255,255,255,0.4);margin-bottom:16px">Pergunta ${state.quizIndex + 1} de ${perguntas.length}</p>
    <p class="quiz-pergunta">${q.p}</p>
    <div class="quiz-opcoes">
      ${q.opcoes.map((op, i) => `<button class="quiz-opcao" onclick="responderQuiz(${i})">${op}</button>`).join('')}
    </div>
    <div class="quiz-feedback" id="quiz-feedback"></div>
  `;
}

function responderQuiz(idx) {
  const q = perguntas[state.quizIndex];
  const opcoes = $$('.quiz-opcao');
  opcoes.forEach(btn => btn.disabled = true);
  opcoes[idx].classList.add(idx === q.correta ? 'correta' : 'errada');
  if (idx !== q.correta) opcoes[q.correta].classList.add('correta');

  const fb = document.getElementById('quiz-feedback');
  const acertou = idx === q.correta;
  if (acertou) state.quizScore++;

  fb.className = `quiz-feedback show ${acertou ? 'certo' : 'erro'}`;
  fb.innerHTML = `<strong>${acertou ? '✓ Correto!' : '✕ Incorreto.'}</strong> ${q.exp}`;

  setTimeout(() => {
    state.quizIndex++;
    renderQuiz();
  }, 2200);
}

// ---- MAPA — delegado a assets/js/mapa.js ----
// initMapa() é definido em mapa.js e chamado no DOMContentLoaded abaixo

// ---- LINHA DO TEMPO ----
function initTimeline() {
  const track = document.getElementById('timeline-track');
  if (!track) return;

  const eventos = [
    { ano: '1945', titulo: 'Fundação da ONU', desc: 'A Organização das Nações Unidas é fundada com 51 países, comprometidos com a paz e segurança internacionais.' },
    { ano: '1948', titulo: 'DUDH Adotada', desc: 'A Declaração Universal dos Direitos Humanos é adotada por 48 nações, abstendo-se 8 e sem votos contrários.' },
    { ano: '1950', titulo: 'Convenção Europeia', desc: 'O Conselho da Europa adota a Convenção Europeia dos Direitos Humanos, criando o primeiro sistema regional de proteção.' },
    { ano: '1966', titulo: 'Pactos Internacionais', desc: 'Adotados os Pactos Internacionais sobre Direitos Civis e Políticos e sobre Direitos Econômicos, Sociais e Culturais.' },
    { ano: '1979', titulo: 'Convenção da Mulher', desc: 'A CEDAW (Convenção sobre Eliminação de Discriminação contra a Mulher) é adotada pela Assembleia Geral.' },
    { ano: '1989', titulo: 'Direitos da Criança', desc: 'A Convenção sobre os Direitos da Criança se torna o tratado de direitos humanos mais ratificado da história.' },
    { ano: '1993', titulo: 'Conferência de Viena', desc: 'Declaração e Programa de Ação de Viena reafirma a universalidade, indivisibilidade e interdependência dos direitos humanos.' },
    { ano: '2006', titulo: 'Conselho de DH', desc: 'O Conselho de Direitos Humanos da ONU é criado para substituir a antiga Comissão, com maior legitimidade e eficácia.' },
    { ano: '2030', titulo: 'Agenda 2030', desc: 'Os 17 Objetivos de Desenvolvimento Sustentável integram direitos humanos como condição essencial para o progresso.' },
  ];

  track.innerHTML = eventos.map(e => `
    <div class="timeline-item fade-in">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-ano">${e.ano}</div>
        <h4>${e.titulo}</h4>
        <p style="color:var(--c-texto-sec);font-size:0.9rem;margin-bottom:0">${e.desc}</p>
      </div>
    </div>
  `).join('');
  initFadeIn();
}

// ---- BUSCA ----
function initBusca() {
  const input = document.getElementById('busca-artigos');
  if (!input) return;
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(loadArtigos, 400);
  });
}

// ---- UTILS ----
function escapeHTML(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFadeIn();
  initBusca();
  initFormComentario();
  initFormPeticao();
  initQuiz();
  initTimeline();
  initMapa();

  loadCategorias();
  loadArtigos();
  loadCatsNoticias();
  loadNoticias();
  loadComentarios();
  loadTotalPeticoes();

  // Contadores animados
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        animateCounter(el, parseInt(el.dataset.target || 0));
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  $$('[data-counter]').forEach(el => obs.observe(el));

  // Fechar modal ao clicar fora
  $$('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // Escape fecha modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      $$('.modal-overlay.open').forEach(m => {
        m.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
  });
});
