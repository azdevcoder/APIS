"use strict";

/* ============================================================
   Painel de APIs Abertas — dados verificados nas fontes oficiais
   auth: "none" (sem chave) | "key" (exige chave/token) | "contract"
   ============================================================ */
const CATEGORIAS = {
  "catalogos": "Catálogos & listas",
  "dados-br": "Dados BR · CNPJ/CEP",
  "logistica": "Frete & logística",
  "rastreio": "Rastreio"
};

const AUTH_LABEL = {
  "none": "Sem chave p/ começar",
  "key": "Exige chave / token",
  "contract": "Login / contrato"
};

const APIS = [
  {
    id: "public-apis",
    nome: "public-apis (GitHub)",
    categoria: "catalogos",
    descricao: "Lista coletiva e gratuita das principais APIs públicas da internet, organizada por categoria no README do repositório. É um catálogo para descobrir APIs — não um serviço único hospedado.",
    endpoint: "github.com/public-apis/public-apis · README.md",
    auth: "none",
    custo: "Grátis",
    url: "https://github.com/public-apis/public-apis",
    docsUrl: "https://github.com/public-apis/public-apis#readme",
    tags: ["lista", "github", "catálogo", "descoberta", "open source"],
    notas: [
      "Mantida pela comunidade: cada categoria aponta para a API oficial correspondente.",
      "Use como ponto de partida para achar API de clima, finanças, esportes, saúde etc.",
      "O consumo é o do serviço de destino, não do repositório."
    ],
    exemplo: "curl -sL https://raw.githubusercontent.com/public-apis/public-apis/master/README.md | head -n 60"
  },
  {
    id: "public-api-lists",
    nome: "Public API Lists",
    categoria: "catalogos",
    descricao: "Catálogo de mais de 837 APIs gratuitas em 48 categorias, com API JSON própria e gratuita para listar, filtrar por categoria, gerar item aleatório e ver estatísticas.",
    endpoint: "GET public-api-lists.github.io/public-api-lists/api/all.json",
    auth: "none",
    custo: "Grátis",
    url: "https://public-api-lists.github.io/public-api-lists/",
    docsUrl: "https://github.com/public-api-lists/public-api-lists",
    tags: ["json", "catálogo", "categorias", "aleatória", "stats"],
    notas: [
      "Endpoints JSON: /api/all.json (tudo), /api/categories.json, /api/{categoria}.json, /api/random.json e /api/stats.json.",
      "A raiz https://public-api-lists.github.io sozinha retorna 404 — o caminho completo é /public-api-lists/.",
      "No modal deste card dá para testar /api/random.json ao vivo, direto do navegador."
    ],
    exemplo: "curl -s https://public-api-lists.github.io/public-api-lists/api/all.json",
    testeAoVivo: {
      rotulo: "Testar /api/random.json agora",
      url: "https://public-api-lists.github.io/public-api-lists/api/random.json",
      aviso: "Chamada de leitura feita pelo navegador. Se o CORS bloquear, o erro aparece abaixo — o exemplo curl continua válido no terminal."
    }
  },
  {
    id: "brasilapi",
    nome: "BrasilAPI",
    categoria: "dados-br",
    descricao: "Projeto experimental que centraliza endpoints rápidos e modernos de dados brasileiros — CEP, CNPJ, DDD, bancos, feriados e mais — justamente porque serviços oficiais não oferecem CORS para uso no navegador.",
    endpoint: "GET /api/cep/v1/{cep} · /api/cnpj/v1/{cnpj} · /api/ddd/v1/{ddd}",
    auth: "none",
    custo: "Grátis (beta)",
    url: "https://brasilapi.com.br",
    docsUrl: "https://brasilapi.com.br/docs",
    tags: ["cep", "cnpj", "ddd", "bancos", "feriados", "cors"],
    notas: [
      "Sem chave e com CORS: dá para chamar direto do front-end — teste o CEP no card abaixo.",
      "A própria documentação pede para não varrer cadastros em loop nem fazer crawling completo.",
      "Por ser experimental/beta, tenha um plano B para sistemas críticos."
    ],
    exemplo: "curl -s https://brasilapi.com.br/api/cep/v1/01310100"
  },
  {
    id: "receitaws",
    nome: "ReceitaWS",
    categoria: "dados-br",
    descricao: "Consulta dados cadastrais de empresas por CNPJ a partir da base da Receita Federal: razão social, fantasia, situação, endereço, CNAEs, porte, capital social, sócios (QSA), Simples/Simei, telefone e e-mail.",
    endpoint: "GET /v1/cnpj/{cnpj}",
    auth: "none",
    custo: "Grátis c/ limite · plano pago",
    url: "https://receitaws.com.br",
    docsUrl: "https://receitaws.com.br",
    tags: ["cnpj", "receita federal", "empresa", "qsa", "simples"],
    notas: [
      "Plano público gratuito: sem chave, com cache e limite de 3 consultas/minuto (429 ao exceder).",
      "O plano pago remove o limite e libera campos em tempo real, como Simples e Inscrição Estadual.",
      "Sem CORS: o navegador bloqueia a chamada direta — procure pelo seu backend/proxy."
    ],
    exemplo: "curl -s https://www.receitaws.com.br/v1/cnpj/11222333000181\n# No navegador: faça esta chamada pelo seu backend (sem CORS).\n# Limite gratuito: 3 consultas/minuto."
  },
  {
    id: "cnpjapi",
    nome: "CNPJAPI",
    categoria: "dados-br",
    descricao: "API REST de consulta de CNPJ com dados cadastrais completos da base pública da Receita Federal em JSON: RazaoSocial, NomeFantasia, situação, CNAEs, endereço, sócios/QSA, porte, capital e opção pelo Simples.",
    endpoint: "GET api.cnpjapi.com.br/{cnpj} · Bearer",
    auth: "key",
    custo: "Plano gratuito · planos pagos",
    url: "https://cnpjapi.com.br",
    docsUrl: "https://cnpjapi.com.br",
    tags: ["cnpj", "receita federal", "empresa", "qsa", "api-key"],
    notas: [
      "Exige chave (Authorization: Bearer SUA_CHAVE). Nunca coloque a chave no front-end público.",
      "Compatível com a ReceitaWS: troque só o host para /v1/cnpj/{cnpj} ou use ?formato=receitaws.",
      "Consulta em lote (até 20 CNPJs), IE, sanções e dívida ativa são recursos de planos pagos."
    ],
    exemplo: "curl -s https://api.cnpjapi.com.br/11222333000181 \\\n  -H \"Authorization: Bearer SUA_CHAVE\""
  },
  {
    id: "melhor-envio",
    nome: "Melhor Envio",
    categoria: "logistica",
    descricao: "Plataforma gratuita de fretes para e-commerce: cotação no checkout, emissão de etiquetas em várias transportadoras numa única integração, rastreio (Melhor Rastreio) e logística reversa.",
    endpoint: "docs.menv.io — documentação da API/integrações",
    auth: "contract",
    custo: "Plataforma gratuita",
    url: "https://www.melhorenvio.com.br",
    docsUrl: "https://docs.menv.io/",
    tags: ["frete", "etiqueta", "cotação", "e-commerce", "transportadoras"],
    notas: [
      "O acesso de desenvolvedor fica no rodapé do site oficial e aponta para docs.menv.io.",
      "Endpoints de cotação/etiqueta/rastreio e credenciais seguem o contrato da conta integrada.",
      "Alternativa nacional consolidada para lojas que vendem por marketplaces e loja própria."
    ],
    exemplo: "# Endpoints (cotação, etiquetas, rastreio) e credenciais de integração:\n# https://docs.menv.io/\n# A autenticação segue a conta Melhor Envio cadastrada."
  },
  {
    id: "superfrete",
    nome: "SuperFrete",
    categoria: "logistica",
    descricao: "API REST gratuita, sem mensalidade, para cotar frete e gerar etiquetas dos Correios (PAC, SEDEX, Mini Envios), Jadlog, Loggi e J&T — com acompanhamento de pedidos e webhooks.",
    endpoint: "POST /api/v0/calculator · sandbox.superfrete.com",
    auth: "key",
    custo: "Grátis, sem mensalidade",
    url: "https://developers.superfrete.com",
    docsUrl: "https://developers.superfrete.com",
    tags: ["frete", "etiqueta", "correios", "jadlog", "loggi", "sandbox"],
    notas: [
      "Comece pelo sandbox (sandbox.superfrete.com/#/integrations) para gerar o token de teste; em produção trocam token e URL.",
      "Header User-Agent é obrigatório nas chamadas.",
      "A especificação OpenAPI completa está em developers.superfrete.com/openapi.yaml."
    ],
    exemplo: "curl -s -X POST https://sandbox.superfrete.com/api/v0/calculator \\\n  -H \"Authorization: Bearer $SUPERFRETE_TOKEN\" \\\n  -H \"User-Agent: SeuApp/1.0\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{ \"from\": {\"postal_code\": \"01310100\"}, \"to\": {\"postal_code\": \"20040002\"}, \"products\": [{ \"quantity\": 1 }] }'\n# Payload completo (dimensões/peso/serviços): OpenAPI em developers.superfrete.com/openapi.yaml"
  },
  {
    id: "correios-cws",
    nome: "Correios · Developers (CWS)",
    categoria: "logistica",
    descricao: "Portal oficial dos Correios Web Services: Preço, Prazo, Busca CEP, Pré-Postagem (PPN), Rastro, Coleta, Locker e Log+. É a fonte primária — públicas via Meu Correios, privadas via contrato.",
    endpoint: "cws.correios.com.br — APIs CWS oficiais",
    auth: "contract",
    custo: "Conforme contrato / Meu Correios",
    url: "https://www.correios.com.br/atendimento/developers",
    docsUrl: "https://cws.correios.com.br/",
    tags: ["correios", "cep", "preço", "prazo", "rastro", "oficial"],
    notas: [
      "APIs públicas exigem login no Meu Correios; APIs privadas exigem contrato/permissão dos Correios.",
      "Chaves CWS valem por até 180 dias e não devem ser compartilhadas.",
      "A API Rastro é restrita a objetos vinculados ao contrato do remetente (regra de segurança reforçada em 2025/2026)."
    ],
    exemplo: "# 1) Cadastre-se no Meu Correios e gere sua chave CWS (vale até 180 dias)\n# 2) Portal CWS: https://cws.correios.com.br/\n# 3) Visão geral: https://www.correios.com.br/atendimento/developers"
  },
  {
    id: "site-rastreio",
    nome: "Site Rastreio (Wonca)",
    categoria: "rastreio",
    descricao: "API única de rastreamento nos Correios e em dezenas de transportadoras (nacionais e internacionais, como USPS, FedEx, UPS e J&T) para lojas e ERPs, com webhooks, lote e monitoramento.",
    endpoint: "POST api.wonca.com.br/…LabsService/Track · Apikey",
    auth: "key",
    custo: "1.000 consultas grátis* · planos",
    url: "https://www.siterastreio.com.br/api",
    docsUrl: "https://www.siterastreio.com.br/api",
    tags: ["rastreio", "tracking", "correios", "transportadoras", "webhook"],
    notas: [
      "Chave só no servidor: Authorization: Apikey SUA_CHAVE. Sem carrier, o padrão é CORREIOS.",
      "Só o status TRACKING_STATUS_FOUND é cobrado; NOT_FOUND/UNAVAILABLE não consomem saldo.",
      "*Conforme a página oficial atual: 1.000 consultas grátis nas 48h após o cadastro; depois, planos por transportadora."
    ],
    exemplo: "curl -s -X POST https://api.wonca.com.br/wonca.labs.v1.LabsService/Track \\\n  -H \"Authorization: Apikey SUA_CHAVE\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"code\": \"AA123456789BR\", \"carrier\": \"CORREIOS\"}'"
  }
];

