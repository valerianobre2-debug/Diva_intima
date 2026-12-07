/* =========================================================
   CONFIGURAÇÃO DA LOJA — edite só esta parte
   whatsapp: só números, com 55 + DDD. Ex.: "5571988887777"
   instagram: o @ sem o arroba. Ex.: "divaintima.ssa"
   ========================================================= */
const LOJA = {
  whatsapp: "",
  instagram: ""
};

/* Produtos. Para usar foto real: coloque o arquivo na pasta "fotos"
   e preencha foto: "fotos/nome-do-arquivo.jpg". Sem foto, aparece o desenho. */
const PRODUTOS = [
  {id:1,  nome:"Sutiã Rosa Renda",          cat:"sutia",    arte:"sutia",    preco:69.9,  tam:["40","42","44","46","48"], cores:["Rosé","Preto"], tag:"Novo",
   desc:"Sutiã com bojo leve e renda nas laterais. Alças reguláveis e fecho com 3 ajustes."},
  {id:2,  nome:"Sutiã Nadador Conforto",    cat:"sutia",    arte:"sutia",    preco:54.9,  tam:["40","42","44","46"], cores:["Nude","Preto"],
   desc:"Costas nadador e tecido macio, sem aro. Ideal para o dia inteiro."},
  {id:3,  nome:"Calcinha Fio Duplo",        cat:"calcinha", arte:"calcinha", preco:24.9,  tam:["P","M","G","GG"], cores:["Rosé","Vinho","Preto"],
   desc:"Microfibra com elástico embutido, não marca na roupa."},
  {id:4,  nome:"Kit 3 Calcinhas Algodão",   cat:"calcinha", arte:"calcinha", preco:49.9,  de:59.9, tam:["P","M","G","GG"], tag:"Kit",
   desc:"Três calcinhas de algodão com forro, cores sortidas."},
  {id:5,  nome:"Conjunto Coroa",            cat:"conjunto", arte:"conjunto", preco:119.9, tam:["P","M","G","GG"], cores:["Rosé","Vermelho"], tag:"Mais vendido",
   desc:"Sutiã com bojo e calcinha em renda com detalhe de cetim."},
  {id:6,  nome:"Conjunto Tule Nude",        cat:"conjunto", arte:"conjunto", preco:99.9,  tam:["P","M","G"],
   desc:"Tule transparente com bordado delicado. Sutiã sem bojo."},
  {id:7,  nome:"Camisola Cetim Rosé",       cat:"noite",    arte:"camisola", preco:89.9,  tam:["P","M","G","GG"], cores:["Rosé","Champagne"],
   desc:"Cetim com alças finas e barra rendada. Comprimento acima do joelho."},
  {id:8,  nome:"Pijama Short Doll",         cat:"noite",    arte:"pijama",   preco:79.9,  de:94.9, tam:["P","M","G","GG"], tag:"Promo",
   desc:"Blusa de botão e short em viscolycra fresquinha."},
  {id:9,  nome:"Robe Rendado",              cat:"noite",    arte:"camisola", preco:109.9, tam:["P/M","G/GG"],
   desc:"Robe de cetim com punhos de renda e faixa na cintura."},
  {id:10, nome:"Conjunto Diva Plus",        cat:"plus",     arte:"conjunto", preco:129.9, tam:["G1","G2","G3"], cores:["Preto","Vinho"],
   desc:"Sutiã de sustentação com alças largas e calcinha cintura alta em renda."},
  {id:11, nome:"Sutiã Sustentação Plus",    cat:"plus",     arte:"sutia",    preco:79.9,  tam:["50","52","54"],
   desc:"Aro reforçado, laterais altas e fecho com 4 ajustes."},
  {id:12, nome:"Calcinha Cintura Alta Plus",cat:"plus",     arte:"calcinha", preco:32.9,  tam:["G1","G2","G3"],
   desc:"Cintura alta que segura sem apertar. Algodão com elastano."}
];

