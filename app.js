// Monta as páginas do site a partir dos dados. O endereço depois do # diz qual página abrir.
{
const J = window.JOGO, T = window.TEXTO, G = window.GUIAS, EV = window.EVENTOS, DI = window.DICAS, SK = window.SKINS, { D, LACOS, CENAS } = window.MORADORES;
const B = J.bichos, I = J.itens, L = T.lugares, N = J.npcs, DG = J.masmorras, U = J.unicos, Q = J.missoes, S = J.secundarias;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MAPA = 'mapa.webp', MAPA_GRANDE = 'mapa-grande.webp';

// ---------- miudezas ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (n) => Number(n).toLocaleString('pt-BR');
const pct = (p) => `${(p * 100).toLocaleString('pt-BR', { maximumFractionDigits: p < .002 ? 3 : p < .02 ? 2 : 1 })}%`;
const lista = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}`);
const maiusc = (s) => (s ? s[0].toUpperCase() + s.slice(1) : '');
const limpo = (s) => [...s].map((c) => c.normalize('NFD')[0].toLowerCase()).join('');
const ico = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 512 512" aria-hidden="true">${J.icones[n] ?? J.icones[J.secao.itens]}</svg>`;
const sec = (k) => ico(J.secao[k]);
const mora = Object.fromEntries(D.map((m) => [m.id, m]));

// ---------- imagens do jogo ----------
// img/mini.webp tem todas em tamanho pequeno. As grandes ficam em folhas de 16, uma série para cada grupo.
const FOTO = {}, COL = 26, FOLHA = 56; let nf = 0;
for (const g in J.fotos) J.fotos[g].forEach((id, i) => { FOTO[id] = { n: nf++, folha: `img/${g}-${Math.floor(i / 16) + 1}.webp`, i: i % 16 }; });
const por = (x, de) => `${+(x / (de - 1) * 100).toFixed(3)}%`;
// De que imagem uma página se serve: missão usa o alvo, masmorra usa o chefe, morador usa o rosto.
const daMissao = (q) => (q.k ? `bicho-${q.k[0]}` : q.do === 'den' ? `bicho-${DG[q.to].boss}` : '');
const daSec = (q) => (q.den ? `bicho-${DG[q.den].boss}` : `bicho-${alvosSec(q)[0]}`);
const qualFoto = (id) => (FOTO[id] ? id : mora[id] ? `npc-${id}` : id.startsWith('masmorra-') ? `bicho-${DG[id.slice(9)]?.boss}` : id.startsWith('missao-') ? daMissao(Q[id.slice(7) - 1]) : id.startsWith('secundaria-') ? daSec(S.find((q) => q.id === id.slice(11))) : '');
const mini = (id) => { const f = FOTO[qualFoto(id)]; return f ? `<i class="foto" aria-hidden="true" style="background-position:${por(f.n % COL, COL)} ${por(Math.floor(f.n / COL), COL)}"></i>` : ''; };
const grande = (id) => { const f = FOTO[qualFoto(id)]; return f ? `<i class="foto grande" aria-hidden="true" style="background-image:url(${f.folha});background-position:${por(f.i % 4, 4)} ${por(Math.floor(f.i / 4), 4)}"></i>` : ''; };
const moldura = (id) => `<div class="moldura${qualFoto(id).startsWith('npc-') ? ' cheia' : ''}">${grande(id)}</div>`;

const SECOES = [
  ['mapas', 'Mapa', 'mapa', '#8fd8cc', '#ecf9f6', 'As 18 regiões e as 8 cidades, com quem vive em cada uma.'],
  ['missoes', 'Missões', 'missoes', '#ffd23f', '#fffae3', 'Passo a passo das 49 da história e das 10 secundárias.'],
  ['bestiario', 'Bichos', 'bestiario', '#f99a4d', '#fff3e7', 'Nível, vida, onde ficam e o que soltam.'],
  ['itens', 'Itens', 'itens', '#ecd08a', '#fcf5e2', 'De onde cai cada item e para que serve.'],
  ['masmorras', 'Masmorras', 'masmorras', '#c2bbd8', '#f6f4fa', 'As 10, com nível, tempo e chance do baú.'],
  ['eventos', 'Eventos', 'eventos', '#f3806a', '#fff0ec', 'Chefes errantes, invasão, gigantes e encontros.'],
  ['mascotes', 'Mascotes', 'mascotes', '#93d175', '#f0f9ea', 'Os 15 amigos, os filhotes e como conseguir.'],
  ['skins', 'Skins', 'skins', '#c9df62', '#f8fbe8', 'Vídeo, preço e como conseguir cada uma.'],
  ['moradores', 'Moradores', 'moradores', '#f996ad', '#fff0f3', 'As falas dos dez que vivem fora das cidades.'],
  ['unicos', 'Únicos', 'unicos', '#9fabf5', '#f0f2ff', 'Os 94 itens que só podem ter um dono.'],
  ['dicas', 'Dicas únicas', 'teoria', '#d8b4e2', '#faf3fc', 'O que o jogo e a administração já disseram.'],
  ['guias', 'Guias', 'guias', '#8fd6f2', '#ebf8fe', 'Forja, runas, maré, automática e mais.'],
].map(([id, n, ic, c, m, t]) => ({ id, n, ic, c, m, t }));
const secao = (id) => SECOES.find((s) => s.id === id);

// Nome de qualquer página, a partir do endereço dela.
function nomeDe(id) {
  if (mora[id]) return mora[id].nome;
  const s = secao(id); if (s) return s.n; if (id === 'inicio') return 'Início';
  const i = id.indexOf('-'), tipo = id.slice(0, i), k = id.slice(i + 1);
  return ({ bicho: B[k]?.n, item: I[k]?.n, lugar: L[k]?.n, missao: Q[k - 1]?.t, secundaria: S.find((q) => q.id === k)?.t, masmorra: DG[k]?.n, unico: U.find((u) => u.id === k)?.n, mascote: J.amigos[k]?.n, npc: N[k]?.n, guia: G[k]?.n, evento: EV.find((e) => e.id === k)?.n })[tipo];
}
const liga = (id, rot) => { const alvo = id.startsWith('npc-') && mora[id.slice(4)] ? id.slice(4) : id; return `<a href="#${alvo}">${esc(rot ?? nomeDe(id) ?? id)}</a>`; };
// [[bicho-lobo]] vira link, **assim** vira negrito.
const tx = (s) => esc(s).replace(/\[\[([a-z0-9_-]+)(?:\|([^\]]+))?\]\]/g, (_, id, rot) => liga(id, rot)).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const icoDe = (id) => mini(id) || ico(J.secao[{ lugar: 'mapa', missao: 'missoes', secundaria: 'missoes', guia: 'guias', evento: 'eventos' }[id.slice(0, id.indexOf('-'))]] ?? J.secao.mapa);
const it = (id, rot, extra = '') => `<a class="it" href="#${id}">${icoDe(id)}<span>${esc(rot ?? nomeDe(id))}</span>${extra && `<small>${extra}</small>`}</a>`;
const lig = (id, rot) => `<a class="lig" href="#${id}">${icoDe(id)}${esc(rot ?? nomeDe(id))}</a>`;
const ligs = (ids) => `<div class="ligs">${ids.map((i) => lig(i)).join('')}</div>`;