/* ---------------- estado ---------------- */
const LS_KEY = "painel-apis:favoritas:v1";
let favoritas = new Set();
try {
  const salvo = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  if (Array.isArray(salvo)) favoritas = new Set(salvo);
} catch (_) { /* localStorage indisponível: painel segue sem persistir */ }

let categoriaAtual = "todas";
let acessoAtual = null; // "sem-chave" | "favoritas" | null
let buscaAtual = "";
let ordemAtual = "ordem";

const $ = (s, el) => (el || document).querySelector(s);
const grade = $("#grade");
const vazio = $("#vazio");
const contador = $("#contador");
const dialogo = $("#detalhe");
const detalheConteudo = $("#detalhe-conteudo");
const toast = $("#toast");
let toastTimer = null;

function mostrarToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function escapar(html) {
  return String(html)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function normalizar(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function copiarTexto(texto, rotulo) {
  const feito = () => mostrarToast(rotulo || "Exemplo copiado.");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(texto).then(feito, () => copiarFallback(texto, feito));
  } else {
    copiarFallback(texto, feito);
  }
}
function copiarFallback(texto, feito) {
  const ta = document.createElement("textarea");
  ta.value = texto;
  ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); feito(); }
  catch (_) { mostrarToast("Não foi possível copiar — selecione o texto manualmente."); }
  ta.remove();
}

