'use strict';

const STREAMX_API_URL = 'https://api.streamx.qzz.io';

const CHAVES_STORAGE = {
  favoritos: 'telaviva_favoritos_v1',
  filmesSalvos: 'telaviva_filmes_salvos_v1',
  historico: 'telaviva_historico_v1',
  acessibilidade: 'telaviva_acessibilidade_v1'
};

const filmesCatalogo = [
  {
    id: 'tmdb-598',
    titulo: 'Cidade de Deus',
    ano: '2002',
    nota: '8.4',
    categoria: 'nacional',
    sinopse: 'Buscapé cresce em meio à violência da Cidade de Deus e encontra na fotografia um novo olhar sobre sua realidade.',
    poster: 'https://images.metahub.space/poster/small/tt0317248/img'
  },
  {
    id: 'tmdb-157336',
    titulo: 'Interestelar',
    ano: '2014',
    nota: '8.4',
    categoria: 'ficcao',
    sinopse: 'Uma equipe de exploradores viaja por um buraco de minhoca no espaço na tentativa de garantir a sobrevivência da humanidade.',
    poster: 'https://images.metahub.space/poster/small/tt0816692/img'
  },
  {
    id: 'tmdb-40096',
    titulo: 'O Auto da Compadecida',
    ano: '2000',
    nota: '8.4',
    categoria: 'nacional',
    sinopse: 'As aventuras de João Grilo e Chicó, dois nordestinos pobres que vivem de golpes para sobreviver no sertão.',
    poster: 'https://images.metahub.space/poster/small/tt0271383/img'
  }
];

let filmesEmExibicao = filmesCatalogo.slice();
let filtroAtual = 'todos';
let favoritosIds = [];
let filmesSalvosMap = {};
let historicoBuscas = [];
let configAcessibilidade = {
  escala: 1,
  altoContraste: false,
  pretoBranco: false
};

const listaFilmesEl = document.getElementById('lista-filmes');
const statusVitrineEl = document.getElementById('status-vitrine');
const formBuscaEl = document.getElementById('form-busca-tmdb');
const campoBuscaEl = document.getElementById('campo-busca');
const btnBuscarEl = document.getElementById('btn-buscar-tmdb');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

const blocoHistoricoEl = document.getElementById('bloco-historico');
const listaHistoricoEl = document.getElementById('lista-historico');
const listaFavoritosEl = document.getElementById('lista-favoritos');
const contadorFavoritosEl = document.getElementById('contador-favoritos');
const btnLimparListaEl = document.getElementById('btn-limpar-lista');

const btnDiminuirFonteEl = document.getElementById('btn-diminuir-fonte');
const btnAumentarFonteEl = document.getElementById('btn-aumentar-fonte');
const btnContrasteEl = document.getElementById('btn-contraste');
const btnPretoBrancoEl = document.getElementById('btn-preto-branco');

function lerStorage(chave, fallback) {
  try {
    const salvo = window.localStorage.getItem(chave);
    return salvo ? JSON.parse(salvo) : fallback;
  } catch (erro) {
    return fallback;
  }
}

function salvarStorage(chave, valor) {
  try {
    window.localStorage.setItem(chave, JSON.stringify(valor));
  } catch (erro) { }
}

function carregarEstadoLocal() {
  favoritosIds = lerStorage(CHAVES_STORAGE.favoritos, []);
  filmesSalvosMap = lerStorage(CHAVES_STORAGE.filmesSalvos, {});
  historicoBuscas = lerStorage(CHAVES_STORAGE.historico, []);
  configAcessibilidade = lerStorage(CHAVES_STORAGE.acessibilidade, {
    escala: 1,
    altoContraste: false,
    pretoBranco: false
  });
}