// ---------- peças de página ----------
const tab = (cab, lin, cls = '') => `<div class="scroll"><table class="tab ${cls}"><thead><tr>${cab.map((c) => `<th${Array.isArray(c) ? ` class="${c[1]}"` : ''}>${Array.isArray(c) ? c[0] : c}</th>`).join('')}</tr></thead><tbody>${lin.map((l) => `<tr>${l.map((c, i) => { const [v, k] = Array.isArray(c) ? c : [c, Array.isArray(cab[i]) ? cab[i][1] : '']; const r = (Array.isArray(cab[i]) ? cab[i][0] : cab[i]).replace(/<[^>]+>/g, ''); return `<td${k ? ` class="${k}"` : ''}${i && r ? ` data-r="${esc(r)}"` : ''}>${v}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;
const ficha = (linhas, titulo = 'Ficha') => `<aside class="ficha"><h2>${titulo}</h2><dl>${linhas.filter((l) => l && l[1] !== undefined && l[1] !== '').map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></aside>`;
const cats = (l) => `<div class="cats"><b>Categorias</b>${l.filter(Boolean).map(([id, n]) => `<a href="#${id}">${esc(n)}</a>`).join('')}</div>`;
const nota = (s) => `<p class="nota">${s}</p>`;
const h2 = (s) => `<h2>${s}</h2>`;
const forca = (f) => `<span class="forca ${f}">${f}</span>`;

function folheto({ c, m, mig = [], t, sub, ic, foto, arte, abas = '', fic = '', corpo, fim = '', ind = true, fino = false, depois = false }) {
  const n = (corpo.match(/<h2>/g) ?? []).length; let i = 0; const nomes = [];
  const marcado = corpo.replace(/<h2>(.*?)<\/h2>/g, (_, s) => { nomes.push(s.replace(/<[^>]+>/g, '')); return `<h2 id="s${++i}" tabindex="-1">${s}</h2>`; });
  const indice = ind && n > 3 ? `<nav class="indice" aria-label="Nesta página">${nomes.map((s, k) => `<button type="button" data-vai="s${k + 1}">${s}</button>`).join('')}</nav>` : '';
  const corte = marcado.startsWith('<p class="lead2">') ? marcado.indexOf('</p>') + 4 : 0, antes = marcado.slice(0, corte), resto = marcado.slice(corte);
  return `<article class="folheto${fino ? ' fino' : ''}" style="--papel:${c};--miolo:${m}"><header class="capa"><div>${mig.length ? `<p class="mig">${mig.map(([id, r]) => `<a href="#${id}">${esc(r)}</a>`).join('<span aria-hidden="true">/</span>')}</p>` : ''}<h1 tabindex="-1"${t.length > 19 ? ' class="longo"' : ''}>${t}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}${abas}</div>${arte ?? (foto ? moldura(foto) : ic ? ico(ic) : '')}</header><div class="miolo">${fic ? `<div class="artigo${depois ? ' depois' : ''}">${fic}<div class="corpo">${antes}${indice}${resto}</div></div>` : `<div class="corpo">${antes}${indice}${resto}</div>`}${fim}</div></article>`;
}
const viz = (a, b) => (a || b ? `<nav class="viz" aria-label="Anterior e próxima">${a ? `<a href="#${a[0]}"><small>${a[2] ?? 'Anterior'}</small>${esc(a[1])}</a>` : '<span></span>'}${b ? `<a href="#${b[0]}"><small>${b[2] ?? 'Próxima'}</small>${esc(b[1])}</a>` : ''}</nav>` : '');

// ---------- lugares e direções ----------
const lugarDe = (id) => Object.keys(L).find((k) => L[k].np.includes(id));
const OB = Object.fromEntries(J.obeliscos.map((o) => [o.id, o]));
// "O obelisco mais perto é X. Dali, siga para o norte."
const caminho = (ir) => (ir.de ? `De onde ${ir.de === 'blau' ? 'o' : 'a'} ${N[ir.de].n} está, siga para o ${ir.rumo}.` : `O obelisco mais perto é <b>${OB[ir.ob].n}</b>. ${ir.rumo ? `Dali, siga para o ${ir.rumo}.` : 'Fica ao lado dele.'}`);
const doLugar = (k) => (/^(Campos|Picos)$|^Campos|^Picos/.test(L[k].n) ? 'dos ' : /^(Dunas|Furnas)/.test(L[k].n) ? 'das ' : /^(Terra|Costa|Ilha|Mata|Cidade|Chapada|Serra|Fornalha|Vila|Boca|Clareira)/.test(L[k].n) ? 'da ' : /^Pedraclara/.test(L[k].n) ? 'de ' : 'do ') + L[k].n;
const noLugar = (k) => doLugar(k).replace(/^d(os|as|a|o) /, 'n$1 ').replace(/^de /, 'em ');
// "na Vila Sumaúma", com link só no nome
const em = (k) => `${noLugar(k).slice(0, -L[k].n.length)}${liga(`lugar-${k}`)}`;
const ARTDG = { cripta: 'as', gelo: 'os', brasa: 'a', mare: 'o', saci: 'o', botija: 'a', curupira: 'a', salamanca: 'a', sempouso: 'a', alamoa: 'a' };
const ARTB = { dama: 'a', iara: 'a', almabotija: 'a', curupira: 'o', santao: 'o', sempouso: 'o', alamoa: 'a', saci: 'o', labatut: 'o', minhocao: 'o', teju: 'o', boiguacu: 'o', anhanga: 'o', presavelha: 'a', alfa: 'o', rainha: 'a', cacique: 'o', ferrao: 'o', goela: 'a', mapinguari: 'o', cuca: 'a', colosso: 'o', boiuna: 'a', corposeco: 'o', carapreta: 'o', krampus: 'o', saqueador: 'o' };
const oBicho = (k) => (B[k].n.startsWith('O ') ? `o ${B[k].n.slice(2)}` : `${ARTB[k] ? `${ARTB[k]} ` : ''}${B[k].n}`);
const comum = Object.keys(B).filter((k) => B[k].t === 'comum');
const PLURAL = { geleia: 'Geleias', besouro: 'Besouros-Pedra', javali: 'Javalis', mariposa: 'Mariposas de Lume', lobo: 'Lobos Cinzentos', cogumelo: 'Cogumelos Andantes', aranha: 'Aranhas do Bosque', urso: 'Ursos do Bosque', goblin: 'Goblins', ent: 'Ents Despertos', atirador: 'Goblins Atiradores', sapo: 'Sapos-Boi', serpente: 'Serpentes do Brejo', esqueleto: 'Esqueletos', caranguejo: 'Caranguejos-Pedra', morcego: 'Morcegos-Rei', bruxo: 'Hereges do Brejo', espectro: 'Espectros', naufrago: 'Náufragos', gargula: 'Gárgulas', escorpiao: 'Escorpiões de Sal', mumia: 'Guardas Enfaixados', lince: 'Linces das Neves', yeti: 'Yetis', gelido: 'Cavaleiros de Geada', salamandra: 'Salamandras', cerbero: 'Cérberos', golem: 'Golens de Brasa', capelobo: 'Capelobos', matinta: 'Matintas Pereira', jacare: 'Jacarés-Açu', aguaviva: 'Águas-Vivas de Lume', ipupiara: 'Ipupiaras', ermitao: 'Ermitões de Ruína', onca: 'Onças Estreladas', aerolito: 'Aerolitos', carcara: 'Carcarás', cabriola: 'Cabras-Cabriola', quibungo: 'Quibungos', lobisomem: 'Lobisomens', bradador: 'Bradadores', arrancalinguas: 'Arranca-Línguas', teiniagua: 'Teiniaguás', pisadeira: 'Pisadeiras', maedoouro: 'Mães-do-Ouro', famalia: 'Famaliás', fogocorredor: 'Fogos-Corredores', boivaquim: 'Bois Vaquins', visagem: 'Visagens', aoao: 'Ao-Aos', jurupari: 'Juruparis' };
const varios = (k) => PLURAL[k] ?? B[k].n, PILHAS = { muda: 'Peles de Serpente', pelego: 'Pelos de Yeti' };
const TIPO = { comum: 'Monstro comum', chefe: 'Chefe fixo', masmorra: 'Chefe de masmorra', errante: 'Chefe errante', gigante: 'Chefe gigante', evento: 'Evento' };

// ---------- mapa ----------
const RP = 5.6, RF = 8.2; // tamanho do pino com ícone e do pino com imagem
const pino = ({ id, p, ic, c, n, foto, rosto }, r) => { const f = FOTO[foto]; if (f || rosto) r *= RF / RP; const q = (k) => `x="${p[0] - r * k}" y="${p[1] - r * k}" width="${r * k * 2}" height="${r * k * 2}"`; return `<a class="pino" href="#${id}" style="--c:${c ?? '#ffd23f'}" aria-label="${esc(n)}"><title>${esc(n)}</title><circle cx="${p[0]}" cy="${p[1]}" r="${r}" stroke-width="${r * .17}"/>${rosto ? `<image class="cara" href="img/rosto-${rosto}.webp" ${q(.9)}/>` : f ? `<svg ${q(.92)} viewBox="${f.n % COL * FOLHA} ${Math.floor(f.n / COL) * FOLHA} ${FOLHA} ${FOLHA}"><image href="img/mini.webp" width="${COL * FOLHA}" height="${COL * FOLHA}"/></svg>` : `<svg ${q(.68)} viewBox="0 0 512 512">${J.icones[ic]}</svg>`}</a>`; };
const nomeMapa = ({ id, x, y, n, f }) => `<a href="#lugar-${id}"><text class="nome" x="${x}" y="${y}" font-size="${f}">${esc(n)}</text></a>`;
const pinoB = (k, c = '#ff8a70') => ({ id: `bicho-${k}`, p: B[k].p, foto: `bicho-${k}`, c, n: B[k].l ? `${B[k].n}, nível ${B[k].l}` : B[k].n });
const pinoM = (id) => ({ id, p: N[id].p, rosto: id, c: mora[id].cor, n: `${mora[id].nome}, ${mora[id].papel.toLowerCase()}` });
const pinoDg = (k) => ({ id: `masmorra-${k}`, p: DG[k].p, ic: J.secao.masmorras, c: '#d9d2f0', n: DG[k].n });
const pinoOb = (o) => ({ id: `lugar-${Object.keys(L).find((k) => L[k].ob.includes(o.id))}`, p: o.p, ic: J.secao.obelisco, c: '#8ff0d8', n: `Obelisco ${o.n}` });
const ERRANTES = Object.keys(B).filter((k) => B[k].t === 'errante').sort((a, b) => B[a].l - B[b].l), GIGANTES = Object.keys(B).filter((k) => B[k].t === 'gigante');
const CAMADAS = {
  chefes: ['Chefes fixos', () => Object.keys(B).filter((k) => B[k].t === 'chefe').map((k) => pinoB(k))],
  moradores: ['Moradores', () => D.map((m) => pinoM(m.id))],
  masmorras: ['Masmorras', () => Object.keys(DG).map((k) => pinoDg(k))],
  errantes: ['Chefes errantes', () => ERRANTES.map((k) => pinoB(k, '#ffcf66'))],
  obeliscos: ['Obeliscos', () => J.obeliscos.map((o) => pinoOb(o))],
  gigantes: ['Gigantes', () => GIGANTES.map((k) => pinoB(k, '#d8c6a4'))],
};
const mapaTodo = (on) => `<div class="mapa larguissimo rola" tabindex="0" role="group" aria-label="Mapa de Valbruma"><svg viewBox="0 0 720 321"><image href="${MAPA}" width="720" height="321" preserveAspectRatio="none"/><g>${J.nomes.map(nomeMapa).join('')}</g>${Object.keys(CAMADAS).map((k) => `<g data-camada="${k}"${on.includes(k) ? '' : ' hidden'}>${CAMADAS[k][1]().map((p) => pino(p, RP)).join('')}</g>`).join('')}</svg></div>`;
const botoesMapa = (on) => `<div class="camadas" role="group" aria-label="O que mostrar no mapa">${Object.entries(CAMADAS).map(([k, [n]]) => `<button type="button" class="chip" data-liga="${k}" aria-pressed="${on.includes(k)}">${n}</button>`).join('')}</div>`;
// Pedaço do mapa de um lugar, com os pinos por cima.
function recorte(k, pinos = []) {
  const pr = 1.9, fora = 7; let [x0, y0, w] = J.vistas[k], x1 = x0 + w, y1 = y0 + w / pr;
  for (const { p } of pinos) { x0 = Math.min(x0, p[0] - fora); x1 = Math.max(x1, p[0] + fora); y0 = Math.min(y0, p[1] - fora); y1 = Math.max(y1, p[1] + fora); }
  w = Math.max(x1 - x0, (y1 - y0) * pr); let h = w / pr; if (h > 321) { h = 321; w = h * pr; }
  const x = Math.max(0, Math.min(720 - w, (x0 + x1 - w) / 2)), y = Math.max(0, Math.min(321 - h, (y0 + y1 - h) / 2)), r = w * .026, f = w * .034;
  return `<figure class="mapa recorte"><svg viewBox="${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="Pedaço do mapa"><image href="${MAPA_GRANDE}" width="720" height="321" preserveAspectRatio="none"/>${J.nomes.filter((o) => o.x > x + w * .12 && o.x < x + w * .88 && o.y > y + h * .1 && o.y < y + h * .97).map((o) => nomeMapa({ ...o, f })).join('')}${pinos.map((p) => pino(p, r)).join('')}</svg></figure>`;
}

// ---------- linhagens e efeitos ----------
const LINS = Object.keys(J.linhagens);
const lin = (k) => `<span class="lin" style="--c:${J.linhagens[k].cor}"><i></i>${J.linhagens[k].n}</span>`;
const lins = (l) => `<div class="lins">${l.map(lin).join('')}</div>`;

const FN = {
  drain: 'Cura você com X do dano que causa', burn: 'Queima o alvo: X do dano a mais em 3 segundos', chill: 'X de chance de deixar o alvo lento', bolt: 'X de chance de cair um raio no alvo', venom: 'Envenena: X do dano a mais em 5 segundos',
  pierce: 'Passa por X da defesa do alvo', haste: 'Velocidade de ataque +X', cull: 'Dano +X em alvo com pouca vida', echo: 'X de chance de a habilidade voltar sem recarga', gold: 'Ouro dos monstros +X', wisdom: 'XP +X', edge: 'Dano crítico +X',
  bane: 'Dano em chefe e elite +X', first: 'Dano +X em alvo com a vida quase cheia', mercy: 'Cada monstro derrotado cura X da sua vida', life: 'Vida máxima +X', ember: 'Queima quem encosta em você: X do ataque por segundo',
  frost: 'X de chance de deixar lento quem bate em você', spark: 'X de chance de cair um raio em quem bate em você', pure: 'Veneno, fogo e lentidão X mais fracos em você', stone: 'Dano recebido X menor', dodge: 'X de chance de desviar do golpe',
  grit: 'Com pouca vida, dano recebido X menor', quick: 'Habilidades recarregam X mais rápido', brew: 'Poções curam X a mais', calm: 'Mana volta X mais rápido', hide: 'Monstros notam você X mais de perto', guard: 'Chefe e elite batem X mais fraco em você',
  thorns: 'Devolve X do dano que você leva', dawn: 'Recupera X da vida por segundo, até lutando',
};
const efeito = (k, v) => FN[k].replace(/\bX\b/, pct(v));
// As mesmas funções sem o número, para falar da linhagem em geral.
const SEMN = {
  drain: 'Cura você com parte do dano que causa', life: 'Mais vida máxima', burn: 'O golpe queima o alvo', ember: 'Queima quem encosta em você', chill: 'O golpe pode deixar o alvo lento', frost: 'Quem bate em você pode ficar lento', bolt: 'Pode cair um raio no alvo', spark: 'Pode cair um raio em quem bate em você', venom: 'O golpe envenena', pure: 'Veneno, fogo e lentidão mais fracos em você',
  pierce: 'O golpe passa por parte da defesa', stone: 'Menos dano recebido', haste: 'Golpes mais rápidos', dodge: 'Chance de desviar do golpe', cull: 'Mais dano em alvo com pouca vida', grit: 'Menos dano recebido quando a sua vida está baixa', echo: 'A habilidade pode voltar sem recarga', quick: 'Habilidades recarregam mais rápido', gold: 'Mais ouro dos monstros', brew: 'Poções curam mais',
  wisdom: 'Mais XP', calm: 'Mana volta mais rápido', edge: 'Dano crítico maior', hide: 'Monstros notam você mais de perto', bane: 'Mais dano em chefe e elite', guard: 'Chefe e elite batem mais fraco em você', first: 'Mais dano em alvo com a vida quase cheia', thorns: 'Devolve parte do dano que você leva', mercy: 'Cada monstro derrotado cura você', dawn: 'Recupera vida aos poucos, até lutando',
};
const ST = { atk: 'Ataque', def: 'Defesa', hp: 'Vida', mp: 'Mana', crit: 'Crítico', speed: 'Velocidade' };
const LUGAR = { arma: 'Arma', mao: 'Outra mão', corpo: 'Corpo', cabeca: 'Cabeça', pes: 'Pés', anel: 'Anel', mascote: 'Mascote' };
const CLASSE = { espada: 'Guerreiro', arco: 'Arqueiro', cajado: 'Mago', adaga: 'Ladino', maca: 'Clérigo', machado: 'Mercador' };
const KIT = { espada: ['espada', 'montante', 'escudo'], arco: ['arco', 'besta', 'aljava'], cajado: ['cajado', 'varinha', 'orbe'], adaga: ['adaga', 'garra', 'punhal'], maca: ['maca', 'martelo', 'relicario'], machado: ['machado', 'machadinhas', 'bolsa'] };
const armas = (id) => Object.values(KIT).flat().map((f) => f + id.slice(4));
const LINFO = { sangue: ['drain', 'life', 'Cura a si com o dano que causa'], brasa: ['burn', 'ember', 'O golpe queima você'], geada: ['chill', 'frost', 'O golpe deixa você lento'], trovao: ['bolt', 'spark', 'Solta raio em quem está perto'], vibora: ['venom', 'pure', 'Envenena, e o veneno acumula'], pedra: ['pierce', 'stone', 'Defesa bem maior'], vento: ['haste', 'dodge', 'Anda e bate mais rápido'], carrasco: ['cull', 'grit', 'Bate mais forte em quem tem pouca vida'], eco: ['echo', 'quick', 'Com metade da vida, chama uma cópia'], fartura: ['gold', 'brew', 'Carrega mais ouro'], sabio: ['wisdom', 'calm', 'Queima a sua mana e dá mais XP'], sombra: ['edge', 'hide', 'Às vezes some, e o golpe passa direto'], rei: ['bane', 'guard', 'Chama parentes para a luta'], espinho: ['first', 'thorns', 'Devolve parte do dano'], aurora: ['mercy', 'dawn', 'Cura a si e aos outros em volta'] };

// ---------- de onde vem e para que serve cada item ----------
const fontes = (id) => {
  const o = { cai: [], loja: [], missao: [], receita: null, masmorra: [], outros: [] }, d = I[id], arma = d.s && (d.s === 'arma' || d.s === 'mao') ? `arma${id.replace(/\D/g, '')}` : id;
  for (const k in B) for (const [i, p] of B[k].loot ?? []) if (i === arma) o.cai.push([k, p]);
  for (const k in N) if (N[k].loja?.includes(arma)) o.loja.push(k);
  Q.forEach((q, n) => { for (const [i, c] of [...(q.it ?? []), ...(q.dado?.item ? [[q.dado.item, q.dado.q]] : [])]) if (i === id) o.missao.push([`missao-${n + 1}`, c]); });
  for (const q of S) if (pecaSec(q).includes(id)) o.missao.push([`secundaria-${q.id}`, 1]);
  for (const k in J.receitas) if (J.receitas[k][id]) o.receita = [k, J.receitas[k][id]]; if (d.de) o.receita = ['botanico', J.destilar[d.de]];
  for (const k in DG) { if (DG[k].tro === id) o.masmorra.push([k, 'Troféu do baú do fim']); if (DG[k].min === id) o.masmorra.push([k, 'Baú do Difícil e do Pesado']); if (d.c === 'runa' && DG[k].runas.includes(id.slice(5))) o.masmorra.push([k, '30% por runa do baú']); }
  for (const k of GIGANTES) if (B[k].mat === id) o.outros.push(`bicho-${k}`);
  o.cai.sort((a, b) => b[1] - a[1]); return o;
};
const usos = (id) => { const o = []; for (const p in J.receitas) for (const r in J.receitas[p]) for (const [i, q] of J.receitas[p][r]) if (i === id) o.push([r, q]); for (const v in J.destilar) for (const [i, q] of J.destilar[v]) if (i === id) o.push([`${v}f`, q]); return o; };
const nivelRec = (r) => { for (const p in J.receitas) { const l = Object.keys(J.receitas[p]).filter((k) => k.split('_')[0] === r.split('_')[0]), i = l.indexOf(r); if (i >= 0) return ({ cha: [20, 25, 30, 35], elixir: [45, 55, 65, 80] })[r.split('_')[0]][i]; } return I[r]?.l; };
function pecaSec(q) { const i = { pes: { 8: 'bota2', 15: 'bota3' }, cabeca: { 10: 'elmo2', 23: 'elmo4' }, corpo: { 20: 'tunica4', 32: 'tunica6' }, anel: { 29: 'anel4' }, arma: { 12: 3, 18: 4, 26: 5 } }[q.s][q.l]; return typeof i === 'number' ? ['espada', 'arco', 'cajado', 'adaga', 'maca', 'machado'].map((f) => f + i) : [i]; }
const venda = (d) => (d.s ? Math.max(1, Math.floor(Math.floor(d.p * .5) * .6 * .7)) : d.p ? Math.max(1, Math.floor(d.p * .6)) : 0);

// ---------- páginas ----------
const P = {};

P.inicio = () => {
  const on = ['moradores', 'chefes'];
  return { t: 'Início', html: `<section class="hero"><div class="topo"><div><h1 tabindex="-1">Fanbase de Valbruma</h1><p class="lead">Onde cai cada item, como fazer cada missão e tudo o que já se sabe dos únicos. Feita por quem joga.</p></div>
    <form class="meunivel" data-form="nivel"><label>Estou no nível<input type="number" min="1" max="100" value="${nivelSalvo()}" inputmode="numeric" id="nv0"></label><button class="bot">Ver o que caçar</button></form></div>
    <div class="quadro">${mapaTodo(on)}</div><p class="arrasta">Arraste o mapa para os lados.</p>${botoesMapa(on)}</section>
  <section class="estante"><h2>O que você procura?</h2><div class="livros">${SECOES.map((s) => `<a class="livro" href="#${s.id}" style="--papel:${s.c}">${sec(s.ic)}<b>${s.n}</b><span>${s.t}</span></a>`).join('')}</div></section>
  <section class="misterio">${moldura('unico-ninguem')}<div><h2 style="font-size:40px;color:#fff">O maior mistério do jogo</h2><p>São 94 itens únicos, e de cada um só existe um no jogo inteiro. Até 30 de dezembro, ninguém achou nenhum. A lista completa está em Únicos. O que já foi dito de oficial está em Dicas únicas.</p><div class="dupla"><a class="bot" href="#dicas">Ver as dicas</a><a class="bot vazado" href="#unicos">Ver os 94 únicos</a></div></div></section>
  <section class="faixa"><h2>Os dez moradores</h2><p style="font-size:19px;max-width:38em;margin-top:8px">Eles vivem longe das cidades e mandam recados um para o outro. A corda mostra quem é ligado a quem.</p>${varal()}</section>` };
};
const varal = () => { const giro = [-1.6, 1.2, -.8, 1.8, -1.2, 1.4, -1.8, .9, -1.1, 1.5], peca = (m, i) => `<div class="peca" style="--x:${(i % 5 + .5) / 5};--g:${giro[i]}deg;--papel:${m.cor}"><a class="folha" href="#${m.id}"><span class="rosto">${grande(m.id)}</span><b>${m.nome}</b><small>${m.papel}</small></a>${LACOS[i] ? `<span class="laco">${LACOS[i]}</span>` : ''}</div>`; return `<div class="varal">${[0, 5].map((k) => `<div class="fio"><svg viewBox="0 0 100 52" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0Q50 52 100 0"/></svg>${D.slice(k, k + 5).map((m, i) => peca(m, k + i)).join('')}</div>`).join('')}</div>`; };

const naSecao = (id, o) => { const s = secao(id); return { t: o.t ?? s.n, html: folheto({ c: s.c, m: s.m, t: o.h ?? s.n, sub: o.sub ?? s.t, ic: J.secao[s.ic], mig: [['inicio', 'Início']], ...o }) }; };

P.mapas = () => { const on = ['chefes', 'masmorras'];
  const reg = Object.keys(L).filter((k) => !L[k].cid), cid = Object.keys(L).filter((k) => L[k].cid);
  return naSecao('mapas', { h: 'Mapa de Valbruma', ind: false, corpo: `<p class="lead2">Toque no nome de um lugar para ver quem vive nele e o que cai ali.</p>${botoesMapa(on)}<div class="recorte">${mapaTodo(on)}</div><p class="arrasta">Arraste o mapa para os lados.</p>
    ${h2('Regiões')}${tab(['Lugar', 'Nível', 'Quem vive ali', 'Obelisco'], reg.map((k) => [`<a href="#lugar-${k}"><b>${L[k].n}</b></a>`, maiusc(L[k].niv.replace('nível ', '')), [bichosDe(k).filter((b) => B[b].t !== 'errante').map((b) => liga(`bicho-${b}`)).join(', '), 'tudo'], L[k].ob.map((o) => OB[o].n).join(', ') || 'não tem']), 'pilha')}
    ${h2('Cidades')}${tab(['Cidade', 'O que tem', 'Obelisco'], cid.map((k) => [`<a href="#lugar-${k}"><b>${L[k].n}</b></a>`, [servicos(k), 'tudo'], L[k].ob.map((o) => OB[o].n).join(', ')]), 'pilha')}` }); };
const bichosDe = (k) => Object.keys(B).filter((b) => (B[b].rs ?? [B[b].r]).includes(k)).sort((a, b) => B[a].l - B[b].l);
const FAZ = { quests: 'missões', forge: 'forja', loja: 'loja', enchant: 'runas', market: 'mercado', depot: 'armazém', swap: 'troca de troféus', guild: 'guilda', rise: 'ascensão' };
const faz = (n) => Object.keys(FAZ).filter((f) => N[n][f]).map((f) => FAZ[f]);
const fazSo = (n) => faz(n).filter((f) => limpo(f) !== limpo(N[n].p)); // "Mercado" já diz tudo, não repete
const servicos = (k) => maiusc(lista([...new Set(L[k].np.flatMap(faz))]));

P.lugar = (k) => { const o = L[k]; if (!o) return; const bs = bichosDe(k), chefes = bs.filter((b) => B[b].t !== 'comum' && B[b].t !== 'evento'), com = bs.filter((b) => B[b].t === 'comum'), dg = Object.keys(DG).filter((d) => DG[d].r === k), ms = Q.map((q, i) => [q, i]).filter(([q]) => (q.k ?? []).some((b) => bs.includes(b)) || dg.includes(q.to) || (o.cid && q.to && o.np.includes(q.to))), ss = S.filter((q) => alvosSec(q).some((b) => com.includes(b)) || dg.includes(q.den)), ob = o.ob.map((i) => OB[i]);
  const pin = [...ob.map((x) => pinoOb(x)), ...o.np.filter((n) => mora[n]).map((n) => pinoM(n)), ...chefes.filter((b) => B[b].p && B[b].t !== 'masmorra').map((b) => pinoB(b)), ...dg.map((d) => pinoDg(d))];
  const corpo = `<p class="lead2">${tx(o.t)}</p>${recorte(k, pin)}${nota(`<b>Dica:</b> ${tx(o.d)}`)}
    ${com.length ? h2('Monstros') + tab(['Monstro', ['Nível', 'n'], ['Vida', 'n'], ['XP', 'n']], com.map((b) => [it(`bicho-${b}`), B[b].l, num(B[b].hp), num(B[b].xp)]), 'pilha') : ''}
    ${chefes.length ? h2('Chefes') + tab(['Chefe', ['Nível', 'n'], ['Vida', 'n'], 'Tipo'], chefes.map((b) => [it(`bicho-${b}`), B[b].l ?? 'o seu', B[b].hp ? num(B[b].hp) : 'muda com o grupo', TIPO[B[b].t]]), 'pilha') : ''}
    ${dg.length ? h2('Masmorra') + dg.map((d) => `<p>${liga(`masmorra-${d}`)}, de nível ${DG[d].l}. ${caminho(DG[d].ir)}</p>`).join('') : ''}
    ${o.cid ? h2('Quem está aqui') + tab(['Pessoa', 'O que faz'], o.np.map((n) => [it(`npc-${n}`), `${N[n].p}${fazSo(n).length ? `: ${lista(fazSo(n))}` : ''}`])) : o.np.length ? h2('Quem mora aqui') + `<p>${o.np.map((n) => `${liga(n)}, ${mora[n].papel.toLowerCase()}.`).join(' ')}</p>` : ''}
    ${ms.length || ss.length ? h2('Missões que passam por aqui') + `<div class="ligs">${ms.map(([, i]) => lig(`missao-${i + 1}`, `${i + 1}. ${Q[i].t}`)).join('')}${ss.map((q) => lig(`secundaria-${q.id}`)).join('')}</div>` : ''}
    ${h2('Como chegar')}<p>${tx(o.vai)}${ob.length ? ` O obelisco daqui é <b>${lista(ob.map((b) => b.n))}</b>.` : ''}</p>`;
  const ord = Object.keys(L).filter((x) => !!L[x].cid === !!o.cid), i = ord.indexOf(k);
  return { t: o.n, html: folheto({ c: o.c, m: o.m, mig: [['mapas', 'Mapa'], ['mapas', o.cid ? 'Cidades' : 'Regiões']], t: o.n, sub: maiusc(o.niv), ic: J.secao[o.cid ? 'casa' : 'mapa'], fic: '', corpo, fim: viz(ord[i - 1] && [`lugar-${ord[i - 1]}`, L[ord[i - 1]].n], ord[i + 1] && [`lugar-${ord[i + 1]}`, L[ord[i + 1]].n]) + cats([['mapas', o.cid ? 'Cidades' : 'Regiões'], dg.length && ['masmorras', 'Lugares com masmorra'], o.np.some((n) => mora[n]) && ['moradores', 'Lugares com morador']]) }) }; };
const alvosSec = (q) => q.kill ?? (q.drop ? comum.filter((k) => B[k].loot.some(([i]) => i === q.drop)) : []);

// ---------- missões ----------
const premios = (q) => `<ul class="premios"><li>${sec('xp')}${num(q.xp)} de XP</li>${q.g ? `<li>${mini('ui-ouro')}${num(q.g)} de ouro</li>` : ''}${q.pd ? `<li>${mini('ui-pedra')}${q.pd} Pedras de Bruma</li>` : ''}${(q.it ?? []).map(([i, n]) => `<li>${icoDe(`item-${i}`)}<a href="#item-${i}">${I[i].n}${n > 1 ? ` x${n}` : ''}</a></li>`).join('')}${q.cavalo ? `<li>${ico(J.secao.carroca)}Cavalo do correio</li>` : ''}</ul>`;
const oque = (q) => (q.k ? `Derrotar ${q.q > 1 ? `${q.q} ` : ''}${lista(q.k.map((b) => (q.q > 1 ? varios(b) : oBicho(b)))).replace(' e ', ' ou ')}` : q.do === 'den' ? `Terminar ${ARTDG[q.to]} ${DG[q.to].n}` : q.do === 'refine' ? 'Melhorar um item na forja' : 'Encantar uma arma');
const ondeM = (q) => (q.k ? B[q.k[0]].r : q.do === 'den' ? DG[q.to].r : lugarDe(q.to));
const nivelM = (q) => (q.k ? Math.min(...q.k.map((b) => B[b].l)) : q.do === 'den' ? DG[q.to].l : 1);

P.missoes = () => naSecao('missoes', { h: 'Missões', sub: '49 da história e 10 secundárias, na ordem em que aparecem', corpo: `<p class="lead2">A história é uma fila só: cada missão abre quando você entrega a anterior. As de chefe também pedem um nível mínimo.</p>
  ${['odila', 'nara', 'moema', 'firmina', 'generosa', 'blau', 'perpetua', 'ceci'].map((n) => h2(`${N[n].n}, ${noLugar(lugarDe(n))}`) + tab(['Missão', 'O que fazer', 'Onde', ['Nível', 'n']], Q.map((q, i) => [q, i]).filter(([q]) => q.npc === n).map(([q, i]) => [`<a href="#missao-${i + 1}"><b>${i + 1}. ${q.t}</b></a>`, [oque(q), 'tudo'], liga(`lugar-${ondeM(q)}`), `${nivelM(q)}${q.min ? ` (pede ${q.min})` : ''}`]), 'pilha')).join('')}
  ${h2('Secundárias')}<p>Cada uma aparece quando você chega ao nível dela. Desistir zera o que você já fez, e a peça que ela dá fica presa à conta.</p>${tab(['Missão', 'O que fazer', 'Com quem', ['Nível', 'n']], S.map((q) => [`<a href="#secundaria-${q.id}"><b>${q.t}</b></a>`, [oqueSec(q), 'tudo'], liga(`npc-${q.npc}`), q.l]), 'pilha')}` });
const oqueSec = (q) => (q.kill ? `Derrotar ${q.q} ${lista(q.kill.map(varios))}` : q.drop ? `Juntar ${q.q} ${PILHAS[q.drop] ?? I[q.drop].n}` : `Terminar ${ARTDG[q.den]} ${DG[q.den].n}`);

const outros = (alvos, reg) => [...new Set(alvos.flatMap((b) => B[b].rs))].filter((r) => r !== reg);
const luta = (alvos) => { const b = alvos.map((k) => B[k]), longe = b.filter((x) => x.longe); return `${longe.length === b.length ? 'Atacam de longe' : longe.length ? `Cuidado com ${lista(longe.map((x) => x.n))}, que ataca de longe` : 'Lutam de perto'}${b.every((x) => x.manso) ? ' e não atacam primeiro' : ''}.`; };
const TOQUE = 'Toque na missão, ao lado do mapa, e o personagem vai até lá sozinho.';

P.missao = (n) => { const i = n - 1, q = Q[i]; if (!q) return; const r = ondeM(q), o = L[r], quem = N[q.npc], casa = lugarDe(q.npc), ant = Q[i - 1], pro = Q[i + 1], chefe = q.k && B[q.k[0]].t === 'chefe', oficio = q.do === 'refine' || q.do === 'enchant';
  const ps = [];
  ps.push(ant?.npc === q.npc ? `Entregue a missão anterior para ${liga(`npc-${q.npc}`)}. Esta aparece na hora.` : `Fale com ${liga(`npc-${q.npc}`)}, ${quem.p.toLowerCase()}, ${em(casa)}.`);
  if (q.min) ps[0] += ` Ela só abre no nível <b>${q.min}</b>.`;
  if (q.dado) ps.push(`Você já recebe ${lista([q.dado.stones && `<b>${q.dado.stones} Pedras de Bruma</b>`, q.dado.item && `<b>${q.dado.q} ${I[q.dado.item].n}</b>`, q.dado.gold && `<b>${num(q.dado.gold)} de ouro</b>`].filter(Boolean))} para cumprir a missão.`);
  if (q.do === 'refine') ps.push(`Vá até a ${liga('npc-brena')}, ali mesmo em Pedraclara, e melhore qualquer equipamento uma vez.`);
  else if (q.do === 'enchant') ps.push(`Vá até a ${liga('npc-ilma')}, ali mesmo em Pedraclara, e coloque a runa na sua arma.`);
  else if (q.do === 'den') { ps.push(`Vá até o portal ${liga(`masmorra-${q.to}`, `d${ARTDG[q.to]} ${DG[q.to].n}`)}, ${em(r)}. ${caminho(q.ir)}`); ps.push(`Escolha <b>Normal, profundidade 1</b>. ${maiusc(oBicho(DG[q.to].boss))} espera na última sala.`); ps.push('Abra o baú do fim. Ele conta para a missão e já dá um equipamento.'); }
  else { const ou = outros(q.k, r); ps.push(`${TOQUE} ${caminho(q.ir)}`); ps.push(chefe ? `Derrote <b>${oBicho(q.k[0])}</b>. São ${num(B[q.k[0]].hp)} de vida, e ele volta ${B[q.k[0]].volta} minutos depois de cair.` : `Derrote <b>${q.q}</b> ${lista(q.k.map((b) => liga(`bicho-${b}`, varios(b)))).replace(' e ', ' ou ')}${q.k.length > 1 ? ' (tanto faz a mistura)' : ''}. ${luta(q.k)}${ou.length ? ` Também aparecem ${ou.map((x) => liga(`lugar-${x}`, noLugar(x))).join(' e ')}.` : ''}`); }
  ps.push(`Volte para ${liga(`npc-${q.npc}`)} e receba.${pro && pro.npc !== q.npc ? ` Depois, a história continua com ${liga(`npc-${pro.npc}`)}, ${em(lugarDe(pro.npc))}.` : ''}`);
  const obs = q.ir?.ob ? [q.ir.ob] : L[r].ob, mapa = oficio ? '' : recorte(r, [...obs.map((x) => pinoOb(OB[x])), ...(q.do === 'den' ? [pinoDg(q.to)] : []), ...(chefe ? [pinoB(q.k[0])] : [])]);
  const vizinho = [...L[r].np.filter((x) => mora[x]), ...ERRANTES.filter((k) => B[k].r === r).map((k) => `bicho-${k}`)], ss = S.filter((s) => (alvosSec(s).some((b) => B[b].rs.includes(r)) || DG[s.den]?.r === r) && s.id);
  const corpo = `<p class="lead2">${oque(q)}${q.k && !chefe ? ` ${noLugar(r)}` : ''}. ${chefe ? 'É missão de chefe: vá com mais gente.' : oficio ? 'É rápida e se faz dentro da cidade.' : `Os alvos são de nível ${lista([...new Set((q.k ?? DG[q.to].mobs).map((b) => (q.k ? B[b].l : DG[q.to].l)))].map(String))}.`}</p>
    ${h2('Passo a passo')}<ol class="passos">${ps.map((p) => `<li>${p}</li>`).join('')}</ol>${mapa}
    ${nota(`<b>Dica:</b> ${tx(T.dicasMissao[i])}`)}
    ${h2('Recompensa')}${premios(q)}
    ${q.k && !chefe ? h2('O que cai enquanto você faz') + tabelaDrops(q.k[0], 6) : ''}
    ${vizinho.length || ss.length ? h2('Já que está por ali') + `<div class="ligs">${vizinho.map((v) => (mora[v] ? `<a class="lig" href="#${v}">${mini(v)}Falar com ${mora[v].nome}</a>` : lig(v))).join('')}${ss.map((s) => lig(`secundaria-${s.id}`, `Secundária: ${s.t}`)).join('')}</div>` : ''}`;
  const fic = ficha([['Número', `${n} de 49`], ['Quem dá', liga(`npc-${q.npc}`)], ['Onde fica', liga(`lugar-${casa}`)], ['Lugar do alvo', liga(`lugar-${r}`)], q.k && ['Alvo', q.k.map((b) => liga(`bicho-${b}`)).join('<br>')], q.do === 'den' && ['Masmorra', liga(`masmorra-${q.to}`)], q.k && ['Quantos', q.q], !oficio && ['Nível do alvo', q.k ? [...new Set(q.k.map((b) => B[b].l))].join(' e ') : DG[q.to].l], ['Nível mínimo', q.min ?? 'não pede'], ['XP', num(q.xp)], ['Ouro', num(q.g)], pro && ['Próxima', liga(`missao-${n + 1}`)]]);
  return { t: q.t, html: folheto({ c: o.c, m: o.m, mig: [['missoes', 'Missões'], [`npc-${q.npc}`, quem.n]], t: esc(q.t), sub: `Missão ${n} da história`, foto: daMissao(q), ic: J.secao[q.do === 'refine' ? 'forja' : 'runas'], fic, corpo, ind: false, depois: true, fim: viz(ant && [`missao-${n - 1}`, `${n - 1}. ${ant.t}`], pro && [`missao-${n + 1}`, `${n + 1}. ${pro.t}`]) + cats([['missoes', 'Missões da história'], [`lugar-${r}`, o.n], chefe && ['bestiario', 'Missões de chefe'], [`npc-${q.npc}`, `Missões ${/^(Blau)$/.test(quem.n) ? 'do' : 'da'} ${quem.n}`]]) }) }; };

P.secundaria = (id) => { const i = S.findIndex((q) => q.id === id), q = S[i]; if (!q) return; const alvos = alvosSec(q), r = q.den ? DG[q.den].r : B[alvos[0]].r, o = L[r], pc = pecaSec(q);
  const ps = [`Ela aparece quando você chega ao nível <b>${q.l}</b>. Fale com ${liga(`npc-${q.npc}`)}, ${em(lugarDe(q.npc))}, e aceite.`, q.den ? `Vá até o portal, ${em(r)}. ${caminho(q.ir)}` : `${TOQUE} ${caminho(q.ir)}`, q.den ? `Termine ${ARTDG[q.den]} ${liga(`masmorra-${q.den}`)} uma vez, em qualquer profundidade.` : q.drop ? `Junte <b>${q.q}</b> ${liga(`item-${q.drop}`, PILHAS[q.drop])}. Cai de ${lista(alvos.map((b) => liga(`bicho-${b}`)))} em ${pct(B[alvos[0]].loot.find(([x]) => x === q.drop)[1])} das vezes.` : `Derrote <b>${q.q}</b> ${lista(alvos.map((b) => liga(`bicho-${b}`, varios(b))))}. ${luta(alvos)}`, `Volte para ${liga(`npc-${q.npc}`)} e receba.`];
  const corpo = `<p class="lead2">${oqueSec(q)}. Não faz parte da história, mas dá uma peça na medida do nível.</p>${h2('Passo a passo')}<ol class="passos">${ps.map((p) => `<li>${p}</li>`).join('')}</ol>${recorte(r, [...(q.ir.ob ? [q.ir.ob] : L[r].ob).map((x) => pinoOb(OB[x])), ...(q.den ? [pinoDg(q.den)] : [])])}${nota(`<b>Dica:</b> ${tx(T.dicasSecundaria[id])}`)}
    ${h2('Recompensa')}<ul class="premios"><li>${sec('xp')}${num(q.xp)} de XP</li><li>${mini('ui-ouro')}${num(q.g)} de ouro</li>${pc.length === 1 ? `<li>${icoDe(`item-${pc[0]}`)}<a href="#item-${pc[0]}">${I[pc[0]].n}</a></li>` : `<li>${sec('pvp')}Arma da sua classe, nível ${I[pc[0]].l}</li>`}</ul>${pc.length > 1 ? `<p>${lista(pc.map((p) => liga(`item-${p}`)))}.</p>` : ''}`;
  return { t: q.t, html: folheto({ c: o.c, m: o.m, mig: [['missoes', 'Missões'], ['missoes', 'Secundárias']], t: esc(q.t), sub: 'Missão secundária', foto: daSec(q), ind: false, depois: true, fic: ficha([['Quem dá', liga(`npc-${q.npc}`)], ['Abre no nível', q.l], ['O que fazer', oqueSec(q)], ['Lugar', liga(`lugar-${r}`)], ['XP', num(q.xp)], ['Ouro', num(q.g)]]), corpo, fim: viz(S[i - 1] && [`secundaria-${S[i - 1].id}`, S[i - 1].t], S[i + 1] && [`secundaria-${S[i + 1].id}`, S[i + 1].t]) + cats([['missoes', 'Missões secundárias'], [`lugar-${r}`, o.n]]) }) }; };

// ---------- bestiário ----------
const rende = (b) => Math.round(b.xp / b.hp * 1000);
let ordemB = ['l', 1], filtroB = { q: '', t: 'comum', r: '' };
P.bestiario = () => naSecao('bestiario', { h: 'Bichos de Valbruma', sub: `${comum.length} monstros comuns e ${Object.keys(B).length - comum.length} chefes e visitas`, ind: false, corpo: `<p class="lead2">Toque no título de uma coluna para mudar a ordem. “Rende” é a XP para cada mil de vida: quanto maior, mais rápido sobe de nível com a mesma arma.</p>
  <div class="filtros"><label class="campo">Nome<input type="search" id="bq" value="${esc(filtroB.q)}"></label><label class="campo">Tipo<select id="bt">${[['', 'Todos'], ...Object.entries(TIPO)].map(([k, n]) => `<option value="${k}"${k === filtroB.t ? ' selected' : ''}>${n}</option>`).join('')}</select></label><label class="campo">Lugar<select id="br"><option value="">Todos</option>${Object.keys(L).filter((k) => !L[k].cid).map((k) => `<option value="${k}"${k === filtroB.r ? ' selected' : ''}>${L[k].n}</option>`).join('')}</select></label><output class="conta" id="bn"></output></div><div id="blista"></div>` });
function listaB() { const alvo = $('#blista'); if (!alvo) return; const q = limpo(filtroB.q.trim()), val = { n: (b) => b.n, l: (b) => b.l ?? 101, hp: (b) => b.hp ?? 0, xp: (b) => b.xp ?? 0, re: (b) => (b.xp ? rende(b) : 0) }[ordemB[0]];
  const l = Object.keys(B).filter((k) => (!filtroB.t || B[k].t === filtroB.t) && (!filtroB.r || (B[k].rs ?? [B[k].r]).includes(filtroB.r)) && (!q || limpo(B[k].n).includes(q))).sort((a, b) => { const x = val(B[a]), y = val(B[b]); return (typeof x === 'string' ? x.localeCompare(y, 'pt-BR') : x - y) * ordemB[1]; });
  const col = (k, n) => `<button type="button" data-ordem="${k}" aria-pressed="${ordemB[0] === k}">${n}</button>`;
  alvo.innerHTML = l.length ? tab([col('n', 'Bicho'), [col('l', 'Nível'), 'n'], [col('hp', 'Vida'), 'n'], [col('xp', 'XP'), 'n'], [col('re', 'Rende'), 'n'], 'Onde'], l.map((k) => { const b = B[k]; return [it(`bicho-${k}`), b.l ?? 'o seu', b.hp ? num(b.hp) : 'segue você', b.xp ? num(b.xp) : 'segue você', b.xp && b.t === 'comum' ? rende(b) : '', [b.r ? liga(`lugar-${b.r}`) : 'muda de lugar', 'tudo']]; }), 'pilha') : '<p>Nenhum bicho com esse filtro.</p>'; $('#bn').textContent = `${l.length} ${l.length === 1 ? 'bicho' : 'bichos'}`; }

function tabelaDrops(k, max = 99) { const b = B[k], l = (b.loot ?? []).slice(0, max); if (!l.length) return '';
  return tab(['Item', ['Chance', 'n'], ['Em média', 'n']], l.map(([i, c]) => { const ar = i.startsWith('arma'), a0 = ar && I[`espada${i.slice(4)}`]; return [ar ? `<details><summary>Arma ou peça da outra mão, nível ${a0.l}</summary><p style="padding:4px 0 8px">Sai uma da sua classe: ${armas(i).map((x) => liga(`item-${x}`)).join(', ')}.</p></details>` : it(`item-${i}`, null, I[i].s ? `nível ${I[i].l}` : ''), pct(c), c >= 1 ? 'sempre' : `1 em ${num(Math.round(1 / c))}`]; })); }

P.bicho = (k) => { const b = B[k]; if (!b) return; const segue = b.t === 'gigante' || b.t === 'evento'; const o = L[b.r] ?? { c: '#f3806a', m: '#fff0ec', n: '' }, viz2 = b.t === 'comum' ? comum : Object.keys(B).filter((x) => B[x].t === b.t), i = viz2.indexOf(k), ms = Q.map((q, n) => [q, n]).filter(([q]) => q.k?.includes(k)), ss = S.filter((q) => alvosSec(q).includes(k)), am = Object.keys(J.amigos).find((a) => J.amigos[a].de.includes(k)), dens = Object.keys(DG).filter((d) => DG[d].mobs.includes(k)), cac = Object.keys(J.cacas).filter((c) => J.cacas[c].mobs.includes(k)), longe = b.longe;
  const intro = b.t === 'comum' ? `Monstro de nível ${b.l} ${lista(b.rs.map(doLugar))}. ${longe ? 'Ataca de longe' : 'Luta de perto'}${b.manso ? ' e não ataca primeiro' : ''}.` : b.t === 'chefe' ? `Chefe de nível ${b.l} que fica sempre no mesmo lugar, ${noLugar(b.r)}. Volta ${b.volta} minutos depois de cair.` : b.t === 'errante' ? `Chefe errante de nível ${b.l}. Aparece ${noLugar(b.r)}, e o Diário mostra quando é a vez dele.` : b.t === 'masmorra' ? `Chefe d${ARTDG[b.den]} ${DG[b.den].n}. O nível e a vida sobem com a profundidade.` : b.t === 'gigante' ? `Chefe gigante, com a força no nível de quem luta. Aparece ${noLugar(b.r)}, quando está marcado no Diário.` : k === 'saqueador' ? 'Aparece perto de quem está caçando e foge com o ouro. Tem pouco tempo para derrubar.' : k === 'carapreta' ? 'Chefe do canal PvP, com a força no seu nível. O Diário mostra a hora do próximo.' : `Chefe de evento. Aparece ${noLugar(b.r)}, só quando está marcado no Diário. A força acompanha o seu nível.`;
  const casas = b.t === 'comum' ? `<p>${b.rs.map((r, n) => `${maiusc(noLugar(r).slice(0, -L[r].n.length))}${liga(`lugar-${r}`)}, perto do obelisco <b>${OB[b.ob[n]].n}</b>.`).join(' ')}</p>` : b.ob ? `<p>O obelisco mais perto é <b>${OB[b.ob[0]].n}</b>.</p>` : '';
  const mapa = b.r && L[b.r] && b.ob ? recorte(b.r, [...(b.t === 'comum' ? [b.ob[0]] : b.ob).map((x) => pinoOb(OB[x])), ...(b.t !== 'comum' && b.p ? [pinoB(k)] : [])]) : '';
  const extra = { errante: 'Quem ajuda também ganha Pedras de Bruma, um equipamento incomum ou melhor e 14% de chance de runa.', chefe: `Também solta uma runa em 24,5% das vezes. ${['rei', 'dragao', 'anhanga'].includes(k) ? 'Dá Pedras de Bruma e, na primeira vez do dia, 0,35% de chance de lendário.' : ''}`, masmorra: 'O equipamento e as runas saem do baú do fim, não do chefe.', evento: 'Quem ajuda na luta ganha também o prêmio do evento.', comum: 'São as chances que o Diário mostra para quem não tem VIP+. Com VIP+ elas são 1,2 vez maiores, e na caça automática caem pela metade.' }[b.t];
  const corpo = `<p class="lead2">${intro}</p>
    ${mapa ? h2('Onde aparece') + mapa + casas : ''}
    ${b.loot ? h2('O que solta') + tabelaDrops(k) + `<p>${extra ?? ''}</p>` : b.t === 'gigante' ? h2('O que dá') + `<p>Quem ajuda ganha Pedras de Bruma, ${liga(`item-${b.mat}`)} e um equipamento raro ou melhor. O material serve para fabricar peças destas linhagens:</p>${lins(b.lins)}` : k === 'saqueador' ? h2('O que solta') + '<p>Pedras de Bruma sempre e, em 21% das vezes, um equipamento incomum ou melhor.</p>' : k === 'carapreta' ? h2('O que dá') + `<p>Veja em ${liga('evento-boi')}.</p>` : ''}
    ${b.fil ? h2('Mascote') + `<p>Quando nasce com linhagem, ele pode soltar o <b>Filhote de ${b.fil[0]}</b> (dá ${ST[b.fil[2]].toLowerCase()}; talento: ${efeito(b.fil[3], J.funcoes[b.fil[3]]).toLowerCase()})${am ? ` ou o ${liga(`mascote-${am}`)}, o bicho amigo desta espécie` : ''}. A chance é de 0,07% no comum e 0,7% no elite. Para ver quais linhagens mais aparecem hoje, abra o Diário, em Coleções, Álbum.</p>` : ''}
    ${ms.length || ss.length ? h2('Missões que pedem') + `<div class="ligs">${ms.map(([q, n]) => lig(`missao-${n + 1}`, `${n + 1}. ${q.t}`)).join('')}${ss.map((q) => lig(`secundaria-${q.id}`)).join('')}</div>` : ''}
    ${dens.length || cac.length ? h2('Também aparece em') + `<div class="ligs">${dens.map((d) => lig(`masmorra-${d}`)).join('')}${cac.map((c) => lig('guia-grupo', `Caça em grupo: ${J.cacas[c].n}`)).join('')}</div>` : ''}
    ${T.lendas[k] ? h2(['mumia', 'goblin', 'geleia'].includes(k) ? 'Curiosidade' : 'De onde vem o nome') + `<p>${tx(T.lendas[k])}</p>` : ''}
    ${b.r && L[b.r] ? h2(`Outros bichos ${doLugar(b.r)}`) + ligs(bichosDe(b.r).filter((x) => x !== k).map((x) => `bicho-${x}`)) : ''}`;
  const fic = ficha([['Tipo', TIPO[b.t]], ['Nível', b.l ?? 'o seu'], ['Vida', b.hp ? num(b.hp) : 'muda com o grupo'], b.xp && ['XP', num(b.xp)], b.t === 'comum' && ['XP por mil de vida', rende(b)], !segue && ['Luta', longe ? 'de longe' : 'de perto'], b.manso && ['Ataca primeiro', 'não'], b.volta && ['Volta em', `${b.volta} min`], b.r && L[b.r] && ['Lugar', b.rs ? b.rs.map((r) => liga(`lugar-${r}`)).join('<br>') : liga(`lugar-${b.r}`)], b.den && ['Masmorra', liga(`masmorra-${b.den}`)]]);
  return { t: b.n, html: folheto({ c: o.c, m: o.m, mig: [['bestiario', 'Bichos'], b.r && L[b.r] ? [`lugar-${b.r}`, o.n] : ['eventos', 'Eventos']], t: esc(b.n), sub: `${TIPO[b.t]}${segue ? '' : `, nível ${b.l}`}`, foto: `bicho-${k}`, fic, corpo, fim: viz(viz2[i - 1] && [`bicho-${viz2[i - 1]}`, B[viz2[i - 1]].n], viz2[i + 1] && [`bicho-${viz2[i + 1]}`, B[viz2[i + 1]].n, 'Próximo']) + cats([['bestiario', { comum: 'Monstros comuns', chefe: 'Chefes fixos', masmorra: 'Chefes de masmorra', errante: 'Chefes errantes', gigante: 'Gigantes', evento: 'Bichos de evento' }[b.t]], b.r && L[b.r] && [`lugar-${b.r}`, o.n], longe && ['bestiario', 'Atacam de longe'], T.lendas[k] && !['mumia', 'goblin', 'geleia'].includes(k) && ['bestiario', 'Vieram do folclore']]) }) }; };

// ---------- itens ----------
const CAT = { arma: 'Armas', mao: 'Outra mão', corpo: 'Corpo', cabeca: 'Cabeça', pes: 'Pés', anel: 'Anéis', material: 'Materiais', pocao: 'Poções', cha: 'Chás e elixires', runa: 'Runas', forja: 'Minério e bênção', trofeu: 'Troféus', bolsa: 'Bolsas de ouro', especial: 'Especiais' };
const catDe = (i) => I[i].s ?? I[i].c;
let filtroI = { q: '', c: 'arma', t: '' };
P.itens = () => naSecao('itens', { h: 'Itens', sub: `${Object.keys(I).length} itens, com a origem de cada um`, ind: false, corpo: `<p class="lead2">Escolha o tipo ou busque pelo nome. Cada página mostra quem solta, quem vende, qual missão dá e para que serve. Os ${liga('unicos', 'únicos')} têm uma parte só deles.</p>
  <div class="filtros"><label class="campo">Nome<input type="search" id="iq" value="${esc(filtroI.q)}"></label><label class="campo">Tipo<select id="ic"><option value="">Todos</option>${Object.entries(CAT).map(([k, n]) => `<option value="${k}"${k === filtroI.c ? ' selected' : ''}>${n}</option>`).join('')}</select></label><label class="campo">Classe<select id="itc"><option value="">Todas</option>${Object.entries(CLASSE).map(([k, n]) => `<option value="${k}"${k === filtroI.t ? ' selected' : ''}>${n}</option>`).join('')}</select></label><output class="conta" id="inn"></output></div><div id="ilista"></div>` });
const resumoItem = (d) => (d.s ? Object.keys(ST).filter((k) => d[k]).map((k) => `${ST[k]} ${d[k]}`).join(', ') : d.c === 'pocao' ? `Recupera ${num(d.hp ?? d.mp)} de ${d.hp ? 'vida' : 'mana'}` : d.c === 'cha' ? efeitoCha(d) : d.c === 'material' ? `Vende por ${num(venda(d))}` : d.c === 'bolsa' ? 'Abra ou venda no Mercado' : d.c === 'trofeu' ? 'Serve para fabricar peças' : d.c === 'runa' ? 'Encanta a arma' : d.c === 'forja' ? 'Usado na forja' : '');
const CHA = { xp: 'XP', drop: 'chance de cair item', ataque: 'ataque', magico: 'dano das habilidades', golpe: 'velocidade de ataque', recarga: 'recarga das habilidades', passo: 'movimento', vida: 'vida máxima', mana: 'mana máxima', regen: 'recuperação de vida e mana', ouro: 'ouro dos monstros', fenix: 'fúria da Fênix' };
const efeitoCha = (d) => `+${pct(d.v)} de ${CHA[d.br]} por ${d.min >= 60 ? '1 hora' : `${d.min} minutos`}`;
const origem = (i) => { const f = fontes(i), o = []; if (f.cai.length) o.push(`${B[f.cai[0][0]].n}${f.cai.length > 1 ? ` e mais ${f.cai.length - 1}` : ''}`); if (f.loja.length) o.push('loja'); if (f.receita) o.push('receita'); if (f.masmorra.length) o.push('masmorra'); if (f.outros.length) o.push('gigante'); if (!o.length && f.missao.length) o.push('missão'); return maiusc(o.slice(0, 2).join(', ') || 'evento ou prêmio'); };
function listaI() { const alvo = $('#ilista'); if (!alvo) return; const q = limpo(filtroI.q.trim());
  const l = Object.keys(I).filter((i) => (q ? limpo(I[i].n).includes(q) : !filtroI.c || catDe(i) === filtroI.c) && (!filtroI.t || !I[i].t || I[i].t === filtroI.t)).sort((a, b) => (I[a].l ?? 0) - (I[b].l ?? 0) || (I[a].p ?? 0) - (I[b].p ?? 0) || I[a].n.localeCompare(I[b].n, 'pt-BR'));
  alvo.innerHTML = l.length ? tab(['Item', ['Nível', 'n'], 'O que dá', 'De onde vem'], l.map((i) => [it(`item-${i}`), I[i].l ?? '', [`${resumoItem(I[i])}${I[i].t && !filtroI.t ? ` (${CLASSE[I[i].t]})` : ''}`, 'tudo'], [origem(i), 'tudo']]), 'pilha') : '<p>Nenhum item com esse nome.</p>'; $('#inn').textContent = `${l.length} ${l.length === 1 ? 'item' : 'itens'}`; }

P.item = (id) => { const d = I[id]; if (!d) return; const f = fontes(id), us = usos(id), melhor = f.cai.find(([k]) => B[k].t === 'comum') ?? f.cai[0], r = melhor && B[melhor[0]].r, o = L[r] ?? { c: '#ecd08a', m: '#fcf5e2' }, irmaos = d.s ? Object.keys(I).filter((i) => I[i].f === d.f) : [], sq = S.filter((q) => q.drop === id);
  const tipo = d.s ? `${LUGAR[d.s]}${d.t ? ` de ${CLASSE[d.t]}` : ''}` : { material: 'Material', pocao: 'Poção', cha: 'Consumível', runa: 'Runa', forja: 'Material de forja', trofeu: 'Troféu', bolsa: 'Bolsa de ouro', especial: 'Item especial' }[d.c], soltam = f.cai.map(([k]) => B[k].n);
  const ESPECIAL = { presente: `Abra para ganhar ouro, chá, Pedra de Bruma ou um ${liga('item-retalho')}. Vem do ${liga('bicho-krampus')}, no evento de Natal.`, retalho: `Cinco viram o Traje de Natal da Bruma. Sai do ${liga('item-presente')} e do ${liga('bicho-krampus')}.`, figa: 'Se você cair e fosse perder XP, uma figa se gasta no lugar e a XP fica. Basta estar na mochila. Vem de prêmio ou da Loja.', uirapuru: 'Se você cair onde perderia XP, levanta ali mesmo com metade da vida e sem perder nada. É usada antes da figa. Vem de prêmio ou da Loja.', racao: 'A amizade do mascote que anda com você sobe em dobro por 20 minutos. Vem de prêmio ou da Loja.' };
  const conseguir = [f.cai.length && h2('Quem solta') + tab(['Bicho', ['Nível', 'n'], ['Chance', 'n'], ['Em média', 'n'], 'Onde'], f.cai.map(([k, c]) => [it(`bicho-${k}`), B[k].l ?? 'o seu', pct(c), c >= 1 ? 'sempre' : `1 em ${num(Math.round(1 / c))}`, B[k].r ? liga(`lugar-${B[k].r}`) : '']), 'pilha') + (d.s === 'arma' || d.s === 'mao' ? '<p>A chance é de cair uma arma ou peça de outra mão desse nível. O jogo entrega uma da sua classe.</p>' : ''),
    f.loja.length && h2('Quem vende') + `<p>${lista(f.loja.map((n) => `${liga(`npc-${n}`)}, ${em(lugarDe(n))}`))}, por ${num(d.p)} de ouro.</p>`,
    f.missao.length && h2('Missão que dá') + `<div class="ligs">${f.missao.map(([m, q]) => lig(m, `${nomeDe(m)}${q > 1 ? `: ${q}` : ''}`)).join('')}</div>`,
    f.receita && h2('Receita') + `<p>${f.receita[1].map(([i, q]) => `${liga(`item-${i}`)} x${q}`).join(' e ')}. ${d.de ? 'Rende 5. Quem faz é o Mercador com a segunda classe.' : `Quem faz é o ${f.receita[0] === 'botanico' ? 'Botânico' : 'Alquimista'}, a partir do nível ${nivelRec(id)}.`}</p>`,
    f.masmorra.length && h2('Masmorras') + tab(['Masmorra', 'Como'], f.masmorra.map(([k, t]) => [liga(`masmorra-${k}`), t])),
    f.outros.length && h2('Chefe gigante') + `<p>${lista(f.outros.map((i) => liga(i)))}, para quem ajuda na luta.</p>`,
    d.c === 'runa' && h2('Também sai de') + `<p>Chefes fixos (24,5%), ${liga('evento-errante', 'chefes errantes')} (14%) e ${liga('evento-ancestral', 'Ancestrais')} (2,8%) soltam uma runa sorteada entre as seis.</p>`,
    d.c === 'forja' && h2('Também sai em') + `<p>Na ${liga('guia-grupo', 'caça em grupo')}${id === 'bencao_bruma' ? ' (0,3% por monstro), no baú do Pesado da profundidade 5 em diante (5%)' : ' (1,5% por monstro)'} e no Mercado, vendido por outros jogadores.</p>`,
    d.c === 'bolsa' && h2('De onde vem') + `<p>Da ${liga('guia-grupo', 'caça em grupo')}. ${{ saco1: '1%', saco2: '0,1%', saco3: '0,01%' }[id]} por monstro.</p>`,
    ESPECIAL[id] && h2('O que é') + `<p>${ESPECIAL[id]}</p>`, d.c === 'cha' && !f.receita && h2('De onde vem') + `<p>${id === 'fenix' ? 'Prêmio de voto. Não se compra nem se vende.' : 'Prêmio de evento, voto ou loja do jogo.'}</p>`].filter(Boolean).join('');
  const serve = [us.length && `<p>Entra na receita de ${lista(us.map(([r2, q]) => `${liga(`item-${r2}`)} (gasta ${q})`))}.</p>`, sq.length && `<p>É pedido na secundária ${sq.map((q) => liga(`secundaria-${q.id}`)).join(', ')}.</p>`, d.c === 'material' && `<p>Vende no comerciante por ${num(venda(d))} de ouro. Também pode ser entregue na ${liga('guia-contratos', 'guilda')} (10 materiais valem 15 pontos) ou dado ao mascote (20 do mesmo dobram a amizade por 20 minutos).</p>`, d.c === 'trofeu' && `<p>É usado para ${liga('guia-fabricar', 'fabricar peças de linhagem')}.</p>`, d.c === 'runa' && `<p>Veja o que ela faz em cada nível em ${liga('guia-runas')}.</p>`, d.c === 'forja' && `<p>${id === 'bencao_bruma' ? 'Segura o nível da peça quando a melhoria falha do +11 em diante. Gasta uma por tentativa, dando certo ou não.' : `Melhora peça do +11 ao +20, ${{ minerio_comum: 'até o nível 37', minerio_nobre: 'até o nível 68', minerio: 'de qualquer nível' }[id]}.`} Veja quanto gasta em ${liga('guia-forja')}.</p>`, d.c === 'pocao' && `<p>Pode ser usada do nível ${d.l} em diante.</p>`, d.c === 'cha' && '<p>O mesmo efeito não soma: o mais fraco espera o mais forte acabar.</p>', d.c === 'bolsa' && '<p>Abra para ficar com o ouro ou venda no Mercado.</p>'].filter(Boolean).join('');
  const corpo = `<p class="lead2">${d.s ? `${tipo} de nível ${d.l}. ${Object.keys(ST).filter((k) => d[k]).map((k) => `${ST[k]} ${d[k]}`).join(', ')}.` : d.c === 'material' ? `Material que cai de ${lista(soltam)}` : d.c === 'bolsa' ? `Vale ${num({ saco1: 1e4, saco2: 1e5, saco3: 5e5 }[id])} de ouro` : maiusc(resumoItem(d) || tipo)}${d.s ? '' : '.'}</p>${serve && !d.s ? h2('Para que serve') + serve : ''}${conseguir}
    ${irmaos.length > 1 ? h2('A mesma peça em outros níveis') + `<div class="ligs">${irmaos.map((i) => (i === id ? '' : `<a class="lig" href="#item-${i}">${icoDe(`item-${i}`)}${I[i].n} <span>(${I[i].l})</span></a>`)).join('')}</div>` : ''}`;
  const c = catDe(id), par = Object.keys(I).filter((i) => (d.s ? I[i].f === d.f : catDe(i) === c)), i = par.indexOf(id);
  return { t: d.n, html: folheto({ c: o.c, m: o.m, mig: [['itens', 'Itens'], ['itens', CAT[c]]], t: esc(d.n), sub: tipo + (d.l && d.s ? `, nível ${d.l}` : ''), foto: `item-${id}`, ind: false, fic: ficha([['Tipo', tipo], d.l && ['Nível', d.l], ...(d.s ? Object.keys(ST).filter((k) => d[k]).map((k) => [ST[k], d[k]]) : []), d.p && d.p > 1 && (d.s || f.loja.length) && ['Preço na loja', num(d.p)], d.p && venda(d) > 1 && ['Vende por', `${num(venda(d))}${d.s ? ' (comum)' : ''}`], f.cai[0] && ['Melhor para caçar', liga(`bicho-${(f.cai.find(([k]) => B[k].t === 'comum') ?? f.cai[0])[0]}`)]]), corpo, fim: viz(par[i - 1] && [`item-${par[i - 1]}`, I[par[i - 1]].n], par[i + 1] && [`item-${par[i + 1]}`, I[par[i + 1]].n, 'Próximo']) + cats([['itens', CAT[c]], d.t && ['guia-classes', `Itens de ${CLASSE[d.t]}`], r && L[r] && [`lugar-${r}`, L[r].n]]) }) }; };

// ---------- masmorras ----------
const nivelDg = (k, p, h = 0) => DG[k].l + Math.round((p - 1) * 1.4) + [0, 5, 10][h];
const tempo = (salas, h) => { const s = Math.round((salas * 24 + 60) * [1, 1.4, 3.5][h]); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const ordDg = Object.keys(DG).sort((a, b) => DG[a].l - DG[b].l);
P.masmorras = () => naSecao('masmorras', { corpo: `<p class="lead2">São 10 masmorras, cada uma com 10 profundidades e 3 dificuldades. Você tem <b>3 entradas por dia</b>, somando todas. Dá para ir só ou em grupo de até 4.</p>
  ${h2('As dez')}${tab(['Masmorra', ['Nível', 'n'], 'Chefe', 'Portal', 'Runas'], ordDg.map((k) => [it(`masmorra-${k}`), DG[k].l, liga(`bicho-${DG[k].boss}`), liga(`lugar-${DG[k].r}`), DG[k].runas.map((r) => liga(`item-runa_${r}`, I[`runa_${r}`].n.replace('Runa de ', ''))).join(' e ')]), 'pilha')}
  ${h2('Como funciona')}<ul><li>Terminar uma profundidade abre a seguinte. A cada uma, os monstros sobem um ou dois níveis.</li><li>A entrada é gasta quando o portão abre, mesmo que você não chegue ao baú.</li><li>Na primeira vez que termina cada masmorra, e na primeira vez em cada dificuldade, a entrada volta.</li><li>Se a conexão cair, você tem 5 minutos para voltar sem gastar outra.</li><li>O baú é um para cada pessoa que lutou em metade das salas.</li><li>No meio do caminho há um cristal que dá 20% de ataque por 90 segundos e enche a vida e a mana. Guarde para o chefe.</li><li>Da profundidade 6 em diante, cada um paga uma taxa em ouro.</li></ul>
  ${h2('Dificuldades')}${tab(['Dificuldade', 'Como abre', ['Nível', 'n'], ['Vida', 'n'], ['Dano', 'n'], 'Tempo do baú melhor'], [['Normal', 'aberta', 'base', 'x1', 'x1', `${tempo(12, 0)} a ${tempo(15, 0)}`], ['Difícil', 'profundidade 5 do Normal', '+5', 'x1,8', 'x1,4', `${tempo(12, 1)} a ${tempo(15, 1)}`], ['Pesado', 'profundidade 5 do Difícil, com 3 ou 4 pessoas', '+10', 'x6', 'x6,8', `${tempo(12, 2)} a ${tempo(15, 2)}`]], 'pilha')}<p>O tempo muda com o número de salas da visita.</p>
  ${h2('O baú do fim')}${tabBau()}<p>Dentro do tempo, o baú também dá 1 runa e 2 pedras a mais. O Difícil dá 1 minério garantido, e o Pesado dá 2. O Pesado, da profundidade 5 em diante, tem 5% de chance de ${liga('item-bencao_bruma')}.</p>
  ${h2('Qual profundidade fazer')}<ol><li>Suba uma por uma até a 5 no Normal: é ela que abre o Difícil.</li><li>Só passe da 5 se terminar dentro do tempo. O baú rápido da 5 dá mais raro, épico e pedra que o lento da 7.</li><li>Gaste as 3 entradas todo dia. Se sobrou pouco tempo, faça a mais funda que você termina com folga.</li></ol>` });
const tabBau = () => { const f = (p, r) => { const k = 1 + 2 * (p - 1) / 9; return [r ? .132 : .088, r ? .012 : .0065, .005 * k, .0005 * k]; }; return tab(['Profundidade', ['Raro', 'n'], ['Épico', 'n'], ['Lendário', 'n'], ['Mítico', 'n'], ['Runas', 'n'], ['Pedras', 'n']], [1, 5, 10].flatMap((p) => [0, 1].map((r) => [`${p}${r ? ', no tempo' : ''}`, ...f(p, r).map(pct), 1 + Math.floor((p - 1) / 3) + r, 2 + Math.floor(p / 2) + r * 2])), 'pilha'); };
P.masmorra = (k) => { const d = DG[k]; if (!d) return; const o = L[d.r], b = B[d.boss], i = ordDg.indexOf(k), ms = Q.map((q, n) => [q, n]).filter(([q]) => q.to === k), ss = S.filter((q) => q.den === k), nome = d.n;
  const corpo = `<p class="lead2">Masmorra de nível ${d.l}, com a entrada ${noLugar(d.r)}. No fim espera ${liga(`bicho-${d.boss}`)}.</p>${h2('Onde fica')}${recorte(d.r, [pinoDg(k), ...(d.ir.ob ? [pinoOb(OB[d.ir.ob])] : [])])}<p>${caminho(d.ir)}</p>
    ${h2('Quem aparece')}<div class="ligs">${d.mobs.map((m) => lig(`bicho-${m}`)).join('')}${lig(`bicho-${d.boss}`)}</div><p>Lá dentro eles ficam no nível da profundidade, não no nível de fora.</p>
    ${h2('Nível de cada profundidade')}${tab([['Prof.', 'n'], ['Normal', 'n'], ['Difícil', 'n'], ['Pesado', 'n']], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((p) => [p, nivelDg(k, p), nivelDg(k, p, 1), nivelDg(k, p, 2)]))}<p>Da 6 em diante cobra ouro de cada um: ${num(d.taxa[0])} na 6 e ${num(d.taxa[1])} na 10, no Normal.</p>
    ${h2('O que ela dá')}<ul><li>Runas de ${lista(d.runas.map((r) => liga(`item-runa_${r}`, I[`runa_${r}`].n.replace('Runa de ', ''))))}, com 30% de chance cada. As outras quatro têm 10%.</li><li>${liga(`item-${d.tro}`)}, o troféu para fabricar peças.</li><li>${liga(`item-${d.min}`)}, no Difícil e no Pesado.</li><li>Um equipamento incomum ou melhor. Veja a chance em ${liga('masmorras')}.</li></ul>
    ${h2('Como vencer')}<ol class="passos"><li>Entre pelo menos 2 níveis acima da profundidade na primeira vez. A tabela mostra o nível de cada uma.</li><li>Limpe a sala inteira antes de abrir a próxima: monstro que segue você junta com o grupo novo.</li><li>Guarde o cristal do meio para a sala antes do chefe. Ele dura 90 segundos.</li><li>Contra ${b.n}: ${b.longe ? 'ataca de longe, então encoste e fique colado' : 'ataca de perto, então quem luta de longe deve ficar andando'}. Saia do chão marcado antes de continuar batendo.</li></ol>
    ${ms.length || ss.length ? h2('Missões daqui') + `<div class="ligs">${ms.map(([q, n]) => lig(`missao-${n + 1}`, `${n + 1}. ${q.t}`)).join('')}${ss.map((q) => lig(`secundaria-${q.id}`)).join('')}</div>` : ''}
    ${J.cacas[k] ? h2('Caça em grupo') + `<p>O mesmo portal leva para ${J.cacas[k].n}, um lugar para 3 ou 4 pessoas. Veja em ${liga('guia-grupo')}.</p>` : ''}`;
  return { t: nome, html: folheto({ c: o.c, m: o.m, mig: [['masmorras', 'Masmorras'], [`lugar-${d.r}`, o.n]], t: esc(nome), sub: `Masmorra de nível ${d.l}`, foto: `bicho-${d.boss}`, fic: ficha([['Região', liga(`lugar-${d.r}`)], ['Nível base', d.l], ['Chefe', liga(`bicho-${d.boss}`)], ['Vida do chefe', `${num(b.hp)} na profundidade 1`], ['Runas', d.runas.map((r) => I[`runa_${r}`].n.replace('Runa de ', '')).join(' e ')], ['Troféu', liga(`item-${d.tro}`)], ['Minério', liga(`item-${d.min}`)]]), corpo, fim: viz(ordDg[i - 1] && [`masmorra-${ordDg[i - 1]}`, DG[ordDg[i - 1]].n], ordDg[i + 1] && [`masmorra-${ordDg[i + 1]}`, DG[ordDg[i + 1]].n]) + cats([['masmorras', 'Masmorras'], [`lugar-${d.r}`, o.n], J.cacas[k] && ['guia-grupo', 'Portais com caça em grupo']]) }) }; };

// ---------- ferramentas que entram nos guias ----------
const nivelSalvo = () => { try { return Math.min(100, Math.max(1, Number(localStorage.getItem('valbruma-nivel')) || 10)); } catch { return 10; } };
const guardaNivel = (n) => { try { localStorage.setItem('valbruma-nivel', n); } catch { /* sem memória no navegador: tudo bem */ } };
const MESA = {
  nivel: () => `<div class="filtros"><label class="campo">Seu nível<input type="number" id="nv" min="1" max="100" value="${nivelSalvo()}" inputmode="numeric"></label></div><div id="nvres"></div>`,
  linhagens: () => tab(['Linhagem', 'O que o monstro faz', 'Na arma e no anel', 'Na defesa'], LINS.map((k) => [lin(k), [LINFO[k][2], 'tudo'], [SEMN[LINFO[k][0]], 'tudo'], [SEMN[LINFO[k][1]], 'tudo']]), 'pilha') + '<p>O tamanho do efeito aparece na peça e cresce com a raridade e o nível dela.</p>',
  fabricar: () => tab([['Peça', 'n'], 'Troféu', 'Arma', 'Corpo', 'Outras peças'], J.fabrica.map(([l, d, a, c, m]) => [`nível ${l}`, liga(`item-${DG[d].tro}`), ...[a, c, m].map((x) => `${x[0]} do gigante, ${x[1]} troféus, ${x[2]} pedras`)]), 'pilha'),
  gigantes: () => tab(['Gigante', 'Onde', 'Material', 'Linhagens'], GIGANTES.map((k) => [it(`bicho-${k}`), liga(`lugar-${B[k].r}`), liga(`item-${B[k].mat}`), [B[k].lins.map((l) => J.linhagens[l].n).join(', '), 'tudo']]), 'pilha'),
  receitas: () => Object.entries(J.receitas).map(([p, r]) => `<h3>${p === 'botanico' ? 'Botânico' : 'Alquimista'}</h3>${tab(['Item', 'O que dá', 'Receita', ['Nível', 'n']], Object.entries(r).map(([i, m]) => [it(`item-${i}`), [efeitoCha(I[i]), 'tudo'], [m.map(([x, q]) => `${liga(`item-${x}`)} x${q}`).join(' e '), 'tudo'], nivelRec(i)]), 'pilha')}`).join(''),
  destilados: () => tab(['Destilado', 'Recupera', 'Receita', ['Nível', 'n']], Object.entries(J.destilar).map(([i, m]) => [it(`item-${i}f`), `${num(I[`${i}f`].hp ?? I[`${i}f`].mp)} de ${I[i].hp ? 'vida' : 'mana'}`, [m.map(([x, q]) => `${liga(`item-${x}`)} x${q}`).join(' e '), 'tudo'], I[i].l]), 'pilha'),
  grupo: () => tab(['Lugar', ['Nível', 'n'], 'Portal', 'Quem aparece', 'Minério'], Object.entries(J.cacas).map(([k, c]) => [`<b>${c.n}</b>`, c.l, liga(`masmorra-${k}`), [c.mobs.map((m) => liga(`bicho-${m}`)).join(', '), 'tudo'], [liga(`item-${DG[k].min}`), 'tudo']]), 'pilha'),
  errantes: () => tab(['Chefe', ['Nível', 'n'], ['Vida', 'n'], 'Onde'], ERRANTES.map((k) => [it(`bicho-${k}`), B[k].l, num(B[k].hp), liga(`lugar-${B[k].r}`)]), 'pilha'),
};
const bloco = ([t, a, b]) => ({ h: () => h2(tx(a)), p: () => `<p>${tx(a)}</p>`, l: () => `<ul>${a.map((x) => `<li>${tx(x)}</li>`).join('')}</ul>`, ol: () => `<ol class="passos">${a.map((x) => `<li>${tx(x)}</li>`).join('')}</ol>`, t: () => tab(a, b.map((l) => l.map(tx)), a.length > 2 ? 'pilha' : ''), nota: () => nota(tx(a)), mesa: () => MESA[a]() })[t]();

function resNivel() { const alvo = $('#nvres'); if (!alvo) return; const n = Math.min(100, Math.max(1, Math.round(Number($('#nv').value)) || 1)); guardaNivel(n);
  const l = comum.filter((k) => Math.abs(B[k].l - n) <= 5).sort((a, b) => rende(B[b]) - rende(B[a])), dg = ordDg.map((k) => [k, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1].find((p) => nivelDg(k, p) <= n + 1)]).filter(([, p]) => p).slice(-3).reverse(), m = Q.findIndex((q) => nivelM(q) >= n - 1 && !q.do);
  alvo.innerHTML = `${l.length ? tab(['Monstro', ['Nível', 'n'], ['XP', 'n'], ['Rende', 'n'], 'Onde'], l.map((k) => [it(`bicho-${k}`), B[k].l, num(B[k].xp), rende(B[k]), liga(`lugar-${B[k].r}`)]), 'pilha') : '<p>Não há monstro comum a até 5 níveis do seu. O caminho agora são os chefes e as masmorras.</p>'}
    <p>${dg.length ? `Masmorras na sua altura: ${lista(dg.map(([k, p]) => `${liga(`masmorra-${k}`)} até a profundidade ${p}`))}. ` : ''}${m >= 0 && n < 100 ? `A história deve estar perto da missão ${liga(`missao-${m + 1}`, `${m + 1}, ${Q[m].t}`)}.` : ''}</p>`; }
P.guias = () => naSecao('guias', { ind: false, corpo: `<p class="lead2">Cada guia cabe em uma leitura rápida. Se está começando, vá pelo primeiro.</p><div class="grade">${Object.entries(G).map(([k, g]) => `<a class="cartao" href="#guia-${k}">${ico(J.secao[g.ic])}<span><b>${g.n}</b><small>${g.r}</small></span></a>`).join('')}</div>` });
P.guia = (k) => { const g = G[k]; if (!g) return; const s = secao('guias'), l = Object.keys(G), i = l.indexOf(k); return { t: g.n, html: folheto({ c: s.c, m: s.m, mig: [['guias', 'Guias']], t: esc(g.n), ic: J.secao[g.ic], fino: true, corpo: `<p class="lead2">${tx(g.r)}</p>${g.b.map(bloco).join('')}`, fim: viz(l[i - 1] && [`guia-${l[i - 1]}`, G[l[i - 1]].n], l[i + 1] && [`guia-${l[i + 1]}`, G[l[i + 1]].n, 'Próximo']) + cats([['guias', 'Guias']]) }) }; };

P.eventos = () => naSecao('eventos', { corpo: `<p class="lead2">Tudo o que acontece fora da caça comum. O horário de cada um aparece no Diário, dentro do jogo.</p>${EV.map((e) => `<section id="ev-${e.id}">${h2(sec(e.ic) + e.n)}<p><b>${e.quando}</b></p>${e.b.map(bloco).join('')}</section>`).join('')}`, ind: true });
P.evento = (k) => { if (!EV.some((e) => e.id === k)) return; const p = P.eventos(); return { ...p, t: EV.find((e) => e.id === k).n, vai: `ev-${k}` }; };

// ---------- mascotes ----------
P.mascotes = () => { const am = Object.entries(J.amigos), tot = comum.length;
  return naSecao('mascotes', { sub: `15 amigos e ${tot} filhotes, cada um em 15 linhagens`, corpo: `<p class="lead2">Mascote só cai de monstro com ${liga('guia-linhagens', 'linhagem')}. É raro: 0,07% nos comuns com linhagem e 0,7% nos elites. Quando cai, 4 em cada 10 vezes vem o amigo da espécie, e nas outras vem o filhote do próprio monstro.</p>
    ${h2('Os 15 amigos')}<div class="grade">${am.map(([k, a]) => `<a class="cartao" href="#mascote-${k}">${grande(`mascote-${k}`)}<span><b>${a.n}</b><small>Cai de ${lista(a.de.map((s) => B[s].n))}</small></span></a>`).join('')}</div>
    ${h2('Como conseguir o que você quer')}<ol class="passos"><li>Abra a página do amigo e veja de quais espécies ele cai.</li><li>Escolha a espécie que você derruba mais rápido, em um lugar com muitos nascendo.</li><li>Cace na mão. A automática corta a chance pela metade e, por padrão, pula os elites.</li><li>Um elite vale por 10 comuns. Largue o que está fazendo quando aparecer um.</li></ol>
    ${tab(['Para um amigo', ['Sem VIP+', 'n'], ['Com VIP+', 'n'], ['Na automática, sem VIP+', 'n']], [['Comum com linhagem', '1 em 3.571', '1 em 2.976', '1 em 7.143'], ['Elite', '1 em 357', '1 em 298', '1 em 714']], 'pilha')}
    ${h2('Amizade')}<ul><li>Vai até 20. Cada nível deixa os bônus do mascote 2,5% mais fortes, até 50%.</li><li>Sobe com o que vocês derrotam juntos. Elite vale por 4 e chefe, por 12.</li><li>Dê 20 do mesmo material para dobrar a amizade ganha por 20 minutos.</li></ul>
    ${h2('Coleção')}<p>Conta uma vez por espécie, mesmo que você venda depois. Cada marca dá <b>1% de XP e de ouro para sempre</b>. As primeiras são com 3, 8 e 15 espécies, e o Diário mostra a próxima.</p>
    ${h2('Os filhotes')}${tab(['Filhote', ['Nível', 'n'], 'Atributo', 'Talento'], comum.map((k) => [it(`bicho-${k}`, `Filhote de ${B[k].fil[0]}`), B[k].l, ST[B[k].fil[2]], [efeito(B[k].fil[3], J.funcoes[B[k].fil[3]]), 'tudo']]), 'pilha')}
    ${h2('Mascotes únicos')}<p>São dez, e até 30 de dezembro ninguém tinha nenhum.</p><div class="ligs">${U.filter((u) => u.s === 'mascote').map((u) => lig(`unico-${u.id}`)).join('')}</div>` }); };
P.mascote = (k) => { const a = J.amigos[k]; if (!a) return; const s = secao('mascotes'), l = Object.keys(J.amigos), i = l.indexOf(k), de = [...a.de].sort((x, y) => B[x].hp - B[y].hp);
  const corpo = `<p class="lead2">${a.n} é o bicho amigo de ${lista(de.map((x) => liga(`bicho-${x}`)))}. Dá ${ST[a.st].toLowerCase()} e tem um talento: ${efeito(a.tal, J.funcoes[a.tal]).toLowerCase()}.</p>
    ${h2('Onde caçar')}${tab(['Espécie', ['Nível', 'n'], ['Vida', 'n'], 'Lugar'], de.map((x) => [it(`bicho-${x}`), B[x].l, num(B[x].hp), [B[x].rs.map((r) => liga(`lugar-${r}`)).join(', '), 'tudo']]), 'pilha')}<p>Ele só cai de monstro com ${liga('guia-linhagens', 'linhagem')}, e cada linhagem soma duas funções a ele. Para ver quais mais aparecem hoje em cada espécie, abra o Diário, em Coleções, Álbum.</p>
    ${h2('Chance')}${tab(['Monstro', ['Na mão', 'n'], ['Na automática', 'n']], [['Comum com linhagem', '1 em 3.571', '1 em 7.143'], ['Elite', '1 em 357', '1 em 714']])}<p>Com VIP+ a chance é 1,2 vez maior.${de.length > 1 ? ` A espécie com menos vida é ${liga(`bicho-${de[0]}`)}.` : ''}</p>`;
  return { t: a.n, html: folheto({ c: s.c, m: s.m, mig: [['mascotes', 'Mascotes'], ['mascotes', 'Amigos']], t: a.n, sub: `Mascote de nível ${a.l}`, foto: `mascote-${k}`, ind: false, fic: ficha([['Nível', a.l], ['Atributo', ST[a.st]], ['Talento', efeito(a.tal, J.funcoes[a.tal])], ['Cai de', de.map((x) => liga(`bicho-${x}`)).join('<br>')], ['Linhagens', '15']]), corpo, fim: viz(l[i - 1] && [`mascote-${l[i - 1]}`, J.amigos[l[i - 1]].n], l[i + 1] && [`mascote-${l[i + 1]}`, J.amigos[l[i + 1]].n, 'Próximo']) + cats([['mascotes', 'Mascotes amigos']]) }) }; };

// ---------- skins ----------
// Preço, prazo e jeito de conseguir vêm de skins.js. Os vídeos são o desenho do próprio jogo, gravado quadro a quadro.
const passou = (t) => !!t && Date.now() >= Date.parse(t), aVenda = (g) => g.itens.filter((x) => !passou(x.fim));
const rs = (c) => `R$ ${(c / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
const precoDe = (x) => (passou(x.depois?.em) ? x.depois.reais : x.reais);
const precoTxt = (x) => (x.precos ? `de ${rs(x.precos[0][1])} a ${rs(x.precos.at(-1)[1])}` : x.moedas ? `${num(x.moedas)} moedas` : rs(precoDe(x)));
const etiqueta = (valor, pe = '') => `<div class="pend"><p class="etiq"><b>${valor}</b>${pe ? `<small>${pe}</small>` : ''}</p></div>`;
const etiquetas = (x) => (x.selo ? etiqueta(...x.selo) : x.precos ? x.precos.map(([t, c]) => etiqueta(rs(c), t)).join('') : x.moedas ? etiqueta(mini('ui-moeda') + num(x.moedas), 'moedas') : x.reais ? etiqueta(rs(precoDe(x)), x.ate && !passou(x.depois?.em) ? `até ${x.ate.split(',')[0]}` : '') : '');
const tela = (x) => `<button type="button" class="tela" data-tela aria-label="Vídeo de ${esc(x.n)}. Toque para parar ou continuar."><video data-v="${x.v}"${x.cl ? ' data-cl="1"' : ''} muted loop playsinline preload="none" tabindex="-1"></video><svg class="toca" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path d="M25 19v26l22-13z"/></svg></button>`;
const vem = (x) => (x.traz ? `<ul class="traz">${x.traz.map(([n, t, d]) => `<li><b>${esc(n)}</b> <span>${esc(t)}</span>${d ? `<small>${esc(d)}</small>` : ''}</li>`).join('')}</ul>` : '');
const resto = (x) => [x.obs, x.junto && (x.traz ? `Vem junto: ${x.junto}.` : `Vem no pacote de ${x.junto}.`), x.traz && x.depois && !passou(x.depois.em) && `Depois de ${x.ate}, o preço volta a ${rs(x.depois.reais)}.`].filter(Boolean).map((t) => `<p>${t}</p>`).join('');
const cartaoSkin = (x) => { const tipo = x.comeca && !passou(x.comeca) ? x.antes : x.tipo, etiq = etiquetas(x);
  if (x.cores) return `<article class="skin so-um" id="sk-${x.id}"><div>${tela(x)}<div class="legenda"><div class="precos">${etiq}</div></div></div><div class="texto"><h3>Escolha a cor</h3><div class="camadas" role="group" aria-label="Cor do pacote">${x.cores.map(([n, v, c], i) => `<button type="button" class="chip" data-cor="${v}" aria-pressed="${!i}"><i class="bola" style="background:${c}"></i>${n}</button>`).join('')}</div><h3>As skins que vêm nele</h3>${vem(x)}${resto(x)}</div></article>`;
  return `<article class="skin" id="sk-${x.id}">${tela(x)}<div class="legenda${x.precos ? ' dois' : ''}"><div class="nomes"><h3>${esc(x.n)}</h3>${tipo ? `<p>${esc(tipo)}</p>` : ''}</div>${etiq ? `<div class="precos">${etiq}</div>` : ''}</div>${x.traz || x.junto || x.obs ? `<div class="texto">${vem(x)}${resto(x)}</div>` : ''}</article>`; };
const ORDEM = [['guerreiro', 'Guerreiro'], ['arqueiro', 'Arqueiro'], ['mago', 'Mago'], ['ladino', 'Ladino'], ['clerigo', 'Clérigo'], ['mercador', 'Mercador']];
const chaveClasses = `<aside class="chave"><h3>Cada classe tem o seu desenho</h3><p>A mesma roupa muda conforme a classe. Nos vídeos, elas aparecem nesta ordem:</p><div class="ordem">${ORDEM.map(([, n]) => `<span>${n}</span>`).join('')}</div></aside>`;
const tabMoedas = () => { const promo = !passou(SK.moedas.em); return `<aside class="chave larga"><h3>Quanto custa a moeda</h3>${tab(['Moedas', ['Hoje', 'n'], ...(promo ? [[`Depois de ${SK.moedas.ate}`, 'n']] : [])], SK.moedas.pacotes.map(([q, hoje, depois]) => [`<b>${num(q)}</b>`, `<b>${rs(promo ? hoje : depois)}</b>`, ...(promo ? [rs(depois)] : [])]))}<p>Na primeira compra de cada pacote vêm 25% a mais de moedas.</p></aside>`; };
const grupoSkin = (g) => { const l = aVenda(g); return l.length ? `${h2(g.n)}<p>${tx(g.txt)}</p><div class="vitrine c${g.col}${g.larga ? ' larga' : ''}">${g.chave ? chaveClasses : ''}${l.map(cartaoSkin).join('')}${g.tabela ? tabMoedas() : ''}</div>` : ''; };
// Os grupos em que o desenho muda com a classe ficam juntos, embaixo de uma barra que troca todos os vídeos de uma vez.
const barraClasse = () => `<div class="classes"><div role="group" aria-label="Ver os vídeos na classe"><span>Ver na classe</span>${ORDEM.map(([k, n]) => `<button type="button" class="chip" data-classe="${k}" aria-pressed="${k === classe}">${n}</button>`).join('')}</div></div>`;
const abasSkin = (on) => `<div class="abas"><nav aria-label="Partes da aba Skins">${[['skins', 'À venda'], ['outras', 'Roleta e prêmios']].map(([id, n]) => `<a href="#${id}"${id === on ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav><button type="button" id="pausa"></button></div>`;
P.skins = () => { const g = SK.grupos, a = g.findIndex((x) => x.cl), b = g.findLastIndex((x) => x.cl) + 1, f = (l) => l.map(grupoSkin).join('');
  return naSecao('skins', { arte: tela({ v: SK.capa[0], n: SK.capa[1] }), abas: abasSkin('skins'), h: 'Skins à venda', sub: 'O que a Loja do jogo vende, com vídeo e preço', corpo: `<p class="lead2">Skin só muda o desenho, não deixa ninguém mais forte. Toque no vídeo para parar.</p>
  ${f(g.slice(0, a))}<section class="por-classe">${barraClasse()}${f(g.slice(a, b))}</section>${f(g.slice(b))}
  ${h2('Antes de comprar')}<ul><li>Preços e prazos foram vistos em ${SK.visto}, no horário de Brasília. Confira na Loja antes de pagar.</li><li>Só maiores de 18 anos podem comprar com dinheiro.</li><li>Fora as moedas, o que vem nos pacotes fica preso na sua conta.</li></ul>`, fim: cats([['outras', 'Skins da roleta, guilda e eventos'], ['mascotes', 'Mascotes que caem de monstro']]) }); };
P.outras = () => naSecao('skins', { t: 'Skins da roleta, guilda e eventos', arte: tela({ v: SK.outras.capa[0], n: SK.outras.capa[1] }), abas: abasSkin('outras'), sub: 'As que a Loja não vende direto e como conseguir', corpo: `<p class="lead2">Umas saem na sorte, outras são prêmio. Nos vídeos de roupa estão as seis classes.</p>
  ${SK.outras.grupos.map(grupoSkin).join('')}${nota(`Chances, preços e patentes foram vistos no jogo em ${SK.visto}.`)}`, fim: cats([['skins', 'Skins à venda'], ['guia-contratos', 'Contratos, guilda e patente'], ['guia-pvp', 'Canal PvP']]) });
P.skin = (id) => { const ve = (l) => l.flatMap(aVenda).find((i) => i.id === id), x = ve(SK.grupos), y = ve(SK.outras.grupos); return { ...(y ? P.outras() : P.skins()), ...((x ?? y) && { t: (x ?? y).n, vai: `sk-${id}` }) }; };

// Só toca o vídeo que está na tela. A pessoa pode parar um deles ou todos, e escolher a classe.
let parados = matchMedia('(prefers-reduced-motion: reduce)').matches, vigias = [], classe = 'guerreiro';
try { const c = localStorage.getItem('valbruma-classe'); if (ORDEM.some(([k]) => k === c)) classe = c; } catch { /* sem memória no navegador: tudo bem */ }
const arq = (v) => v.dataset.v + (v.dataset.cl ? `-${classe}` : ''), quer = (v) => (v.dataset.quer ? v.dataset.quer === 'sim' : !parados);
function cuida(v) {
  if (v.dataset.perto && !v.getAttribute('src')) v.src = `video/${arq(v)}.mp4`;
  if (v.dataset.dentro && quer(v)) v.play().catch((e) => { if (e.name === 'NotAllowedError') { v.dataset.quer = 'nao'; cuida(v); } }); else v.pause();
  v.parentElement.classList.toggle('parado', !quer(v));
}
function trocaVideo(v) { delete v.dataset.reserva; if (v.poster) v.poster = `capas/${arq(v)}.webp`; if (v.getAttribute('src')) v.src = `video/${arq(v)}.mp4`; cuida(v); }
function mudaClasse(c) { classe = c; try { localStorage.setItem('valbruma-classe', c); } catch { /* sem memória no navegador: tudo bem */ } $$('[data-classe]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.classe === c)); $$('.tela video[data-cl]').forEach(trocaVideo); }
function botaoPausa() { const b = $('#pausa'); if (b) { b.textContent = parados ? 'Tocar os vídeos' : 'Parar todos os vídeos'; b.setAttribute('aria-pressed', parados); } }
function ligaVideos() {
  vigias.forEach((o) => o.disconnect()); vigias = []; const vs = $$('.tela video'); if (!vs.length) return;
  const vigia = (marca, opc) => {
    const viu = (l) => l.forEach(({ target: v, isIntersecting: sim }) => { if (sim || marca === 'dentro') v.dataset[marca] = sim ? 1 : ''; if (sim && !v.poster) v.poster = `capas/${arq(v)}.webp`; cuida(v); });
    let o; try { o = new IntersectionObserver(viu, { root: document, ...opc }); } catch { o = new IntersectionObserver(viu, opc); } // sem o root, a folga não vale dentro de um quadro
    vs.forEach((v) => o.observe(v)); vigias.push(o); };
  // se o navegador não tocar direto do endereço, baixa o arquivo inteiro e toca
  vs.forEach((v) => { v.muted = true; v.addEventListener('error', () => { if (v.dataset.reserva || !v.getAttribute('src')) return; v.dataset.reserva = 1; const n = arq(v); fetch(`video/${n}.mp4`).then((r) => r.blob()).then((b) => { if (arq(v) !== n) return; v.src = URL.createObjectURL(new Blob([b], { type: 'video/mp4' })); cuida(v); }).catch(() => {}); }); });
  vigia('perto', { rootMargin: '500px 0px' }); vigia('dentro', { threshold: .3 }); botaoPausa(); const on = $('.classes [aria-pressed=true]'), faixa = $('.classes'); if (on && on.offsetLeft + on.offsetWidth > faixa.clientWidth) faixa.scrollLeft = on.offsetLeft - 90;
}

// ---------- moradores ----------
const VAZIO = '<span class="vazio" role="img" aria-label="nome de quem manda ou recebe"></span>', fala = (s) => esc(s).replace('_', VAZIO);
const rosto = (m) => `<span class="rosto">${grande(m.id)}</span>`;
const faltaM = (m) => [!m.reacoes.length && 'fala especial', ...m.assuntos.filter((a) => !a[1]).map((a) => `resposta para “${a[0]}”`), ...(m.extra ?? [])].filter(Boolean);
const FALAS = D.flatMap((m) => [...m.reacoes.map(([a, l]) => [m, 'Fala especial', `${a} ${l}`]), ...m.falas.map((l) => [m, 'Outra fala', l]), ...m.assuntos.map(([q, a]) => [m, q, a ?? '']), ...m.especiais.map(([p, t]) => [m, `Recado para ${mora[p].nome}`, t]), ...m.genericos.map((t) => [m, 'Recado', t])]);
P.moradores = () => naSecao('moradores', { h: 'Moradores', corpo: `<p class="lead2">Dez pessoas vivem fora das cidades. Elas conversam, mandam recados umas para as outras e às vezes soltam uma fala estranha. Falar com todas rende o título Gente de Casa.</p>${varal()}
    ${h2('Como funciona')}<ul><li><b>Assuntos:</b> cada morador tem cinco. Três já vêm abertos, e o quarto abre quando você entrega um recado para ele.</li><li><b>Recados:</b> leve um por vez. Se pegar outro no caminho, você esquece o primeiro.</li><li><b>Presentes:</b> eles aceitam equipamento e mascote. O que você dá não volta.</li><li><b>Falas especiais:</b> são as que vêm com uma linha em itálico. Ninguém sabe para que servem.</li></ul>
    ${h2('Procurar nas falas')}<div class="filtros"><label class="campo">Palavra<input type="search" id="fq" placeholder="sino, jantar, estrela"></label><output class="conta" id="fn"></output></div><div id="flista"></div>
    ${h2('Quem é quem')}${tab(['Morador', 'O que faz', 'Onde', 'Obelisco'], D.map((m) => [`<a class="it" href="#${m.id}" style="--papel:${m.cor}">${rosto(m).replace('class="rosto"', 'class="rosto" style="background:var(--papel)"')}<span>${m.nome}</span></a>`, m.papel, liga(`lugar-${lugarDe(m.id)}`), m.obelisco]), 'pilha')}
    ${h2('Fala que falta')}<p>Se você ouviu uma destas, tire um print da janela de conversa.</p>${tab(['Morador', 'O que falta'], D.filter((m) => faltaM(m).length).map((m) => [liga(m.id), esc(lista(faltaM(m)))]))}` });
function listaF() { const alvo = $('#flista'); if (!alvo) return; const q = limpo($('#fq').value.trim()); if (q.length < 2) { alvo.innerHTML = ''; $('#fn').textContent = ''; return; } const l = FALAS.filter((f) => limpo(`${f[1]} ${f[2]}`).includes(q)); $('#fn').textContent = `${l.length} ${l.length === 1 ? 'fala' : 'falas'}`; alvo.innerHTML = l.map(([m, t, s]) => `<div class="f"><b class="q">${liga(m.id)}, ${esc(t)}</b><p class="diz">${fala(s)}</p></div>`).join(''); }
const bl = (t, l, extra = '') => (l.length ? `<div class="bloco ${extra}"><h2>${t}</h2>${l.join('')}</div>` : '');
function morador(id) { const m = mora[id], i = D.indexOf(m), f = faltaM(m), lg = lugarDe(id), v = [[D[i - 1], LACOS[i - 1]], [D[i + 1], LACOS[i]]].filter((x) => x[0]), tom = (x) => `--papel:${x.cor}`;
  return { t: m.nome, html: `<article class="livreto" style="--papel:${m.cor};--miolo:${m.miolo};--w:${m.larg}"><header class="frente"><svg class="cena" viewBox="0 0 300 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${CENAS[id]}</svg><img class="inteiro" src="img/morador-${id}.webp" alt="Retrato de ${m.nome}"><div class="quem"><p class="mig"><a href="#moradores">Moradores</a></p><h1 tabindex="-1">${m.nome}</h1><p>${m.papel}</p></div><dl class="onde"><div><dt>Lugar: </dt><dd>${liga(`lugar-${lg}`, m.lugar)}</dd></div><div><dt>Obelisco: </dt><dd>${m.obelisco}</dd></div></dl></header>
    <div class="dentro"><p class="resumo">${m.resumo}</p><div class="fluxo">
      ${bl('Falas especiais', m.reacoes.map(([a, l]) => `<div class="f reacao"><i>${esc(a)}</i><p class="diz">${esc(l)}</p></div>`))}
      ${bl('Assuntos', m.assuntos.map(([q, a]) => `<div class="f"><b class="q">${esc(q)}</b>${a ? `<p class="diz">${esc(a)}</p>` : '<small>Ninguém anotou a resposta ainda.</small>'}</div>`), 'junto')}
      ${bl('Outras falas', m.falas.map((l) => `<div class="f"><p class="diz">${fala(l)}</p></div>`), 'junto')}
      ${bl('Recados com nome', m.especiais.map(([p, t]) => `<div class="f"><a class="para" href="#${p}" style="${tom(mora[p])}">${rosto(mora[p])}<span>Para ${mora[p].nome}</span></a><p class="diz">${esc(t)}</p></div>`), 'junto')}
      ${bl('Recados', m.genericos.map((t) => `<div class="f"><p class="diz">${fala(t)}</p></div>`), 'junto')}
      ${f.length ? `<p class="falta"><b>Falta descobrir:</b> ${esc(lista(f))}.</p>` : ''}</div>
      <div class="elos">${v.map(([x, l]) => `<a href="#${x.id}" style="${tom(x)}">${rosto(x)}<span><b>${x.nome}</b>: ${l}</span></a>`).join('')}</div></div></article>` }; }

// ---------- pessoas da cidade ----------
P.npc = (id) => { const n = N[id]; if (!n) return; if (mora[id]) return morador(id); const lg = lugarDe(id), o = L[lg] ?? L.pedraclara, ms = Q.map((q, i) => [q, i]).filter(([q]) => q.npc === id), ss = S.filter((q) => q.npc === id), dentro = id === 'otilia';
  const itens = (n.loja ?? []).flatMap((i) => (i.startsWith('arma') ? armas(i) : [i]));
  const TEXTOS = { belmiro: `Troca 10 troféus de uma masmorra por 3 da masmorra seguinte, só para cima. Útil para ${liga('guia-fabricar', 'fabricar peças')} de nível maior.`, tome: 'Só conversa: não dá missão nem vende nada.', otilia: `É com ela que ficam a patente, as entregas e as doações. Veja ${liga('guia-contratos')}.`, ilma: `Coloca runa na arma e troca 2 runas de um tipo por 1 de outro. Veja ${liga('guia-runas')}.`, taina: `Coloca runa na arma, igual à Ilma. Veja ${liga('guia-runas')}.`, ceci: `Além das missões finais, faz a ${liga('guia-ascensao', 'ascensão')} de quem chega ao nível 100.` };
  const papel = [n.quests && `Dá as missões ${ms[0][1] + 1} a ${ms.at(-1)[1] + 1} da história`, n.forge && `Usa a ${liga('guia-forja', 'forja')}: melhora, fabrica e desmancha equipamento`, n.market && 'Abre o Mercado, onde os jogadores vendem uns para os outros', n.depot && 'Guarda itens no armazém, que é o mesmo em todas as cidades'].filter(Boolean);
  const corpo = `<p class="lead2">${dentro ? `Mestra da Guilda dos Aventureiros, ${em(lg)}` : `${n.p} ${em(lg)}`}. ${papel.length ? `${papel.join('. ')}.` : ''} ${TEXTOS[id] ?? ''}</p>
    ${ms.length ? h2('Missões') + `<div class="ligs">${ms.map(([q, i]) => lig(`missao-${i + 1}`, `${i + 1}. ${q.t}`)).join('')}${ss.map((q) => lig(`secundaria-${q.id}`, `Secundária: ${q.t}`)).join('')}</div>` : ''}
    ${itens.length ? h2('O que vende') + tab(['Item', ['Nível', 'n'], ['Preço', 'n'], 'O que dá'], itens.map((i) => [it(`item-${i}`), I[i].l, num(I[i].p), [`${resumoItem(I[i])}${I[i].t ? ` (${CLASSE[I[i].t]})` : ''}`, 'tudo']]), 'pilha') : ''}`;
  return { t: n.n, html: folheto({ c: o.c, m: o.m, mig: [['mapas', 'Mapa'], [`lugar-${lg}`, o.n]], t: n.n, sub: n.p, foto: `npc-${id}`, ind: false, fic: ficha([['Função', n.p], ['Cidade', liga(`lugar-${lg}`)], dentro && ['Onde', 'dentro da guilda'], ['Serviços', maiusc(lista(faz(id))) || 'conversa'], ms.length && ['Missões', `${ms[0][1] + 1} a ${ms.at(-1)[1] + 1}`]]), corpo, fim: cats([[`lugar-${lg}`, `Pessoas ${doLugar(lg)}`], n.loja && ['itens', 'Comerciantes'], n.quests && ['missoes', 'Dão missão']]) }) }; };

// ---------- únicos ----------
let filtroU = 'mascote';
const CAMINHO = { guardiao: 'Guardião', berserker: 'Berserker', cacador: 'Caçador', sentinela: 'Sentinela', elementalista: 'Elementalista', arcanista: 'Arcanista', assassino: 'Assassino', ilusionista: 'Ilusionista', sacerdote: 'Sacerdote', inquisidor: 'Inquisidor', botanico: 'Botânico', alquimista: 'Alquimista' };
const efs = (u) => `<ul class="efeitos">${u.f.map((f) => { const [k, v] = f.split(' '); return `<li>${efeito(k, Number(v))}</li>`; }).join('')}</ul>`;
P.unicos = () => naSecao('unicos', { h: 'Itens únicos', sub: '94 no total, nenhum encontrado até 30 de dezembro', ind: false, corpo: `<p class="lead2">De cada um existe só um no jogo inteiro. São 14 peças para cada classe e 10 mascotes, que servem para qualquer uma. Aqui só entra o que o Diário mostra, em Coleções, Únicos. As pistas e as dicas oficiais ficam em ${liga('dicas')}.</p>
  <div class="camadas" role="group" aria-label="Classe">${[['mascote', 'Mascotes'], ...Object.entries(CLASSE)].map(([k, n]) => `<button type="button" class="chip" data-unico="${k}" aria-pressed="${filtroU === k}">${n}</button>`).join('')}</div><div id="ulista"></div>` });
function listaU() { const alvo = $('#ulista'); if (!alvo) return; $$('[data-unico]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.unico === filtroU)); alvo.innerHTML = tab(['Item', ['Nível', 'n'], 'Peça', 'O que faz'], U.filter((u) => (filtroU === 'mascote' ? u.s === 'mascote' : u.t === filtroU)).sort((a, b) => a.l - b.l).map((u) => [it(`unico-${u.id}`), u.l, `${LUGAR[u.s]}${u.way ? `, só ${CAMINHO[u.way]}` : ''}`, [efs(u), 'tudo']]), 'pilha'); }
P.unico = (id) => { const u = U.find((x) => x.id === id); if (!u) return; const s = secao('unicos'), masc = u.s === 'mascote', l = U.filter((x) => (masc ? x.s === 'mascote' : x.t === u.t)).sort((a, b) => a.l - b.l), i = l.indexOf(u), tipo = masc ? 'Mascote único' : `${LUGAR[u.s]} de ${CLASSE[u.t]}`;
  const corpo = `<p class="lead2">${masc ? 'Mascote que serve para qualquer classe' : `Peça só para ${CLASSE[u.t]}${u.way ? `, com um bônus a mais para quem escolheu ${CAMINHO[u.way]}` : ''}`}. Só existe um no jogo inteiro, e até 30 de dezembro ninguém tinha achado.</p>
    ${h2('O que ele faz')}${efs(u)}
    ${h2('Como conseguir')}<p>Ninguém sabe ainda. O jogo só conta duas coisas: não é sorte, e a caça automática nunca achou um. O que já foi dito de oficial está em ${liga('dicas')}.</p>`;
  return { t: u.n, html: folheto({ c: s.c, m: s.m, mig: [['unicos', 'Únicos'], ['unicos', masc ? 'Mascotes' : CLASSE[u.t]]], t: esc(u.n), sub: `${tipo}, nível ${u.l}`, foto: `unico-${id}`, ind: false, fic: ficha([['Tipo', tipo], ['Nível', u.l], u.way && ['Segunda classe', CAMINHO[u.way]], ...Object.keys(ST).filter((k) => u.st[k]).map((k) => [ST[k], u.st[k]]), ['Quantos existem', '1'], ['Dono', 'ninguém']]), corpo, fim: viz(l[i - 1] && [`unico-${l[i - 1].id}`, l[i - 1].n], l[i + 1] && [`unico-${l[i + 1].id}`, l[i + 1].n, 'Próximo']) + cats([['unicos', 'Itens únicos'], ['unicos', masc ? 'Mascotes' : CLASSE[u.t]]]) }) }; };

P.dicas = () => naSecao('dicas', { h: 'Dicas únicas', sub: 'O que é oficial sobre os itens únicos', ind: false, corpo: `${h2('O que o jogo diz')}<ul class="frases">${DI.jogo.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  ${h2('Pistas')}${DI.pistas.map(([x, tipo]) => `<p class="pista"><span class="forca média">${esc(tipo)}</span>${esc(x)}</p>`).join('')}<div class="caras">${D.map((m) => `<a href="#${m.id}" style="--papel:${m.cor}">${rosto(m)}<span>${m.nome}</span></a>`).join('')}</div>
  ${h2('Dicas oficiais')}${DI.oficiais.map((o) => `<section class="oficial"><h3>Dia ${esc(o.dia)}</h3>${o.dicas.map((d) => `<article>${d.foto ? moldura(d.foto) : `<div class="moldura">${sec(d.ic)}</div>`}<div><h4>${esc(d.de)}</h4>${d.linhas.map((x) => `<p>“${esc(x)}”</p>`).join('')}</div></article>`).join('')}</section>`).join('')}`, fim: cats([['unicos', 'Itens únicos'], ['moradores', 'Moradores']]) });

// ---------- busca ----------
const IND = [
  ...SECOES.map((s) => [s.n, 'Aba do site', s.id, sec(s.ic)]), 
  ...Object.keys(L).map((k) => [L[k].n, L[k].cid ? 'Cidade' : `Região, ${L[k].niv}`, `lugar-${k}`]), ...Object.keys(B).map((k) => [B[k].n, `${TIPO[B[k].t]}${B[k].l ? `, nível ${B[k].l}` : ''}`, `bicho-${k}`]), ...Q.map((q, i) => [q.t, `Missão ${i + 1}`, `missao-${i + 1}`]), ...S.map((q) => [q.t, 'Missão secundária', `secundaria-${q.id}`]),
  ...Object.keys(DG).map((k) => [DG[k].n, `Masmorra, nível ${DG[k].l}`, `masmorra-${k}`]), ...D.map((m) => [m.nome, `Morador, ${m.lugar}`, m.id, mini(m.id)]), ...Object.keys(N).filter((k) => !mora[k]).map((k) => [N[k].n, `${N[k].p}, ${L[lugarDe(k)]?.n ?? 'guilda'}`, `npc-${k}`]), ...Object.keys(J.amigos).map((k) => [J.amigos[k].n, 'Mascote', `mascote-${k}`]),
  ...[...SK.grupos.map((g) => [g, precoTxt]), ...SK.outras.grupos.map((g) => [g, () => (g.id === 'acabaram' ? 'já acabou' : g.id === 'conquista' ? 'prêmio' : g.n.split(' ')[0].toLowerCase())])].flatMap(([g, diz]) => aVenda(g).flatMap((x) => [[x.n, `Skin, ${diz(x)}`, `skin-${x.id}`, sec('skins')], ...(x.traz ?? []).map(([n, t]) => [n, `Skin, ${t.split(/,| d[eo]s? /)[0]}, ${x.n}`, `skin-${x.id}`, sec('skins')])])),
  ...Object.keys(G).map((k) => [G[k].n, 'Guia', `guia-${k}`]), ...EV.map((e) => [e.n, 'Evento', `evento-${e.id}`]), ...U.map((u) => [u.n, `Único, nível ${u.l}`, `unico-${u.id}`]), ...Object.keys(I).map((k) => [I[k].n, `Item${I[k].l ? `, nível ${I[k].l}` : ''}`, `item-${k}`]),
].map(([n, s, h, i]) => ({ n, s, h, i, k: limpo(n), w: limpo(n).split(/[^a-z0-9]+/) }));
const procura = (txt) => { const q = limpo(txt.trim()); if (!q) return []; return IND.map((o) => [o, o.k === q ? 0 : o.k.startsWith(q) ? 1 : o.w.some((w) => w.startsWith(q)) ? 2 : o.k.includes(q) ? 3 : 9]).filter((x) => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0].k.length - b[0].k.length).slice(0, 9).map((x) => x[0]); };
const campo = $('#q'), caixa = $('#achados'); let sel = -1;
const mostra = () => { const l = procura(campo.value); sel = l.length ? 0 : -1; caixa.hidden = !campo.value.trim(); campo.setAttribute('aria-expanded', !caixa.hidden); caixa.innerHTML = l.length ? l.map((o, i) => `<a href="#${o.h}" id="a${i}"${i === sel ? ' class="sel"' : ''}>${o.i ?? icoDe(o.h)}<span><b>${esc(o.n)}</b><small>${esc(o.s)}</small></span></a>`).join('') : '<p>Nada com esse nome. Tente só um pedaço da palavra.</p>'; };
const marca = (d) => { const a = $$('a', caixa); if (!a.length) return; a[sel]?.classList.remove('sel'); sel = (sel + d + a.length) % a.length; a[sel].classList.add('sel'); campo.setAttribute('aria-activedescendant', a[sel].id); };
const fecha = () => { caixa.hidden = true; campo.setAttribute('aria-expanded', 'false'); };
$('.busca').insertAdjacentHTML('afterbegin', ico(J.secao.busca));
campo.addEventListener('input', mostra); campo.addEventListener('focus', () => campo.value && mostra());
campo.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); marca(e.key === 'ArrowDown' ? 1 : -1); } else if (e.key === 'Enter') { const a = $$('a', caixa)[Math.max(0, sel)]; if (a && !caixa.hidden) { location.hash = a.getAttribute('href'); campo.value = ''; fecha(); campo.blur(); } } else if (e.key === 'Escape') { fecha(); campo.blur(); } });
document.addEventListener('click', (e) => { if (!e.target.closest('.busca')) fecha(); else if (e.target.closest('.achados a')) { campo.value = ''; fecha(); } });
document.addEventListener('keydown', (e) => { if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) { e.preventDefault(); campo.focus(); } });

// ---------- abrir página ----------
const menu = SECOES.map((s) => `<a href="#${s.id}" data-sec="${s.id}" style="--c:${s.c}">${s.n}</a>`).join('');
$('.menu').innerHTML = menu; $('.tira').innerHTML = `<div class="larg">${menu}</div>`;
const DONO = { lugar: 'mapas', npc: 'mapas', missao: 'missoes', secundaria: 'missoes', bicho: 'bestiario', item: 'itens', masmorra: 'masmorras', evento: 'eventos', mascote: 'mascotes', skin: 'skins', outras: 'skins', unico: 'unicos', guia: 'guias' };
let primeira = true;
function abre() {
  let id = location.hash.slice(1) || 'inicio'; if (id === 'teorias') id = 'dicas'; const i = id.indexOf('-'), tipo = i < 0 ? id : id.slice(0, i), arg = i < 0 ? '' : id.slice(i + 1); let p;
  if (mora[id]) p = morador(id); else if (Object.hasOwn(P, tipo) && (i > 0 ? P[tipo].length : !P[tipo].length)) p = P[tipo](tipo === 'missao' ? Number(arg) : arg);
  p ??= { t: 'Página não encontrada', html: folheto({ c: '#ecd08a', m: '#fcf5e2', t: 'Essa página não existe', sub: 'O link pode ter mudado', corpo: `<p class="lead2">Use a busca lá em cima ou volte para o ${liga('inicio', 'começo do site')}.</p>` }) };
  $('#pagina').innerHTML = p.html; document.title = id === 'inicio' ? 'Fanbase de Valbruma' : `${p.t} | Fanbase de Valbruma`;
  const dona = mora[id] ? 'moradores' : DONO[tipo] ?? id; $$('[data-sec]').forEach((a) => (a.dataset.sec === dona ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  const at = $('.tira [aria-current]'); if (at) $('.tira').scrollLeft = at.offsetLeft - 60;
  listaB(); listaI(); listaU(); resNivel(); ligaVideos();
  if (p.vai) $(`#${p.vai}`)?.scrollIntoView(); else { scrollTo(0, 0); if (!primeira) $('#pagina h1')?.focus({ preventScroll: true }); } primeira = false;
}
addEventListener('hashchange', abre);

// ---------- cliques e campos ----------
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.vai) { const alvo = document.getElementById(b.dataset.vai); alvo.scrollIntoView(); alvo.focus({ preventScroll: true }); }
  if (b.dataset.liga) { const g = $(`[data-camada="${b.dataset.liga}"]`), on = g.hasAttribute('hidden'); g.toggleAttribute('hidden', !on); b.setAttribute('aria-pressed', on); }
  if (b.dataset.ordem) { ordemB = [b.dataset.ordem, ordemB[0] === b.dataset.ordem ? -ordemB[1] : b.dataset.ordem === 'n' || b.dataset.ordem === 'l' ? 1 : -1]; listaB(); $(`[data-ordem="${b.dataset.ordem}"]`)?.focus(); }
  if (b.dataset.unico) { filtroU = b.dataset.unico; listaU(); }
  if ('tela' in b.dataset) { const v = $('video', b); v.dataset.quer = quer(v) ? 'nao' : 'sim'; cuida(v); }
  if (b.dataset.cor) { $$('[data-cor]').forEach((x) => x.setAttribute('aria-pressed', x === b)); const v = $('video', b.closest('.skin')); v.dataset.v = b.dataset.cor; trocaVideo(v); }
  if (b.dataset.classe) mudaClasse(b.dataset.classe);
  if (b.id === 'pausa') { parados = !parados; $$('.tela video').forEach((v) => { delete v.dataset.quer; cuida(v); }); botaoPausa(); }
});
document.addEventListener('submit', (e) => { if (e.target.dataset.form === 'nivel') { e.preventDefault(); guardaNivel($('#nv0').value); location.hash = 'guia-nivel'; } });
document.addEventListener('input', (e) => { const v = e.target.value; ({ bq: () => { filtroB.q = v; if (v && filtroB.t) { filtroB.t = ''; $('#bt').value = ''; } listaB(); }, bt: () => { filtroB.t = v; listaB(); }, br: () => { filtroB.r = v; if (filtroB.t && v) { filtroB.t = ''; $('#bt').value = ''; } listaB(); }, iq: () => { filtroI.q = v; listaI(); }, ic: () => { filtroI.c = v; listaI(); }, itc: () => { filtroI.t = v; listaI(); }, fq: listaF, nv: resNivel })[e.target.id]?.(); });

abre();
}