/* ---------------- render ---------------- */
const ICON_EXTERNO = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
const ICON_COPIAR = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
const ICON_ESTRELA = '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5z"/></svg>';

function cardHTML(api) {
  const fav = favoritas.has(api.id);
  const live = api.id === "brasilapi" ? `
      <div class="live-test">
        <h4>Testar ao vivo · CEP</h4>
        <p>Chamada real no navegador para a BrasilAPI (com CORS + sem chave).</p>
        <form class="live-row" data-form-cep>
          <label class="sr-only" for="cep-${api.id}">CEP para testar</label>
          <input id="cep-${api.id}" name="cep" inputmode="numeric" autocomplete="postal-code" maxlength="9" placeholder="01310-100">
          <button type="submit" class="btn btn-orange">Consultar CEP</button>
        </form>
        <p class="live-result" data-cep-result aria-live="polite"></p>
      </div>` : "";
  return `
  <article class="card" data-categoria="${api.categoria}" data-id="${api.id}">
    <div class="card-top">
      <span class="tag-cat">${escapar(CATEGORIAS[api.categoria])}</span>
      <button type="button" class="fav-btn" data-fav="${api.id}" aria-pressed="${fav}" aria-label="${fav ? "Remover" : "Favoritar"} ${escapar(api.nome)}" title="Favoritar">${ICON_ESTRELA}</button>
    </div>
    <h3>${escapar(api.nome)}</h3>
    <p class="desc">${escapar(api.descricao)}</p>
    <div class="endpoint">
      <code>${escapar(api.endpoint)}</code>
      <button type="button" class="copy-btn" data-copy="${api.id}" aria-label="Copiar exemplo de ${escapar(api.nome)}" title="Copiar exemplo">${ICON_COPIAR}</button>
    </div>
    <div class="badges">
      <span class="badge badge-auth-${api.auth}">${escapar(AUTH_LABEL[api.auth])}</span>
      <span class="badge badge-cost">${escapar(api.custo)}</span>
    </div>
    <ul class="tags">${api.tags.map(t => `<li>${escapar(t)}</li>`).join("")}</ul>
    <div class="card-actions">
      <button type="button" class="btn btn-dark" data-detalhes="${api.id}">Detalhes e exemplo</button>
      <a class="btn btn-ghost" href="${api.url}" target="_blank" rel="noopener">Site ${ICON_EXTERNO}</a>
      <a class="btn btn-ghost" href="${api.docsUrl}" target="_blank" rel="noopener">Documentação ${ICON_EXTERNO}</a>
    </div>
    ${live}
    <div class="barcode" aria-hidden="true"></div>
  </article>`;
}