const CATEGORIAS = [["todos","Todos"],["sutia","Sutiãs"],["calcinha","Calcinhas"],["conjunto","Conjuntos"],["noite","Noite"],["plus","Plus size"]];
const NOME_CAT = Object.fromEntries(CATEGORIAS);

/* ===================== daqui pra baixo é o funcionamento ===================== */
const ARTE = {
  sutia:'<svg viewBox="0 0 120 90"><path d="M10 30 Q30 10 58 46"/><path d="M110 30 Q90 10 62 46"/><path d="M14 30 Q18 66 58 58 L62 58 Q102 66 106 30"/><path d="M58 46 L60 58 L62 46"/><path d="M14 30 L22 6 M106 30 L98 6"/><path d="M8 62 L112 62"/></svg>',
  calcinha:'<svg viewBox="0 0 120 90"><path d="M8 18 L112 18"/><path d="M8 18 Q14 40 46 62 L52 80 L68 80 L74 62 Q106 40 112 18"/><path d="M46 62 Q60 66 74 62"/><path d="M52 18 Q60 26 68 18"/></svg>',
  conjunto:'<svg viewBox="0 0 120 120"><path d="M14 22 Q32 6 58 36"/><path d="M106 22 Q88 6 62 36"/><path d="M18 22 Q22 48 58 44 L62 44 Q98 48 102 22"/><path d="M12 48 L108 48"/><path d="M22 68 L98 68"/><path d="M22 68 Q28 86 50 98 L54 110 L66 110 L70 98 Q92 86 98 68"/></svg>',
  pijama:'<svg viewBox="0 0 120 110"><path d="M40 8 L60 22 L80 8 L108 22 L98 44 L88 38 L88 100 L32 100 L32 38 L22 44 L12 22 Z"/><path d="M60 22 L60 100"/><circle cx="66" cy="40" r="1.5"/><circle cx="66" cy="58" r="1.5"/><circle cx="66" cy="76" r="1.5"/></svg>',
  camisola:'<svg viewBox="0 0 120 120"><path d="M44 6 L44 30 M76 6 L76 30"/><path d="M44 30 Q60 42 76 30"/><path d="M44 30 Q36 48 40 58 L20 112 L100 112 L80 58 Q84 48 76 30"/><path d="M40 58 Q60 64 80 58"/><path d="M30 100 Q60 108 90 100"/></svg>'
};

const $ = id => document.getElementById(id);
const brl = v => v.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const acha = id => PRODUTOS.find(p => p.id === id);
const semAcento = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

let filtro = "todos", busca = "", sacola = [], aberto = null, escolha = {};
try { sacola = JSON.parse(localStorage.getItem("diva-sacola") || "[]").filter(i => acha(i.id)); } catch (e) { sacola = []; }
const salvar = () => { try { localStorage.setItem("diva-sacola", JSON.stringify(sacola)); } catch (e) {} };

function linkWhats(texto) {
  const t = encodeURIComponent(texto);
  return LOJA.whatsapp ? `https://wa.me/${LOJA.whatsapp}?text=${t}` : `https://wa.me/?text=${t}`;
}
function arte(p, alt) {
  const tag = p.tag ? `<span class="tag">${p.tag}</span>` : "";
  const miolo = p.foto ? `<img src="${p.foto}" alt="${p.nome}" loading="lazy">` : ARTE[p.arte];
  return `<div class="art${alt ? " alt" : ""}">${tag}${miolo}</div>`;
}
function precoHTML(p) {
  return `${p.de ? `<s>${brl(p.de)}</s>` : ""}${brl(p.preco)}`;
}