function aplicarAcessibilidade() {
  document.documentElement.style.setProperty('--escala-itens', String(configAcessibilidade.escala));
  document.body.classList.toggle('alto-contraste', Boolean(configAcessibilidade.altoContraste));
  document.documentElement.classList.toggle('preto-e-branco', Boolean(configAcessibilidade.pretoBranco));

  btnContrasteEl.setAttribute('aria-pressed', String(Boolean(configAcessibilidade.altoContraste)));
  btnPretoBrancoEl.setAttribute('aria-pressed', String(Boolean(configAcessibilidade.pretoBranco)));

  salvarStorage(CHAVES_STORAGE.acessibilidade, configAcessibilidade);
}

function alterarTamanhoItens(delta) {
  const novaEscala = Math.min(1.25, Math.max(0.85, Number((configAcessibilidade.escala + delta).toFixed(2))));
  configAcessibilidade.escala = novaEscala;
  aplicarAcessibilidade();
  statusVitrineEl.textContent = `Tamanho dos itens ajustado para ${Math.round(novaEscala * 100)}%.`;
}

function gerarLinkWhatsApp(filme) {
  const texto = `Indicação de filme no TelaViva: *${filme.titulo}* (${filme.ano}) — ${filme.nota}. ${filme.sinopse}`;
  return `https://wa.me/?text=${encodeURIComponent(texto)}`;
}

const mediaDesktop = window.matchMedia('(min-width: 640px)');

function renderizarFilmes(lista) {
  listaFilmesEl.innerHTML = '';

  if (!lista.length) {
    listaFilmesEl.innerHTML = `
          <div class="vitrine-vazia">
            <p>Nenhum filme encontrado para esta busca. Tente outro título.</p>
          </div>
        `;
    statusVitrineEl.textContent = 'Nenhum filme encontrado.';
    return;
  }

  const limite = mediaDesktop.matches ? 6 : 3;
  const listaVisivel = lista.slice(0, limite);

  listaVisivel.forEach((filme, indice) => {
    const estaSalvo = favoritosIds.includes(filme.id);
    const article = document.createElement('article');
    article.className = 'superficie-acessivel filme-card';

    const atributosImagem = indice === 0
      ? 'fetchpriority="high" decoding="async"'
      : 'loading="lazy" decoding="async"';

    const iconeSalvar = estaSalvo
      ? '<svg class="icone-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path><path d="M9 10l2 2 4-4"></path></svg>'
      : '<svg class="icone-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path><path d="M12 7v6"></path><path d="M9 10h6"></path></svg>';

    const iconeWhatsApp = '<svg class="icone-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>';

    article.innerHTML = `
          <div class="filme-conteudo">
            <div class="filme-poster-box">
              <img
                src="${filme.poster}"
                alt="Pôster do filme ${filme.titulo}"
                width="400"
                height="600"
                ${atributosImagem}
                referrerpolicy="no-referrer"
                onerror="this.onerror=null;this.src='https://lh3.googleusercontent.com/aida/ALJJyrCpgoFI3iiusgDI-lzAk7-DFhbZ7FbUscl7DHR2zvYZJK5lCEunoQSaqQzlFTPGhFUymcfI3FgHi913ZaKaeYl2LVfL2uoZ-ijQ_x83-EyHFD_7QRW_9cZZfcXa5gnI8i62cLIy1DyW5Fmdn-0T6yMvuftBE1vIb6meWCs4z8Nnc2nzD0hLBqeyR8-vmiJsLzCr0g7Fbz8dHFbSr_wgkeMcG6zO0pUsqNoKCbje2z1q7SqGOqjkoId8uoQ';"
                class="filme-poster"
              />
            </div>
            <div class="filme-info">
              <p class="filme-meta">${filme.ano} • ${filme.nota}</p>
              <h3 class="filme-titulo">${filme.titulo}</h3>
              <p class="filme-sinopse">${filme.sinopse}</p>
            </div>
          </div>
          <footer class="filme-acoes">
            <button
              type="button"
              data-id="${filme.id}"
              aria-pressed="${String(estaSalvo)}"
              class="btn-favoritar"
            >
              ${iconeSalvar}
              <span>${estaSalvo ? 'Salvo na lista' : 'Salvar na lista'}</span>
            </button>
            <a
              href="${gerarLinkWhatsApp(filme)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Indicar o filme ${filme.titulo} no WhatsApp"
              class="btn-pill btn-whatsapp"
            >
              ${iconeWhatsApp}
              <span>Indicar no WhatsApp</span>
            </a>
          </footer>
        `;

    listaFilmesEl.appendChild(article);
  });

  statusVitrineEl.textContent = `Exibindo ${listaVisivel.length} ${listaVisivel.length === 1 ? 'filme' : 'filmes'} na vitrine.`;
}

