(function () {
  "use strict";

  const VERSAO_APP = "1.0.0";
  const UI = {
    pt: {
      nome: "Osteopatia Pediátrica João Martins",
      titulo: "Guia de saúde do bebé e da criança",
      intro: "Saiba o que é normal, o que pode fazer em casa e quando deve procurar um médico, a urgência ou o 112. Com base em normas clínicas internacionais e na evidência científica.",
      emergencia: "Emergência", ligar112: "Ligar 112", sns: "SNS 24", numSns: "808 24 24 24", antivenenos: "Antivenenos 800 250 250",
      pesquisa: "Pesquisar", placeholder: "Escreva o sintoma, por exemplo: febre, vómitos, cabeça achatada…",
      idade: "Idade", todasIdades: "Todas as idades", temas: "Temas", todos: "Todos",
      semResultados: "Não encontrámos respostas para esta pesquisa. Experimente outras palavras ou veja os temas. Em caso de dúvida, ligue para o SNS 24 (808 24 24 24) ou fale com o pediatra.",
      fontes: "Fontes",
      n112: "Ligar 112", nUrg: "Urgência pediátrica já", nMed: "Médico em 24–48 h",
      aviso: "Informação geral, baseada em normas clínicas e evidência científica. Não faz diagnósticos e não substitui o pediatra, o médico de família ou uma consulta.",
      sobre: "Criado por João Martins, osteopata. Conteúdo baseado em normas internacionais (NICE, AAP, Roma IV) e revisões sistemáticas.",
      privacidade: "Política de privacidade", resultados: (n) => n === 1 ? "1 resposta" : n + " respostas",
      instTitulo: "Instale a app no telemóvel", instBotao: "Instalar app", instFechar: "Agora não",
      instAndroid: "Toque em “Instalar app”. A app fica no ecrã principal e funciona sem internet.",
      instAndroidManual: "No Chrome, toque no menu ⋮ (canto superior direito) e escolha “Instalar app” ou “Adicionar ao ecrã principal”.",
      instIos: "No Safari, toque no botão Partilhar (o quadrado com a seta para cima) e escolha “Adicionar ao ecrã principal”.",
      instIosOutro: "No iPhone, a instalação só funciona no Safari. Copie o endereço e abra-o no Safari.",
      instEmbutido: "Abriu esta página dentro de outra app (por exemplo o WhatsApp), que não permite instalar. Toque no menu ⋮ ou … e escolha “Abrir no Chrome” ou “Abrir no Safari”.",
      copiar: "Copiar endereço", copiado: "Endereço copiado"
    },
    en: {
      nome: "João Martins Paediatric Osteopathy",
      titulo: "Baby and child health guide",
      intro: "Learn what is normal, what you can do at home and when to see a doctor, go to the emergency department or call emergency services. Based on international clinical guidelines and scientific evidence.",
      emergencia: "Emergency", ligar112: "Call 112", sns: "Health advice", numSns: "SNS 24 (Portugal) 808 24 24 24", antivenenos: "",
      pesquisa: "Search", placeholder: "Type a symptom, e.g. fever, vomiting, flat head…",
      idade: "Age", todasIdades: "All ages", temas: "Topics", todos: "All",
      semResultados: "We could not find answers for this search. Try other words or browse the topics. If in doubt, call your local health advice line or talk to the paediatrician.",
      fontes: "Sources",
      n112: "Call emergency services", nUrg: "Emergency department now", nMed: "Doctor within 24–48 h",
      aviso: "General information based on clinical guidelines and scientific evidence. It does not diagnose and does not replace the paediatrician, family doctor or a consultation.",
      sobre: "Created by João Martins, osteopath. Content based on international guidelines (NICE, AAP, Rome IV) and systematic reviews.",
      privacidade: "Privacy policy", resultados: (n) => n === 1 ? "1 answer" : n + " answers",
      instTitulo: "Install the app on your phone", instBotao: "Install app", instFechar: "Not now",
      instAndroid: "Tap “Install app”. The app goes on your home screen and works offline.",
      instAndroidManual: "In Chrome, tap the ⋮ menu (top right) and choose “Install app” or “Add to Home screen”.",
      instIos: "In Safari, tap the Share button (the square with an arrow pointing up) and choose “Add to Home Screen”.",
      instIosOutro: "On iPhone, installing only works in Safari. Copy the address and open it in Safari.",
      instEmbutido: "You opened this page inside another app (for example WhatsApp), which cannot install apps. Tap the ⋮ or … menu and choose “Open in Chrome” or “Open in Safari”.",
      copiar: "Copy address", copiado: "Address copied"
    }
  };

  // ---------- Estado ----------
  const guardar = (k, v) => { try { localStorage.setItem("jmp-" + k, v); } catch (e) { } };
  const ler = (k) => { try { return localStorage.getItem("jmp-" + k); } catch (e) { return null; } };
  let idioma = (() => { const g = ler("idioma"); if (g === "pt" || g === "en") return g; return /^pt/i.test(navigator.language || "") ? "pt" : "en"; })();
  let categoria = "todos";
  let idade = ler("idade") || "todas";
  let pesquisa = "";
  const abertos = new Set(location.hash ? [location.hash.slice(1)] : []);

  const vista = document.getElementById("vista");
  const u = () => UI[idioma];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normalizar = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const INDICE = Object.fromEntries(ARTIGOS.map((a) => [a.id, normalizar([a.pt.p, ...a.pt.r, ...a.pt.l, a.en.p, ...a.en.r, ...a.en.l].join(" "))]));

  function filtrados() {
    const termos = normalizar(pesquisa).split(/\s+/).filter((t) => t.length > 1);
    return ARTIGOS.filter((a) =>
      (categoria === "todos" || a.cat === categoria) &&
      (idade === "todas" || a.idades.includes(idade)) &&
      termos.every((t) => INDICE[a.id].includes(t)));
  }

  // ---------- Instalação ----------
  let pedidoInstalar = null;
  let instFechado = ler("inst-fechado") === "1";
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); pedidoInstalar = e; desenhar(); });
  window.addEventListener("appinstalled", () => { pedidoInstalar = null; instFechado = true; desenhar(); });
  const ua = navigator.userAgent || "";
  const instalada = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const ehIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const ehAndroid = /Android/i.test(ua);
  const embutido = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|Messenger|Snapchat|TikTok|LinkedInApp|\bwv\b/i.test(ua);
  const ehSafariIos = ehIos && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua) && !embutido;

  function cartaoInstalar() {
    const x = u();
    if (instalada() || instFechado || (!ehIos && !ehAndroid && !pedidoInstalar)) return "";
    let texto, botao = "", copiar = false;
    if (embutido) { texto = x.instEmbutido; copiar = true; }
    else if (pedidoInstalar) { texto = x.instAndroid; botao = `<button class="btn" id="inst-sim" type="button">${x.instBotao}</button>`; }
    else if (ehIos) { texto = ehSafariIos ? x.instIos : x.instIosOutro; copiar = !ehSafariIos; }
    else texto = x.instAndroidManual;
    return `<section class="cartao instalar"><p class="rotulo">${x.instTitulo}</p><p>${texto}</p>
      <div class="inst-botoes">${botao}${copiar ? `<button class="btn sec" id="inst-copiar" type="button">${x.copiar}</button>` : ""}<button class="btn texto" id="inst-nao" type="button">${x.instFechar}</button></div></section>`;
  }
  function ligarInstalar() {
    const sim = document.getElementById("inst-sim");
    if (sim) sim.onclick = async () => { pedidoInstalar.prompt(); try { await pedidoInstalar.userChoice; } catch (e) { } pedidoInstalar = null; desenhar(); };
    const nao = document.getElementById("inst-nao");
    if (nao) nao.onclick = () => { instFechado = true; guardar("inst-fechado", "1"); desenhar(); };
    const cp = document.getElementById("inst-copiar");
    if (cp) cp.onclick = async () => { const url = location.href.split("#")[0]; try { await navigator.clipboard.writeText(url); cp.textContent = u().copiado; } catch (e) { prompt(u().copiar, url); } };
  }

  // ---------- Desenho ----------
  function selo(nivel) {
    const x = u();
    if (nivel === "112") return `<span class="selo s112">${x.n112}</span>`;
    if (nivel === "urgencia") return `<span class="selo surg">${x.nUrg}</span>`;
    if (nivel === "medico") return `<span class="selo smed">${x.nMed}</span>`;
    return "";
  }

  function cartao(a, poucos) {
    const x = a[idioma];
    const aberto = abertos.has(a.id) || poucos;
    const idadesTxt = a.idades.length === 4 ? "" : `<span class="idades">${a.idades.map((i) => esc(IDADES.find((d) => d.id === i)[idioma].split(" (")[0])).join(" · ")}</span>`;
    return `
      <details class="artigo${a.nivel ? " nivel-" + a.nivel : ""}" id="${a.id}" ${aberto ? "open" : ""}>
        <summary><span class="q">${esc(x.p)}</span><span class="meta">${selo(a.nivel)}${idadesTxt}</span></summary>
        <div class="corpo">
          ${x.r.map((p) => `<p>${esc(p)}</p>`).join("")}
          ${x.l.length ? `<ul>${x.l.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${a.nivel === "112" ? `<a class="btn b112" href="tel:112">${u().ligar112}</a>` : ""}
          <div class="fontes"><strong>${u().fontes}</strong><ol>${a.refs.map((r) => `<li><a href="${esc(REFS[r].url)}" target="_blank" rel="noopener">${esc(REFS[r].txt)}</a></li>`).join("")}</ol></div>
        </div>
      </details>`;
  }

  function desenhar(manterFoco) {
    const x = u();
    document.documentElement.lang = idioma === "pt" ? "pt-PT" : "en";
    document.title = x.nome;
    document.getElementById("nome-app").textContent = x.nome;
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === idioma)));

    const lista = filtrados();
    const poucos = !!pesquisa && lista.length <= 3;
    vista.innerHTML = `
      ${cartaoInstalar()}
      <section class="abertura"><h1>${x.titulo}</h1><p>${x.intro}</p></section>

      <section class="faixa-urgencia" aria-label="${x.emergencia}">
        <a class="btn b112" href="tel:112">${x.ligar112}</a>
        <a class="btn bsns" href="tel:808242424">${x.sns} · ${x.numSns}</a>
        ${x.antivenenos ? `<a class="btn bsns" href="tel:800250250">${x.antivenenos}</a>` : ""}
      </section>

      <section class="pesquisa">
        <label class="rotulo" for="campo-pesquisa">${x.pesquisa}</label>
        <input id="campo-pesquisa" type="search" autocomplete="off" placeholder="${x.placeholder}" value="${esc(pesquisa)}">
        <p class="rotulo">${x.idade}</p>
        <div class="temas" role="group" aria-label="${x.idade}">
          <button type="button" data-idade="todas" aria-pressed="${idade === "todas"}">${x.todasIdades}</button>
          ${IDADES.map((i) => `<button type="button" data-idade="${i.id}" aria-pressed="${idade === i.id}">${esc(i[idioma])}</button>`).join("")}
        </div>
        <p class="rotulo">${x.temas}</p>
        <div class="temas" role="group" aria-label="${x.temas}">
          <button type="button" data-cat="todos" aria-pressed="${categoria === "todos"}">${x.todos}</button>
          ${CATEGORIAS.map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${categoria === c.id}" class="${c.id === "urgencia" ? "tema-urg" : ""}">${esc(c[idioma])}</button>`).join("")}
        </div>
      </section>

      <p class="contagem" aria-live="polite">${x.resultados(lista.length)}</p>
      <section class="lista">
        ${lista.length ? CATEGORIAS.filter((c) => lista.some((a) => a.cat === c.id)).map((c) => `
          <h2 class="tit-cat">${esc(c[idioma])}</h2>
          ${lista.filter((a) => a.cat === c.id).map((a) => cartao(a, poucos)).join("")}`).join("")
        : `<div class="vazio"><p>${x.semResultados}</p></div>`}
      </section>

      <p class="aviso-final">${x.aviso}</p>`;

    document.getElementById("rodape").innerHTML = `
      <img src="icons/logo-completo.png" alt="${esc(x.nome)}" width="140" height="136" class="logo-rodape">
      <p>${x.sobre}</p>
      <p><a href="privacidade.html#${idioma}">${x.privacidade}</a> · v${VERSAO_APP}</p>`;

    ligar();
    ligarInstalar();
    if (manterFoco) { const c = document.getElementById("campo-pesquisa"); c.focus(); c.setSelectionRange(c.value.length, c.value.length); }
  }

  function ligar() {
    const campo = document.getElementById("campo-pesquisa");
    let t;
    campo.oninput = (e) => { clearTimeout(t); t = setTimeout(() => { pesquisa = e.target.value; desenhar(true); }, 200); };
    vista.querySelectorAll("[data-cat]").forEach((b) => (b.onclick = () => { categoria = b.dataset.cat; desenhar(); }));
    vista.querySelectorAll("[data-idade]").forEach((b) => (b.onclick = () => { idade = b.dataset.idade; guardar("idade", idade); desenhar(); }));
    vista.querySelectorAll("details.artigo").forEach((d) => d.addEventListener("toggle", () => { if (d.open) abertos.add(d.id); else abertos.delete(d.id); }));
  }

  document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => { idioma = b.dataset.lang; guardar("idioma", idioma); desenhar(); }));
  desenhar();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
})();