/* contatos */
function contatos() {
  const oi = "Olá, Diva Íntima! Vim pelo site e queria tirar uma dúvida.";
  document.querySelectorAll(".js-wa").forEach(a => a.href = linkWhats(oi));
  document.querySelectorAll(".js-wa-num").forEach(s => {
    const n = LOJA.whatsapp.replace(/^55/, "");
    s.textContent = n.length >= 10 ? `(${n.slice(0,2)}) ${n.slice(2, n.length-4)}-${n.slice(-4)}` : "";
  });
  document.querySelectorAll(".js-ig").forEach(a => {
    if (LOJA.instagram) a.href = `https://instagram.com/${LOJA.instagram}`; else a.hidden = true;
  });
  document.querySelectorAll(".js-ig-user").forEach(s => s.textContent = LOJA.instagram ? "@" + LOJA.instagram : "");
  $("year").textContent = new Date().getFullYear();
}

/* vitrine */
function desenhaFiltros() {
  $("chips").innerHTML = CATEGORIAS.map(([k, l]) =>
    `<button type="button" class="chip" data-cat="${k}" aria-pressed="${k === filtro}">${l}</button>`).join("");
}
function desenhaGrade() {
  const q = semAcento(busca.trim());
  const lista = PRODUTOS.filter(p =>
    (filtro === "todos" || p.cat === filtro) &&
    (!q || semAcento(p.nome + " " + NOME_CAT[p.cat] + " " + (p.desc || "")).includes(q)));
  $("noResults").hidden = lista.length > 0;
  $("grid").innerHTML = lista.map((p, i) => `
    <article class="card">
      <button type="button" class="card-open" data-abrir="${p.id}" aria-label="Ver ${p.nome}">${arte(p, i % 2)}</button>
      <h3>${p.nome}</h3>
      <div class="meta"><span class="price">${precoHTML(p)}</span><span class="inst">ou 3x ${brl(p.preco / 3)}</span></div>
      <button type="button" class="quick" data-abrir="${p.id}">Escolher tamanho</button>
    </article>`).join("");
}