mediaDesktop.addEventListener('change', () => renderizarFilmes(filmesEmExibicao));

function renderizarHistorico() {
  listaHistoricoEl.innerHTML = '';
  blocoHistoricoEl.hidden = historicoBuscas.length === 0;

  historicoBuscas.forEach((termo) => {
    const li = document.createElement('li');
    li.className = 'chip-historico';

    li.innerHTML = `
      <button type="button" class="btn-usar-historico" data-termo="${termo}">
        <span>${termo}</span>
      </button>
      <button type="button" class="btn-remover-historico" data-termo="${termo}" aria-label="Remover ${termo} do histórico">
        <svg class="icone-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;

    listaHistoricoEl.appendChild(li);
  });
}

function renderizarFavoritos() {
  contadorFavoritosEl.textContent = String(favoritosIds.length);
  listaFavoritosEl.innerHTML = '';

  if (!favoritosIds.length) {
    listaFavoritosEl.innerHTML = `
      <li class="favorito-vazio">
        <p>Nenhum filme salvo ainda. Toque em "Salvar na lista" em qualquer cartão acima.</p>
      </li>
    `;
    return;
  }

  favoritosIds.forEach((id) => {
    const filme =
      filmesSalvosMap[id] ||
      filmesCatalogo.find((f) => f.id === id) ||
      filmesEmExibicao.find((f) => f.id === id);
    if (!filme) return;

    const item = document.createElement('li');
    item.className = 'favorito-item';
    item.innerHTML = `
      <div class="favorito-info">
        <span class="favorito-titulo">${filme.titulo}</span>
        <span class="filme-meta">${filme.ano} • ${filme.nota}</span>
      </div>
      <div class="favorito-acoes">
        <a
          href="${gerarLinkWhatsApp(filme)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Indicar ${filme.titulo} no WhatsApp"
          class="btn-pill btn-icone-circulo"
        >
          <svg class="icone-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
          </svg>
        </a>
        <button
          type="button"
          data-id="${filme.id}"
          aria-label="Remover ${filme.titulo} da lista"
          class="btn-remover-favorito btn-icone-circulo"
        >
          <svg class="icone-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `;
    listaFavoritosEl.appendChild(item);
  });
}

function alternarFavorito(filmeId) {
  const indice = favoritosIds.indexOf(filmeId);
  if (indice === -1) {
    favoritosIds.push(filmeId);
    const filmeEncontrado =
      filmesEmExibicao.find((f) => f.id === filmeId) ||
      filmesCatalogo.find((f) => f.id === filmeId);
    if (filmeEncontrado) {
      filmesSalvosMap[filmeId] = filmeEncontrado;
      salvarStorage(CHAVES_STORAGE.filmesSalvos, filmesSalvosMap);
    }
  } else {
    favoritosIds.splice(indice, 1);
  }
  salvarStorage(CHAVES_STORAGE.favoritos, favoritosIds);
  renderizarFilmes(filmesEmExibicao);
  renderizarFavoritos();
}

const cacheTraducao = {};