function filtrar() {
  let lista = APIS.filter(api => {
    if (categoriaAtual !== "todas" && api.categoria !== categoriaAtual) {
      // Correios aparece também em "Rastreio" por causa da API Rastro
      const extra = api.id === "correios-cws" && categoriaAtual === "rastreio";
      if (!extra) return false;
    }
    if (acessoAtual === "sem-chave" && api.auth !== "none") return false;
    if (acessoAtual === "favoritas" && !favoritas.has(api.id)) return false;
    if (buscaAtual) {
      const alvo = normalizar([api.nome, api.descricao, api.endpoint, api.custo, AUTH_LABEL[api.auth], CATEGORIAS[api.categoria], ...api.tags].join(" "));
      if (!alvo.includes(buscaAtual)) return false;
    }
    return true;
  });
  if (ordemAtual === "az") lista = [...lista].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  if (ordemAtual === "za") lista = [...lista].sort((a, b) => b.nome.localeCompare(a.nome, "pt-BR"));
  return lista;
}

function renderizar() {
  const lista = filtrar();
  grade.innerHTML = lista.map(cardHTML).join("");
  vazio.hidden = lista.length !== 0;
  grade.hidden = lista.length === 0;
  contador.textContent = lista.length === 1
    ? "1 API encontrada"
    : `${lista.length} APIs encontradas`;
}