/* detalhe da peça */
function abrePeca(id) {
  const p = acha(id); aberto = p;
  escolha = { tam: p.tam.length === 1 ? p.tam[0] : null, cor: p.cores && p.cores.length === 1 ? p.cores[0] : null };
  $("mArt").innerHTML = arte(p);
  $("mCat").textContent = NOME_CAT[p.cat];
  $("mTitle").textContent = p.nome;
  $("mPrice").innerHTML = `${precoHTML(p)}<small>ou 3x de ${brl(p.preco / 3)}</small>`;
  $("mDesc").textContent = p.desc || "";
  $("mSizes").innerHTML = p.tam.map(t => `<button type="button" class="size" data-tam="${t}" aria-pressed="${escolha.tam === t}">${t}</button>`).join("");
  $("mColorsWrap").hidden = !p.cores;
  $("mColors").innerHTML = (p.cores || []).map(c => `<button type="button" class="size" data-cor="${c}" aria-pressed="${escolha.cor === c}">${c}</button>`).join("");
  $("mHint").textContent = "";
  mostra("modal", true);
}
function adicionar() {
  const p = aberto;
  if (!escolha.tam) { $("mHint").textContent = "Escolha um tamanho."; return; }
  if (p.cores && !escolha.cor) { $("mHint").textContent = "Escolha uma cor."; return; }
  const cor = escolha.cor || "";
  const item = sacola.find(i => i.id === p.id && i.tam === escolha.tam && i.cor === cor);
  item ? item.qtd++ : sacola.push({ id: p.id, tam: escolha.tam, cor, qtd: 1 });
  desenhaSacola();
  mostra("modal", false);
  aviso(`${p.nome} na sacola`);
  const b = $("openBag"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
}

/* sacola */
function textoPedido() {
  const total = sacola.reduce((s, i) => s + i.qtd * acha(i.id).preco, 0);
  const nome = $("cName").value.trim();
  return "Olá, Diva Íntima! Quero fazer este pedido:\n\n" +
    sacola.map(i => { const p = acha(i.id); return `• ${i.qtd}x ${p.nome} (tam. ${i.tam}${i.cor ? ", " + i.cor : ""}) — ${brl(p.preco * i.qtd)}`; }).join("\n") +
    `\n\nTotal: ${brl(total)}\nRecebimento: ${$("cShip").value}` + (nome ? `\nNome: ${nome}` : "");
}
function desenhaSacola() {
  $("bagCount").textContent = sacola.reduce((s, i) => s + i.qtd, 0);
  const total = sacola.reduce((s, i) => s + i.qtd * acha(i.id).preco, 0);
  $("bagBody").innerHTML = sacola.length ? sacola.map((i, k) => { const p = acha(i.id); return `
    <div class="line"><span class="n">${p.nome}</span><span class="price">${brl(p.preco * i.qtd)}</span>
      <span class="s">Tam. ${i.tam}${i.cor ? " · " + i.cor : ""}</span>
      <span class="qty"><button type="button" data-item="${k}" data-d="-1" aria-label="Diminuir">−</button>${i.qtd}<button type="button" data-item="${k}" data-d="1" aria-label="Aumentar">+</button></span>
    </div>`; }).join("")
    : `<p class="empty">Sua sacola está vazia.<br>Toque numa peça para escolher o tamanho.</p>`;
  $("bagFoot").hidden = !sacola.length;
  $("bagTotal").textContent = brl(total);
  $("waLink").href = linkWhats(textoPedido());
  salvar();
}

/* abrir/fechar */
let ultimoFoco = null;
function mostra(qual, sim) {
  if (sim) ultimoFoco = document.activeElement;
  $("modal").hidden = !(qual === "modal" && sim);
  $("drawer").hidden = !(qual === "drawer" && sim);
  $("scrim").hidden = !sim;
  document.body.style.overflow = sim ? "hidden" : "";
  if (sim) (qual === "modal" ? $("closeModal") : $("closeBag")).focus();
  else if (ultimoFoco) ultimoFoco.focus();
}
function aviso(msg) {
  const t = $("toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(aviso.t); aviso.t = setTimeout(() => t.hidden = true, 1800);
}

/* eventos */
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.cat) { filtro = b.dataset.cat; desenhaFiltros(); desenhaGrade(); }
  else if (b.dataset.abrir) abrePeca(+b.dataset.abrir);
  else if (b.dataset.tam) { escolha.tam = b.dataset.tam; $("mSizes").querySelectorAll(".size").forEach(x => x.setAttribute("aria-pressed", x === b)); $("mHint").textContent = ""; }
  else if (b.dataset.cor) { escolha.cor = b.dataset.cor; $("mColors").querySelectorAll(".size").forEach(x => x.setAttribute("aria-pressed", x === b)); $("mHint").textContent = ""; }
  else if (b.dataset.item !== undefined) { const i = sacola[+b.dataset.item]; i.qtd += +b.dataset.d; if (i.qtd < 1) sacola.splice(+b.dataset.item, 1); desenhaSacola(); }
});
$("mAdd").onclick = adicionar;
$("mMeasure").onclick = () => mostra("modal", false);
$("openBag").onclick = () => mostra("drawer", true);
$("closeBag").onclick = $("closeModal").onclick = $("scrim").onclick = () => mostra(null, false);
document.addEventListener("keydown", e => { if (e.key === "Escape") mostra(null, false); });
$("q").addEventListener("input", e => {
  busca = e.target.value; desenhaGrade();
  if (busca && window.scrollY < $("colecao").offsetTop - 200) $("colecao").scrollIntoView({ behavior: "smooth" });
});
$("cName").oninput = desenhaSacola; $("cShip").onchange = desenhaSacola;
$("copyMsg").onclick = async () => {
  try { await navigator.clipboard.writeText(textoPedido()); aviso("Pedido copiado"); }
  catch (e) { aviso("Não deu para copiar. Use o botão do WhatsApp."); }
};

contatos(); desenhaFiltros(); desenhaGrade(); desenhaSacola();