async function traduzirParaPt(texto) {
  const limpo = (texto || '').trim();
  if (!limpo) return '';
  if (cacheTraducao[limpo]) return cacheTraducao[limpo];

  try {
    const urlTraducao = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=pt&dt=t&q=${encodeURIComponent(limpo)}`;
    const res = await fetch(urlTraducao, { credentials: 'omit' });
    if (!res.ok) return limpo;
    const dados = await res.json();
    const traduzido = Array.isArray(dados[0])
      ? dados[0].map((parte) => parte[0] || '').join('')
      : limpo;
    cacheTraducao[limpo] = traduzido || limpo;
    return cacheTraducao[limpo];
  } catch (erro) {
    return limpo;
  }
}

const cacheCategorias = {};
const FILMES_NACIONAIS_IDS = [
  'tt0317248',
  'tt14961016',
  'tt0861739',
  'tt0140888',
  'tt0271383',
  'tt2762506'
];

async function mapearFilmeComTraducao(meta, fallbackItem) {
  const base = meta || {};
  const fb = fallbackItem || {};
  const tituloOriginal = base.name || fb.name || 'Título indisponível';
  const sinopseOriginal = base.description || '';

  const [tituloPt, sinopsePt] = await Promise.all([
    traduzirParaPt(tituloOriginal),
    sinopseOriginal ? traduzirParaPt(sinopseOriginal) : Promise.resolve('Sinopse não informada.')
  ]);

  return {
    id: base.imdb_id || fb.imdb_id || fb.id,
    titulo: tituloPt,
    ano: base.year || base.releaseInfo || fb.releaseInfo || '—',
    nota: base.imdbRating ? `IMDb ${base.imdbRating}` : 'Filme',
    categoria: 'todos',
    sinopse: sinopsePt,
    poster: base.poster || fb.poster || 'https://lh3.googleusercontent.com/aida/ALJJyrCpgoFI3iiusgDI-lzAk7-DFhbZ7FbUscl7DHR2zvYZJK5lCEunoQSaqQzlFTPGhFUymcfI3FgHi913ZaKaeYl2LVfL2uoZ-ijQ_x83-EyHFD_7QRW_9cZZfcXa5gnI8i62cLIy1DyW5Fmdn-0T6yMvuftBE1vIb6meWCs4z8Nnc2nzD0hLBqeyR8-vmiJsLzCr0g7Fbz8dHFbSr_wgkeMcG6zO0pUsqNoKCbje2z1q7SqGOqjkoId8uoQ'
  };
}

async function carregarIndicacoesPorCategoria(categoria) {
  if (cacheCategorias[categoria]) {
    filmesEmExibicao = cacheCategorias[categoria].slice();
    renderizarFilmes(filmesEmExibicao);
    return;
  }

  statusVitrineEl.textContent = 'Carregando indicações...';

  try {
    let resultados = [];

    if (categoria === 'nacional') {
      const metas = await Promise.all(
        FILMES_NACIONAIS_IDS.map(async (imdbId) => {
          const res = await fetch(`${STREAMX_API_URL}/meta/movie/${encodeURIComponent(imdbId)}?enrich=0`, { credentials: 'omit' });
          if (!res.ok) return null;
          const dados = await res.json();
          return dados.meta || null;
        })
      );
      resultados = await Promise.all(
        metas.filter(Boolean).map((meta) => mapearFilmeComTraducao(meta))
      );
    } else {
      let urlEndpoint = `${STREAMX_API_URL}/catalog/movie/top`;
      if (categoria === 'ficcao') {
        urlEndpoint = `${STREAMX_API_URL}/catalog/movie/top?genre=Sci-Fi`;
      } else if (categoria === 'drama') {
        urlEndpoint = `${STREAMX_API_URL}/catalog/movie/top?genre=Drama`;
      }

      const res = await fetch(urlEndpoint, { credentials: 'omit' });
      if (!res.ok) throw new Error('Erro ao carregar indicações.');
      const dados = await res.json();
      let listaBruta = dados.metas || [];

      if (categoria === 'maior-nota') {
        listaBruta = listaBruta
          .slice()
          .sort((a, b) => parseFloat(b.imdbRating || 0) - parseFloat(a.imdbRating || 0));
      }

      resultados = await Promise.all(
        listaBruta.slice(0, 6).map((item) => mapearFilmeComTraducao(item))
      );
    }

    if (resultados.length) {
      cacheCategorias[categoria] = resultados;
      filmesEmExibicao = resultados.slice();
    } else {
      throw new Error('Sem indicações disponíveis');
    }
  } catch (erro) {
    filmesEmExibicao = categoria === 'todos' || categoria === 'maior-nota'
      ? filmesCatalogo.slice()
      : filmesCatalogo.filter((f) => f.categoria === categoria);
  } finally {
    renderizarFilmes(filmesEmExibicao);
  }
}

async function buscarFilmesTmdb(termo) {
  const consulta = termo.trim();
  if (!consulta) {
    await carregarIndicacoesPorCategoria(filtroAtual);
    return;
  }

  if (!historicoBuscas.includes(consulta)) {
    historicoBuscas = [consulta, ...historicoBuscas].slice(0, 5);
    salvarStorage(CHAVES_STORAGE.historico, historicoBuscas);
    renderizarHistorico();
  }

  btnBuscarEl.disabled = true;
  statusVitrineEl.textContent = `Buscando e traduzindo "${consulta}"...`;

  try {
    const urlBusca = `${STREAMX_API_URL}/search?q=${encodeURIComponent(consulta)}&type=movie`;
    const resposta = await fetch(urlBusca, { credentials: 'omit' });
    if (!resposta.ok) throw new Error('Erro ao consultar filmes.');

    const dados = await resposta.json();
    const resultadosBasicos = (dados.metas || []).slice(0, 6);

    filmesEmExibicao = await Promise.all(
      resultadosBasicos.map(async (item) => {
        try {
          const resMeta = await fetch(`${STREAMX_API_URL}/meta/movie/${encodeURIComponent(item.id)}?enrich=0`, { credentials: 'omit' });
          const dadosMeta = resMeta.ok ? await resMeta.json() : {};
          return await mapearFilmeComTraducao(dadosMeta.meta, item);
        } catch (erroMeta) {
          return await mapearFilmeComTraducao(null, item);
        }
      })
    );
  } catch (erro) {
    const termoLower = consulta.toLowerCase();
    filmesEmExibicao = filmesCatalogo.filter((f) =>
      f.titulo.toLowerCase().includes(termoLower) ||
      f.sinopse.toLowerCase().includes(termoLower)
    );
  } finally {
    btnBuscarEl.disabled = false;
    renderizarFilmes(filmesEmExibicao);
  }
}

btnDiminuirFonteEl.addEventListener('click', () => alterarTamanhoItens(-0.08));
btnAumentarFonteEl.addEventListener('click', () => alterarTamanhoItens(0.08));

btnContrasteEl.addEventListener('click', () => {
  configAcessibilidade.altoContraste = !configAcessibilidade.altoContraste;
  aplicarAcessibilidade();
});

btnPretoBrancoEl.addEventListener('click', () => {
  configAcessibilidade.pretoBranco = !configAcessibilidade.pretoBranco;
  aplicarAcessibilidade();
});

formBuscaEl.addEventListener('submit', (evento) => {
  evento.preventDefault();
  buscarFilmesTmdb(campoBuscaEl.value);
});

botoesFiltro.forEach((btn) => {
  btn.addEventListener('click', async () => {
    botoesFiltro.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    filtroAtual = btn.dataset.filtro;
    await carregarIndicacoesPorCategoria(filtroAtual);
  });
});

listaFilmesEl.addEventListener('click', (evento) => {
  const botao = evento.target.closest('.btn-favoritar');
  if (!botao) return;
  alternarFavorito(botao.dataset.id);
});

listaHistoricoEl.addEventListener('click', (evento) => {
  const btnUsar = evento.target.closest('.btn-usar-historico');
  if (btnUsar) {
    campoBuscaEl.value = btnUsar.dataset.termo;
    buscarFilmesTmdb(btnUsar.dataset.termo);
    return;
  }

  const btnRemover = evento.target.closest('.btn-remover-historico');
  if (btnRemover) {
    historicoBuscas = historicoBuscas.filter((t) => t !== btnRemover.dataset.termo);
    salvarStorage(CHAVES_STORAGE.historico, historicoBuscas);
    renderizarHistorico();
  }
});

listaFavoritosEl.addEventListener('click', (evento) => {
  const btnRemover = evento.target.closest('.btn-remover-favorito');
  if (!btnRemover) return;
  alternarFavorito(btnRemover.dataset.id);
});

btnLimparListaEl.addEventListener('click', () => {
  favoritosIds = [];
  salvarStorage(CHAVES_STORAGE.favoritos, favoritosIds);
  renderizarFilmes(filmesEmExibicao);
  renderizarFavoritos();
});

const formAtualizacoesEl = document.getElementById('form-atualizacoes');
const statusCadastroEl = document.getElementById('status-cadastro');
const campoTelefoneEl = document.getElementById('cadastro-telefone');
const CHAVE_CADASTRO = 'telaviva_cadastro_v1';

function aplicarMascaraTelefone(valor) {
  const digitos = String(valor || '').replace(/\D/g, '').slice(0, 11);
  if (!digitos) return '';
  if (digitos.length <= 2) return `(${digitos}`;
  if (digitos.length <= 6) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  if (digitos.length <= 10) return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

if (campoTelefoneEl) {
  campoTelefoneEl.addEventListener('input', (evento) => {
    evento.target.value = aplicarMascaraTelefone(evento.target.value);
  });
}

function carregarCadastroSalvo() {
  const salvo = lerStorage(CHAVE_CADASTRO, null);
  if (!salvo) return;
  document.getElementById('cadastro-nome').value = salvo.nome || '';
  document.getElementById('cadastro-email').value = salvo.email || '';
  if (campoTelefoneEl) {
    campoTelefoneEl.value = aplicarMascaraTelefone(salvo.telefone || '');
  }
  const generosSalvos = Array.isArray(salvo.generos) ? salvo.generos : [];
  formAtualizacoesEl.querySelectorAll('input[name="generos"]').forEach((cb) => {
    cb.checked = generosSalvos.includes(cb.value);
  });
  if (salvo.nome && generosSalvos.length) {
    statusCadastroEl.textContent = `Cadastro ativo para ${salvo.nome} (${generosSalvos.join(', ')}).`;
  }
}

formAtualizacoesEl.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nome = document.getElementById('cadastro-nome').value.trim();
  const email = document.getElementById('cadastro-email').value.trim();
  const telefone = campoTelefoneEl ? campoTelefoneEl.value.trim() : '';
  const generosMarcados = Array.from(
    formAtualizacoesEl.querySelectorAll('input[name="generos"]:checked')
  ).map((cb) => cb.value);

  if (!nome) {
    statusCadastroEl.textContent = 'Por favor, informe seu nome completo.';
    document.getElementById('cadastro-nome').focus();
    return;
  }

  if (!email || !email.includes('@')) {
    statusCadastroEl.textContent = 'Por favor, informe um e-mail válido.';
    document.getElementById('cadastro-email').focus();
    return;
  }

  if (!generosMarcados.length) {
    statusCadastroEl.textContent = 'Marque pelo menos um gênero de interesse.';
    return;
  }

  salvarStorage(CHAVE_CADASTRO, { nome, email, telefone, generos: generosMarcados });
  statusCadastroEl.textContent = `Pronto, ${nome}! Você receberá novidades sobre: ${generosMarcados.join(', ')}.`;
});

document.getElementById('ano-atual').textContent = String(new Date().getFullYear());
carregarEstadoLocal();
aplicarAcessibilidade();
renderizarFilmes(filmesEmExibicao);
renderizarHistorico();
renderizarFavoritos();
carregarCadastroSalvo();