/* ---------------- modal ---------------- */
function abrirDetalhes(api) {
  const fav = favoritas.has(api.id);
  detalheConteudo.innerHTML = `
    <p class="tag-cat">${escapar(CATEGORIAS[api.categoria])}</p>
    <h2 id="detalhe-titulo">${escapar(api.nome)}</h2>
    <p class="d-desc">${escapar(api.descricao)}</p>
    <div class="badges">
      <span class="badge badge-auth-${api.auth}">${escapar(AUTH_LABEL[api.auth])}</span>
      <span class="badge badge-cost">${escapar(api.custo)}</span>
    </div>
    <h3>Endpoint principal</h3>
    <pre><code>${escapar(api.endpoint)}</code></pre>
    <h3>Exemplo para copiar</h3>
    <pre><code>${escapar(api.exemplo)}</code></pre>
    <h3>O que observar</h3>
    <ul>${api.notas.map(n => `<li>${escapar(n)}</li>`).join("")}</ul>
    ${api.testeAoVivo ? `
    <div class="d-live">
      <p><strong>${escapar(api.testeAoVivo.rotulo)}.</strong> ${escapar(api.testeAoVivo.aviso)}</p>
      <button type="button" class="btn btn-orange" id="detalhe-testar">Fazer a chamada agora</button>
      <pre id="detalhe-teste-resultado" hidden style="margin-top:12px"></pre>
    </div>` : ""}
    <div class="d-links">
      <button type="button" class="btn btn-dark" data-copy="${api.id}">Copiar exemplo</button>
      <button type="button" class="btn btn-ghost" data-fav="${api.id}" aria-pressed="${fav}">${fav ? "Favorita ★" : "Favoritar"}</button>
      <a class="btn btn-ghost" href="${api.url}" target="_blank" rel="noopener">Site oficial ${ICON_EXTERNO}</a>
      <a class="btn btn-ghost" href="${api.docsUrl}" target="_blank" rel="noopener">Documentação ${ICON_EXTERNO}</a>
    </div>`;
  const btnTestar = $("#detalhe-testar", detalheConteudo);
  if (btnTestar && api.testeAoVivo) {
    btnTestar.addEventListener("click", async () => {
      const saida = $("#detalhe-teste-resultado", detalheConteudo);
      saida.hidden = false;
      saida.textContent = "Consultando…";
      btnTestar.disabled = true;
      try {
        const resp = await fetch(api.testeAoVivo.url, { headers: { "Accept": "application/json" } });
        const texto = await resp.text();
        saida.textContent = `HTTP ${resp.status}\n${texto.slice(0, 1600)}`;
      } catch (erro) {
        saida.textContent = "Falha na chamada do navegador (CORS/rede). Use o exemplo curl no terminal:\n" + api.exemplo;
      } finally {
        btnTestar.disabled = false;
      }
    });
  }
  if (typeof dialogo.showModal === "function") dialogo.showModal();
  else dialogo.setAttribute("open", "");
}

/* ---------------- eventos ---------------- */
function alternarFavorita(id) {
  if (favoritas.has(id)) favoritas.delete(id);
  else favoritas.add(id);
  try { localStorage.setItem(LS_KEY, JSON.stringify([...favoritas])); } catch (_) {}
  const api = APIS.find(a => a.id === id);
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(btn => {
    const ativo = favoritas.has(id);
    if (btn.classList.contains("fav-btn")) {
      btn.setAttribute("aria-pressed", String(ativo));
      btn.setAttribute("aria-label", `${ativo ? "Remover" : "Favoritar"} ${api.nome}`);
    } else {
      btn.setAttribute("aria-pressed", String(ativo));
      btn.textContent = ativo ? "Favorita ★" : "Favoritar";
    }
  });
  mostrarToast(favoritas.has(id) ? `${api.nome} favoritada.` : `${api.nome} removida das favoritas.`);
  if (acessoAtual === "favoritas") renderizar();
}

grade.addEventListener("click", (ev) => {
  const btnFav = ev.target.closest("[data-fav]");
  if (btnFav) { alternarFavorita(btnFav.dataset.fav); return; }
  const btnCopy = ev.target.closest("[data-copy]");
  if (btnCopy) {
    const api = APIS.find(a => a.id === btnCopy.dataset.copy);
    if (api) copiarTexto(api.exemplo, `Exemplo de ${api.nome} copiado.`);
    return;
  }
  const btnDet = ev.target.closest("[data-detalhes]");
  if (btnDet) {
    const api = APIS.find(a => a.id === btnDet.dataset.detalhes);
    if (api) abrirDetalhes(api);
  }
});

detalheConteudo.addEventListener("click", (ev) => {
  const btnFav = ev.target.closest("[data-fav]");
  if (btnFav) { alternarFavorita(btnFav.dataset.fav); return; }
  const btnCopy = ev.target.closest("[data-copy]");
  if (btnCopy) {
    const api = APIS.find(a => a.id === btnCopy.dataset.copy);
    if (api) copiarTexto(api.exemplo, `Exemplo de ${api.nome} copiado.`);
  }
});

/* Teste ao vivo: CEP pela BrasilAPI */
grade.addEventListener("submit", async (ev) => {
  const form = ev.target.closest("[data-form-cep]");
  if (!form) return;
  ev.preventDefault();
  const entrada = $("input[name=cep]", form);
  const saida = $("[data-cep-result]", form.closest(".card"));
  const cepLimpo = (entrada.value || "").replace(/\D/g, "");
  saida.classList.remove("is-error", "is-ok");
  if (cepLimpo.length !== 8) {
    saida.textContent = "Digite um CEP com 8 dígitos (ex.: 01310-100).";
    saida.classList.add("is-error");
    entrada.focus();
    return;
  }
  saida.textContent = "Consultando a BrasilAPI…";
  try {
    const resp = await fetch(`https://brasilapi.com.br/api/cep/v1/${cepLimpo}`, { headers: { "Accept": "application/json" } });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const d = await resp.json();
    const rua = d.street || d.logradouro || "(sem logradouro retornado)";
    saida.textContent = `${rua} — ${d.neighborhood || d.bairro || ""} · ${d.city || d.localidade || ""}/${d.state || d.uf || ""}`;
    saida.classList.add("is-ok");
  } catch (_) {
    saida.textContent = "Não consegui consultar agora (rede, CORS ou CEP inválido). Tente de novo em instantes.";
    saida.classList.add("is-error");
  }
});

/* busca, filtros, ordem */
const inputBusca = $("#busca");
inputBusca.addEventListener("input", () => {
  buscaAtual = normalizar(inputBusca.value.trim());
  renderizar();
});
document.addEventListener("keydown", (ev) => {
  const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");
  if (ev.key === "/" && !digitando) {
    ev.preventDefault();
    inputBusca.focus();
    document.querySelector(".controls").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

document.querySelectorAll("[data-categoria]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-categoria]").forEach(b => {
      const ativo = b === btn;
      b.classList.toggle("is-active", ativo);
      b.setAttribute("aria-pressed", String(ativo));
    });
    categoriaAtual = btn.dataset.categoria;
    renderizar();
  });
});
document.querySelectorAll("[data-acesso]").forEach(btn => {
  btn.addEventListener("click", () => {
    const valor = btn.dataset.acesso;
    acessoAtual = acessoAtual === valor ? null : valor;
    document.querySelectorAll("[data-acesso]").forEach(b => {
      const ativo = b.dataset.acesso === acessoAtual;
      b.classList.toggle("is-active", ativo);
      b.setAttribute("aria-pressed", String(ativo));
    });
    renderizar();
  });
});
$("#ordem").addEventListener("change", (ev) => {
  ordemAtual = ev.target.value;
  renderizar();
});
$("#limpar").addEventListener("click", () => {
  inputBusca.value = "";
  buscaAtual = "";
  categoriaAtual = "todas";
  acessoAtual = null;
  ordemAtual = "ordem";
  $("#ordem").value = "ordem";
  document.querySelectorAll("[data-categoria]").forEach(b => {
    const ativo = b.dataset.categoria === "todas";
    b.classList.toggle("is-active", ativo);
    b.setAttribute("aria-pressed", String(ativo));
  });
  document.querySelectorAll("[data-acesso]").forEach(b => {
    b.classList.remove("is-active");
    b.setAttribute("aria-pressed", "false");
  });
  renderizar();
  inputBusca.focus();
});

/* fechar modal clicando fora */
dialogo.addEventListener("click", (ev) => {
  const r = dialogo.getBoundingClientRect();
  const fora = ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
  if (fora) dialogo.close();
});

/* estatísticas + ano */
$("#stat-total").textContent = String(APIS.length);
$("#stat-sem-chave").textContent = String(APIS.filter(a => a.auth === "none").length);
$("#ano").textContent = `· ${new Date().getFullYear()}`;

renderizar();
