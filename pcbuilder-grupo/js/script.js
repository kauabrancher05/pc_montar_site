/* TRABALHO FINAL - WEB DESIGN | PC Builder | JavaScript */

/* ===== 1. TEMA: o site usa somente o modo escuro (definido no CSS) ===== */

/* ===== 2. FORMULÁRIO DE CONTATO ===== */
const form = document.getElementById("form-contato");
if (form) {
  const campoTel = document.getElementById("telefone");

  // Máscara de telefone: (99) 99999-9999
  campoTel.addEventListener("input", () => {
    let n = campoTel.value.replace(/\D/g, "").slice(0, 11);
    if (n.length > 10) n = n.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
    else if (n.length > 6) n = n.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
    else if (n.length > 2) n = n.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
    else if (n.length > 0) n = "(" + n;
    campoTel.value = n;
  });

  const mostrarErro = (id, msg) => { document.getElementById("erro-" + id).textContent = msg; return msg === ""; };

  form.addEventListener("submit", (evento) => {
    evento.preventDefault(); // não recarrega a página
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const tel = campoTel.value.replace(/\D/g, "");
    const msg = form.mensagem.value.trim();

    const resultados = [
      mostrarErro("nome", nome.length >= 3 ? "" : "Informe seu nome (mínimo 3 letras)."),
      mostrarErro("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Informe um e-mail válido."),
      mostrarErro("telefone", tel === "" || tel.length >= 10 ? "" : "Telefone incompleto."),
      mostrarErro("mensagem", msg.length >= 10 ? "" : "Escreva ao menos 10 caracteres."),
    ];
    const retorno = document.getElementById("retorno");
    if (resultados.every(Boolean)) {
      retorno.textContent = "Mensagem enviada com sucesso! Obrigado, " + nome.split(" ")[0] + ".";
      retorno.classList.remove("escondido");
      form.reset();
    } else {
      retorno.classList.add("escondido");
    }
  });
}

/* ===== 3. MONTADOR DE PC 3D (servicos.html) ===== */
const montador = document.getElementById("montador");
if (montador) {
  /* ---------- Dados reais aproximados (medidas em milímetros) ----------
     Placas: ATX 305x244 | mATX 244x244 | Mini-ITX 170x170.
     Placas de vídeo (comprimento x altura x espessura): RTX 4090 FE 304x137x61, 4080 SUPER FE 310x140x61,
     4070 SUPER FE 244x112x40 (fontes: NVIDIA, TechPowerUp). Memória DDR5: 133 mm de comprimento.
     Soquetes: LGA1700 (Intel, 45x37,5 mm) e AM5 (AMD, 40x40 mm). SSD M.2 2280: 80x22 mm. */
  const gabinetes = [
    { id: "mini", nome: "Nebula Mini", preco: 650, dim: [185, 300, 376], ffs: ["ITX"], gpuMax: 330, coolerMax: 130, rad: [240], psuFF: ["SFX"], cor: "#c9d3dc", luz: "#2fb8c8", painel: "vidro", desc: "Compacto de 14 L, só aceita placa Mini-ITX e fonte SFX." },
    { id: "aurora", nome: "Aurora Cube", preco: 900, dim: [240, 400, 400], ffs: ["ITX", "mATX"], gpuMax: 340, coolerMax: 160, rad: [240], psuFF: ["ATX", "SFX"], cor: "#1b1e24", luz: "#ff3b3b", painel: "vidro", desc: "Cubo com faixa vermelha e vidro temperado." },
    { id: "frost", nome: "Frost White", preco: 750, dim: [230, 464, 466], ffs: ["ITX", "mATX", "ATX"], gpuMax: 360, coolerMax: 170, rad: [240, 360], psuFF: ["ATX", "SFX"], cor: "#f1f4f7", luz: "#7a5cff", painel: "vidro", desc: "Torre média branca com iluminação roxa." },
    { id: "mesh", nome: "Stealth Mesh", preco: 600, dim: [220, 450, 450], ffs: ["ITX", "mATX", "ATX"], gpuMax: 355, coolerMax: 165, rad: [240, 360], psuFF: ["ATX", "SFX"], cor: "#2a2e35", luz: "#ffb020", painel: "mesh", desc: "Torre média com frente telada para mais fluxo de ar." },
    { id: "titan", nome: "Titan Full Tower", preco: 1500, dim: [248, 600, 600], ffs: ["ITX", "mATX", "ATX"], gpuMax: 420, coolerMax: 190, rad: [240, 360], psuFF: ["ATX", "SFX"], cor: "#15171c", luz: "#3ddc97", painel: "vidro", desc: "Torre grande, aceita placas e radiadores enormes." },
  ];

  // Preços estimados em R$; score = desempenho (0-100); w = consumo em watts
  const pecas = {
    case: { nome: "Gabinete", itens: gabinetes },
    mb: { nome: "Placa-mãe", itens: [
      { id: "b650i", nome: "B650I Mini-ITX (AM5)", preco: 1400, socket: "AM5", ff: "ITX", slots: 2 },
      { id: "b760i", nome: "B760I Mini-ITX (LGA1700)", preco: 1300, socket: "LGA1700", ff: "ITX", slots: 2 },
      { id: "a620m", nome: "A620M mATX (AM5)", preco: 700, socket: "AM5", ff: "mATX", slots: 4 },
      { id: "b760m", nome: "B760M mATX (LGA1700)", preco: 900, socket: "LGA1700", ff: "mATX", slots: 4 },
      { id: "b650", nome: "B650 ATX (AM5)", preco: 1100, socket: "AM5", ff: "ATX", slots: 4 },
      { id: "z790", nome: "Z790 ATX (LGA1700)", preco: 1700, socket: "LGA1700", ff: "ATX", slots: 4 } ] },
    cpu: { nome: "Processador", itens: [
      { id: "i5", nome: "Intel Core i5-14400F", preco: 1150, score: 62, w: 65, socket: "LGA1700" },
      { id: "r5", nome: "AMD Ryzen 5 7600", preco: 1250, score: 66, w: 65, socket: "AM5" },
      { id: "i7", nome: "Intel Core i7-14700KF", preco: 2450, score: 80, w: 125, socket: "LGA1700" },
      { id: "i9", nome: "Intel Core i9-13900F", preco: 2900, score: 86, w: 65, socket: "LGA1700" },
      { id: "r7", nome: "AMD Ryzen 7 7800X3D", preco: 2800, score: 92, w: 120, socket: "AM5" },
      { id: "i9k", nome: "Intel Core i9-14900K", preco: 3600, score: 95, w: 125, socket: "LGA1700" } ] },
    cooler: { nome: "Refrigeração", itens: [
      { id: "baixo", nome: "Cooler compacto 70 mm", preco: 180, tipo: "ar", alt: 70 },
      { id: "torre", nome: "Cooler torre 157 mm", preco: 320, tipo: "ar", alt: 157 },
      { id: "w240", nome: "Water cooler 240 mm", preco: 550, tipo: "aio", rad: 240 },
      { id: "w360", nome: "Water cooler 360 mm", preco: 800, tipo: "aio", rad: 360 } ] },
    gpu: { nome: "Placa de vídeo", itens: [
      { id: "g4060", nome: "GeForce RTX 4060 8 GB", preco: 2100, score: 52, w: 115, len: 240, alt: 112, esp: 2 },
      { id: "g4060ti", nome: "GeForce RTX 4060 Ti 8 GB", preco: 2800, score: 60, w: 160, len: 242, alt: 112, esp: 2 },
      { id: "g7800", nome: "Radeon RX 7800 XT 16 GB", preco: 3600, score: 72, w: 263, len: 267, alt: 125, esp: 2.5 },
      { id: "g4070s", nome: "GeForce RTX 4070 SUPER 12 GB", preco: 4600, score: 76, w: 220, len: 244, alt: 112, esp: 2 },
      { id: "g4080s", nome: "GeForce RTX 4080 SUPER 16 GB", preco: 7800, score: 92, w: 320, len: 310, alt: 140, esp: 3 },
      { id: "g4090", nome: "GeForce RTX 4090 24 GB (custom)", preco: 15000, score: 100, w: 450, len: 336, alt: 150, esp: 3.5 } ] },
    ram: { nome: "Memória RAM", itens: [
      { id: "r16", nome: "16 GB (2x8) DDR5", preco: 450, gb: 16, sticks: 2 },
      { id: "r32", nome: "32 GB (2x16) DDR5", preco: 800, gb: 32, sticks: 2 },
      { id: "r64", nome: "64 GB (4x16) DDR5", preco: 1600, gb: 64, sticks: 4 } ] },
    ssd: { nome: "Armazenamento", itens: [
      { id: "s500", nome: "SSD M.2 500 GB", preco: 280 },
      { id: "s1", nome: "SSD M.2 1 TB", preco: 450 },
      { id: "s2", nome: "SSD M.2 2 TB", preco: 800 },
      { id: "s4", nome: "SSD M.2 4 TB", preco: 1700 } ] },
    psu: { nome: "Fonte", itens: [
      { id: "sfx750", nome: "Fonte SFX 750 W Gold", preco: 850, watts: 750, ff: "SFX" },
      { id: "p650", nome: "Fonte ATX 650 W Bronze", preco: 450, watts: 650, ff: "ATX" },
      { id: "p750", nome: "Fonte ATX 750 W Gold", preco: 600, watts: 750, ff: "ATX" },
      { id: "p850", nome: "Fonte ATX 850 W Gold", preco: 800, watts: 850, ff: "ATX" },
      { id: "p1000", nome: "Fonte ATX 1000 W Platinum", preco: 1100, watts: 1000, ff: "ATX" } ] },
  };

  const jogos = [
    { nome: "Cyberpunk 2077 (Ultra)", peso: 0.25, mult: 1.03, max: 240 },
    { nome: "Fortnite (Épico)", peso: 0.35, mult: 1.9, max: 240 },
    { nome: "GTA V", peso: 0.4, mult: 2.3, max: 187 },
    { nome: "Counter-Strike 2", peso: 0.6, mult: 3.4, max: 400 },
    { nome: "Valorant", peso: 0.6, mult: 4.2, max: 500 },
    { nome: "Elden Ring", peso: 0.3, mult: 0.66, max: 60 },
  ];
  const presets = {
    entrada: { case: "mesh", mb: "b760m", cpu: "i5", cooler: "torre", gpu: "g4060", ram: "r16", ssd: "s500", psu: "p650" },
    medio: { case: "aurora", mb: "a620m", cpu: "r5", cooler: "w240", gpu: "g4070s", ram: "r32", ssd: "s1", psu: "p750" },
    extremo: { case: "titan", mb: "z790", cpu: "i9k", cooler: "w360", gpu: "g4090", ram: "r64", ssd: "s4", psu: "p1000" },
  };
  const ordemMontagem = ["case", "psu", "mb", "cpu", "cooler", "ram", "ssd", "gpu"]; // ordem real de montagem

  let escolha = {};
  let categoria = "case";
  const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  const pegar = (cat, e) => pecas[cat].itens.find((i) => i.id === e[cat]);
  const obter = (cat) => pegar(cat, escolha);

  /* ---------- Estimativa de FPS (usada no painel e nas configurações prontas) ---------- */
  const estimarFps = (j, cpu, gpu, ram) => {
    const fatorRam = !ram ? 0.8 : ram.gb >= 32 ? 1 : 0.92;
    return Math.min(j.max, Math.round((gpu.score * (1 - j.peso) + cpu.score * j.peso) * j.mult * fatorRam));
  };
  const perfis = [
    { id: "entrada", nome: "Baixo orçamento", desc: "Boa para jogar em Full HD com o melhor custo-benefício." },
    { id: "medio", nome: "Médio orçamento", desc: "Equilíbrio entre preço e desempenho, com folga para jogos pesados." },
    { id: "extremo", nome: "Alto orçamento", desc: "Sem concessões: desempenho máximo em qualquer jogo." },
  ];

  /* ---------- Compatibilidade ---------- */
  function problemas(e) {
    const r = [], k = pegar("case", e), mb = pegar("mb", e), cpu = pegar("cpu", e), gpu = pegar("gpu", e),
      cl = pegar("cooler", e), ps = pegar("psu", e), ram = pegar("ram", e);
    if (cpu && mb && cpu.socket !== mb.socket) r.push({ c: ["cpu", "mb"], m: `Soquete incompatível: o processador usa ${cpu.socket} e a placa usa ${mb.socket}.` });
    if (ram && mb && ram.sticks > mb.slots) r.push({ c: ["ram", "mb"], m: `A placa tem só ${mb.slots} slots de memória.` });
    if (mb && k && !k.ffs.includes(mb.ff)) r.push({ c: ["mb", "case"], m: `Placa ${mb.ff} não cabe neste gabinete (aceita ${k.ffs.join(", ")}).` });
    if (gpu && k && gpu.len > k.gpuMax) r.push({ c: ["gpu", "case"], m: `Placa de ${gpu.len} mm não cabe (máx. ${k.gpuMax} mm).` });
    if (cl && k && cl.tipo === "ar" && cl.alt > k.coolerMax) r.push({ c: ["cooler", "case"], m: `Cooler de ${cl.alt} mm não cabe (máx. ${k.coolerMax} mm).` });
    if (cl && k && cl.tipo === "aio" && !k.rad.includes(cl.rad)) r.push({ c: ["cooler", "case"], m: `Gabinete não aceita radiador de ${cl.rad} mm.` });
    if (ps && k && !k.psuFF.includes(ps.ff)) r.push({ c: ["psu", "case"], m: `Gabinete aceita fonte ${k.psuFF.join("/")}, não ${ps.ff}.` });
    return r;
  }
  const motivo = (cat, item) => { const p = problemas({ ...escolha, [cat]: item.id }).find((x) => x.c.includes(cat)); return p ? p.m : ""; };

  /* ---------- Desenho 3D (CSS 3D transforms, 1 px = 1 mm) ---------- */
  // Bloco com 6 faces: w = largura (eixo x), h = altura (y), d = profundidade (z); x, y, z = centro
  function cubo(o) {
    const { w, h, d } = o, cont = o.c || {}, cores = o.cores || {};
    const e = document.createElement("div");
    e.className = "cubo " + (o.cls || "");
    e.style.cssText = `left:${-w / 2}px;top:${-h / 2}px;width:${w}px;height:${h}px;transform:translate3d(${o.x}px,${o.y}px,${o.z}px);--luz:${o.luz || "#2fb8c8"};--base:${o.base || "#333"}`;
    e.dataset.b = [o.x, o.y, o.z, w, h, d].join();
    const faces = {
      fr: [w, h, 0, 0, `translateZ(${d / 2}px)`], bk: [w, h, 0, 0, `rotateY(180deg) translateZ(${d / 2}px)`],
      lf: [d, h, (w - d) / 2, 0, `rotateY(-90deg) translateZ(${w / 2}px)`], rt: [d, h, (w - d) / 2, 0, `rotateY(90deg) translateZ(${w / 2}px)`],
      tp: [w, d, 0, (h - d) / 2, `rotateX(90deg) translateZ(${h / 2}px)`], bt: [w, d, 0, (h - d) / 2, `rotateX(-90deg) translateZ(${h / 2}px)`],
    };
    e.innerHTML = Object.keys(faces).map((k) => {
      const [fw, fh, fl, ft, tr] = faces[k];
      return `<div class="f ${k}" style="width:${fw}px;height:${fh}px;left:${fl}px;top:${ft}px;background:${cores[k] || o.cor};transform:${tr}">${cont[k] || ""}</div>`;
    }).join("");
    return e;
  }
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const metal = "linear-gradient(135deg,#c9d0d8,#8b95a1 55%,#b7bfc8)";
  const aletas = "repeating-linear-gradient(90deg,#7e8894 0 2px,#c4cbd3 2px 4px)";
  const fan = "<i class='fan'></i>";
  const ventilas = (n) => `<div class="ventrow">${fan.repeat(n)}</div>`;

  const placas = { ATX: [305, 244], mATX: [244, 244], ITX: [170, 170] };
  const vPcie = { ATX: 0.6, mATX: 0.62, ITX: 0.88 }; // posição vertical do slot da placa de vídeo
  function geom(c, mb) {
    const [W, H, D] = c ? c.dim : [230, 464, 466], ff = mb ? mb.ff : "ATX", [L, Hb] = placas[ff];
    return { W, H, D, ff, L, Hb, luz: c ? c.luz : "#2fb8c8", xS: W / 2 - 25, yTop: -H / 2 + (H < 350 ? 14 : H < 500 ? 40 : 90), zB: -D / 2 + 22,
      uCpu: 0.38 * L, vCpu: 0.34 * Hb, uRam: L * (ff === "ITX" ? 0.66 : 0.6), vRam: (ff === "ITX" ? 2 : 0.05 * Hb) + 66.5,
      vGpu: vPcie[ff] * Hb, fit: 400 / Math.max(H, D * 0.9 + W * 0.3) };
  }
  // posiciona um bloco sobre a placa-mãe: o = distância da placa, u = posição em profundidade, v = posição vertical
  const sobre = (g, o) => cubo({ ...o, x: g.xS - (o.o || 0) - o.w / 2, y: g.yTop + o.v, z: g.zB + o.u, luz: o.luz || g.luz });

  const dCase = (c, g) => {
    const sombra = document.createElement("div");
    sombra.className = "sombra";
    sombra.style.cssText = `width:${g.W * 1.8}px;height:${g.D * 1.6}px;left:${-g.W * 0.9}px;top:${-g.D * 0.8}px;transform:translate3d(0,${g.H / 2 + 16}px,0) rotateX(90deg)`;
    // gabinete: moldura sólida + painéis levemente translúcidos + vidro lateral para as peças ficarem visíveis
    const l = [sombra, cubo({ w: g.W, h: g.H, d: g.D, x: 0, y: 0, z: 0, cor: rgba("#0b0e12", 0.5), luz: g.luz, base: c.cor, cls: "corpo",
      cores: { fr: rgba(c.cor, 0.55), tp: rgba(c.cor, 0.5), lf: "rgba(140,190,215,0.1)" },
      c: { fr: (c.painel === "mesh" ? "<i class='malha'></i>" : "") + "<i class='led'></i>", tp: "" } })];
    // painel superior com botão de energia e pés de borracha
    l.push(cubo({ w: 110, h: 10, d: 34, x: 0, y: -g.H / 2 - 5, z: g.D / 2 - 45, cor: "#0c0f13", luz: g.luz, c: { tp: "<i class='botao'></i>" } }));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => l.push(cubo({ w: 26, h: 16, d: 26, x: sx * (g.W / 2 - 30), y: g.H / 2 + 8, z: sz * (g.D / 2 - 40), cor: "#0c0f13" })));
    const nf = g.W < 200 ? 2 : 3;
    for (let i = 0; i < nf; i++) l.push(cubo({ w: 120, h: 120, d: 25, x: 0, y: g.H / 2 - 70 - i * 122, z: g.D / 2 - 20, cor: "#0e1116", luz: g.luz, c: { fr: fan, bk: fan } }));
    if (g.W >= 200) l.push(cubo({ w: 120, h: 120, d: 25, x: g.xS - 114, y: g.yTop + 70, z: -g.D / 2 + 16, cor: "#0e1116", luz: g.luz, c: { fr: fan, bk: fan } }));
    return l;
  };
  const dMb = (p, g) => {
    const l = [cubo({ w: 1.6, h: g.Hb, d: g.L, x: g.xS + 0.8, y: g.yTop + g.Hb / 2, z: g.zB + g.L / 2, cor: "#10161d", luz: g.luz,
        cores: { lf: "linear-gradient(#18222d,#0d1218)" }, c: { lf: "<i class='trilha'></i>" } }),
      sobre(g, { w: 3, h: 56, d: 50, u: g.uCpu, v: g.vCpu, cor: "#0a0c0f" }), // soquete
      sobre(g, { w: 26, h: 0.25 * g.Hb, d: 0.16 * g.L, u: 0.16 * g.L, v: 0.18 * g.Hb + 8, cor: "#3a4350", cores: { lf: metal, tp: metal, fr: metal } }), // dissipador VRM
      sobre(g, { w: 44, h: 158, d: 14, u: -9, v: 85, cor: "#15191f", cores: { lf: "linear-gradient(#2a313a,#12161b)" } }), // painel traseiro (I/O)
      sobre(g, { w: 11, h: 7, d: 89, u: 49.5, v: g.vGpu + 3.5, cor: "#0a0c0f" })]; // slot PCIe x16
    if (g.ff !== "ITX") l.push(sobre(g, { w: 14, h: 40, d: 40, u: 0.72 * g.L, v: 0.84 * g.Hb, cor: "#3a4350", cores: { lf: metal, tp: metal, fr: metal } })); // chipset
    for (let i = 0; i < (g.ff === "ITX" ? 2 : 4); i++) l.push(sobre(g, { w: 8, h: 133, d: 6.5, u: g.uRam + i * 8.5, v: g.vRam, cor: "#242b33" })); // slots de memória
    return l;
  };
  const dCpu = (c, g) => {
    const intel = /^i/.test(c.id), d = intel ? 37.5 : 40, h = intel ? 45 : 40;
    return [sobre(g, { o: 3, w: 4, h, d, u: g.uCpu, v: g.vCpu, cor: "#b9c0c9", cores: { lf: metal, fr: metal, tp: metal },
      c: { lf: `<span class="chip" style="color:${intel ? "#1b4fa8" : "#c2560a"}">${intel ? "INTEL" : "RYZEN"}<br>${c.nome.split(" ").pop()}</span>` } })];
  };
  const dCooler = (c, g) => {
    const base = sobre(g, { o: 7, w: 4, h: 56, d: 52, u: g.uCpu, v: g.vCpu, cor: "#b87333", cores: { lf: "linear-gradient(135deg,#d99a5b,#8f5522)" } });
    if (c.tipo === "ar" && c.alt < 100)
      return [base, sobre(g, { o: 11, w: c.alt - 11, h: 92, d: 92, u: g.uCpu, v: g.vCpu, cor: "#1a1f26", cores: { fr: aletas, bk: aletas, tp: aletas, bt: aletas }, c: { lf: fan } })];
    if (c.tipo === "ar")
      return [base, sobre(g, { o: 11, w: c.alt - 11, h: 125, d: 60, u: g.uCpu, v: g.vCpu, cor: "#aab3bd", cores: { lf: aletas, fr: aletas, bk: aletas, tp: aletas, bt: aletas } }),
        sobre(g, { o: 14, w: c.alt - 26, h: 120, d: 25, u: g.uCpu + 42.5, v: g.vCpu, cor: "#12161b", c: { fr: fan, bk: fan } })];
    const rl = c.rad === 360 ? 397 : 277, n = c.rad / 120, rx = g.xS - 90, ry = -g.H / 2 + 22.5, rz = -g.D / 2 + 34 + rl / 2, cz = g.zB + g.uCpu;
    const y1 = -g.H / 2 + 61, y2 = g.yTop + g.vCpu - 31;
    const l = [sobre(g, { o: 7, w: 50, h: 62, d: 62, u: g.uCpu, v: g.vCpu, cor: "#0b0e12", c: { lf: "<i class='fan pump'></i>" } }),
      cubo({ w: 120, h: 27, d: rl, x: rx, y: ry, z: rz, cor: "#aeb7c1", cores: { lf: aletas, tp: aletas, fr: aletas, bk: aletas } }),
      cubo({ w: 120, h: 25, d: rl, x: rx, y: ry + 26, z: rz, cor: "#12161b", luz: g.luz, cores: { lf: `repeating-linear-gradient(90deg,#12161b 0 ${rl / n - 3}px,${g.luz} ${rl / n - 3}px ${rl / n}px)` } })];
    [-18, 18].forEach((k) => l.push(cubo({ w: 14, h: Math.max(8, y2 - y1), d: 14, x: g.xS - 45, y: (y1 + y2) / 2, z: cz + k, cor: "#1d2127" })));
    return l;
  };
  const dRam = (c, g) => {
    const idx = c.sticks === 4 ? [0, 1, 2, 3] : g.ff === "ITX" ? [0, 1] : [1, 3], l = [];
    idx.forEach((i) => l.push(sobre(g, { w: 42, h: 133, d: 8, u: g.uRam + i * 8.5, v: g.vRam, cor: "#1c2128", cores: { tp: g.luz, fr: "linear-gradient(#2c343e,#12161b)", lf: "linear-gradient(#2c343e,#12161b)" },
      c: { fr: `<span class="rot">${c.gb / c.sticks} GB<br>DDR5</span>` } })));
    return l;
  };
  const dSsd = (c, g) => [sobre(g, { w: 9, h: 24, d: 82, u: 0.48 * g.L, v: 0.52 * g.Hb, cor: "#202733", cores: { lf: "linear-gradient(#323c4a,#171c24)" },
    c: { lf: `<span class="rot">NVMe ${c.nome.match(/\d+ [GT]B/)[0]}</span>` } })];
  const dGpu = (c, g) => {
    const th = c.esp * 20, cor = /Radeon/.test(c.nome) ? "#ff3b3b" : "#76b900", n = c.len > 300 ? 3 : 2;
    return [sobre(g, { o: 11, w: c.alt, h: th, d: c.len, u: -4 + c.len / 2, v: g.vGpu - 2 + th / 2, cor: "#0d1015", luz: cor,
      cores: { lf: `linear-gradient(#2a313a,#0b0d11 70%,${cor} 70% 76%,#0b0d11 76%)`, tp: `linear-gradient(90deg,#171c23,#222a33)`, fr: "linear-gradient(#222a33,#0b0d11)" },
      c: { lf: `<span class="rot marca">${c.nome.replace(/ \d+ GB.*/, "").toUpperCase()}</span>`, bt: ventilas(n) } })];
  };
  const dPsu = (c, g) => {
    const sfx = c.ff === "SFX", w = sfx ? 125 : 150, h = sfx ? 63.5 : 86, d = sfx ? 100 : 160;
    return [cubo({ w, h, d, x: 0, y: g.H / 2 - 8 - h / 2, z: -g.D / 2 + 6 + d / 2, cor: "#101419", luz: g.luz,
      cores: { lf: "linear-gradient(#262d36,#0e1116)" }, c: { lf: `<span class="rot">${c.watts} W<br>80 PLUS</span>` } })];
  };

  const camadas = [["case", "case", dCase], ["mb", "mb", dMb], ["psu", "psu", dPsu], ["cpu", "cpu", dCpu], ["cooler", "cooler", dCooler], ["ram", "ram", dRam], ["ssd", "ssd", dSsd], ["gpu", "gpu", dGpu]];
  // direção de onde cada peça entra (e para onde sai): [x, y, z] em mm
  const dir = { case: [0, -320, 0], psu: [0, 0, -340], mb: [-320, 0, 0], cpu: [-240, -50, 0], cooler: [-300, -100, 0], ram: [-240, -160, 0], ssd: [-200, 0, 70], gpu: [-340, 60, 40] };

  const miniatura = (c) => {
    const g = geom(c, null);
    return `<div class="mini3d"><div class="mundo" style="--rx:-18deg;--ry:38deg;--esc:${(125 / Math.max(g.H, g.D * 0.9 + g.W * 0.3)).toFixed(3)}">` +
      dCase(c, g).map((e) => e.outerHTML).join("") + "</div></div>";
  };

  let rx = -18, ry = 38, zoom = 1, cheio = false, auto = false;
  const mundoEl = () => document.getElementById("mundo");
  const aplicar = () => { const m = mundoEl(); m.style.setProperty("--rx", rx + "deg"); m.style.setProperty("--ry", ry + "deg"); m.style.setProperty("--zoom", zoom); };

  function iniciarPalco() {
    const palco = document.getElementById("palco");
    palco.innerHTML = `<div class="barra-3d">
        <button type="button" data-z="0.8" title="Diminuir zoom" aria-label="Diminuir zoom">-</button>
        <button type="button" data-z="1.25" title="Aumentar zoom" aria-label="Aumentar zoom">+</button>
        <button type="button" id="bt-auto">Girar sozinho</button>
        <button type="button" id="bt-refazer">Ver montagem</button>
        <button type="button" id="bt-cheio">Tela cheia</button></div>
      <div class="cena"><div class="mundo" id="mundo"><div class="peca" id="slot-vazio"></div>` +
      camadas.map((c) => `<div class="peca" id="slot-${c[0]}"></div>`).join("") + `</div></div>
      <p class="dica">Arraste para girar. No modo tela cheia, use a roda do mouse para dar zoom. Duplo clique centraliza.</p>`;
    document.getElementById("slot-vazio").appendChild(cubo({ w: 230, h: 464, d: 466, x: 0, y: 0, z: 0, cor: "transparent", cls: "vazio", c: { lf: "<span class='rot'>PC vazio</span>" } }));
    aplicar();

    const cena = palco.querySelector(".cena"), mundo = mundoEl();
    let x0, y0, ativo = false;
    cena.addEventListener("pointerdown", (e) => { ativo = true; x0 = e.clientX; y0 = e.clientY; mundo.classList.add("arrastando"); cena.setPointerCapture(e.pointerId); });
    cena.addEventListener("pointermove", (e) => {
      if (!ativo) return;
      ry += (e.clientX - x0) * 0.5; rx = Math.max(-60, Math.min(25, rx - (e.clientY - y0) * 0.3));
      x0 = e.clientX; y0 = e.clientY; aplicar();
    });
    const soltar = () => { ativo = false; mundo.classList.remove("arrastando"); };
    cena.addEventListener("pointerup", soltar);
    cena.addEventListener("pointercancel", soltar);
    cena.addEventListener("dblclick", () => { rx = -18; ry = 38; zoom = 1; aplicar(); });
    cena.addEventListener("wheel", (e) => { if (!cheio) return; e.preventDefault(); zoom = Math.max(0.4, Math.min(3.5, zoom * (e.deltaY < 0 ? 1.1 : 0.9))); aplicar(); }, { passive: false });
    palco.querySelectorAll("[data-z]").forEach((b) => b.addEventListener("click", () => { zoom = Math.max(0.4, Math.min(3.5, zoom * parseFloat(b.dataset.z))); aplicar(); }));

    const girar = () => { if (auto) { ry += 0.35; aplicar(); requestAnimationFrame(girar); } };
    document.getElementById("bt-auto").addEventListener("click", (e) => { auto = !auto; e.target.classList.toggle("ligado", auto); if (auto) girar(); });
    document.getElementById("bt-refazer").addEventListener("click", () => {
      camadas.forEach(([slot]) => { const el = document.getElementById("slot-" + slot); el.dataset.chave = ""; el.innerHTML = ""; });
      atualizarPalco("todas");
    });
    const alternarCheio = (v) => { cheio = v; palco.classList.toggle("cheio", cheio); document.body.classList.toggle("sem-rolagem", cheio); document.getElementById("bt-cheio").textContent = cheio ? "Fechar" : "Tela cheia"; if (!cheio) zoom = 1; aplicar(); };
    document.getElementById("bt-cheio").addEventListener("click", () => alternarCheio(!cheio));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && cheio) alternarCheio(false); });
    window.abrirPreview = () => { rx = -18; ry = 38; alternarCheio(true); if (!auto) document.getElementById("bt-auto").click(); };
  }

  function atualizarPalco(mudou) {
    const c = obter("case"), mb = obter("mb"), g = geom(c, mb);
    mundoEl().style.setProperty("--esc", g.fit);
    camadas.forEach(([slot, cat, fn]) => {
      const el = document.getElementById("slot-" + slot);
      const item = obter(cat);
      const chave = item ? [item.id, escolha.case || "", escolha.mb || ""].join("|") : "";
      if (el.dataset.chave === chave) return;
      el.dataset.chave = chave;
      const anima = mudou === "todas" || mudou === cat;
      let tinha = 0;
      el.querySelectorAll(":scope > .peca:not(.sai)").forEach((a) => {
        tinha++;
        if (!anima) { a.remove(); return; }
        a.classList.add("sai");
        setTimeout(() => a.remove(), 700);
      });
      if (item) {
        const n = document.createElement("div");
        n.className = "peca";
        const v = dir[cat];
        n.style.setProperty("--dx", v[0] + "px"); n.style.setProperty("--dy", v[1] + "px"); n.style.setProperty("--dz", v[2] + "px");
        n.style.setProperty("--atraso", mudou === "todas" ? ordemMontagem.indexOf(cat) * 0.8 + "s" : tinha && anima ? "0.5s" : "0s");
        fn(item, g).forEach((e) => n.appendChild(e));
        if (anima) n.classList.add("entra");
        el.appendChild(n);
      }
    });
    document.getElementById("slot-vazio").classList.toggle("oculto", !!escolha.case);
  }

  /* ---------- Interface ---------- */
  function alternar(cat, id) { if (escolha[cat] === id) delete escolha[cat]; else escolha[cat] = id; desenhar(cat); }

  function desenharCategorias() {
    const nav = document.getElementById("categorias");
    nav.innerHTML = "";
    Object.keys(pecas).forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cat-btn" + (cat === categoria ? " ativo" : "");
      b.innerHTML = pecas[cat].nome + "<small>" + (obter(cat) ? obter(cat).nome : "Nenhuma peça") + "</small>";
      b.addEventListener("click", () => { categoria = cat; desenhar(); });
      nav.appendChild(b);
    });
  }

  function medidas(cat, i) {
    if (cat === "gpu") return `${i.len} x ${i.alt} x ${i.esp * 20} mm`;
    if (cat === "mb") return i.ff + " | " + i.socket;
    if (cat === "cpu") return i.socket;
    if (cat === "cooler") return i.tipo === "ar" ? "altura " + i.alt + " mm" : "radiador " + i.rad + " mm";
    if (cat === "psu") return i.ff;
    return "";
  }

  function desenharOpcoes() {
    const area = document.getElementById("opcoes");
    document.getElementById("titulo-categoria").textContent = pecas[categoria].nome;
    area.innerHTML = "";
    const atual = obter(categoria) ? obter(categoria).preco : 0;
    pecas[categoria].itens.forEach((item) => {
      const b = document.createElement("button");
      b.type = "button";
      const sel = item.id === escolha[categoria], mot = sel ? "" : motivo(categoria, item);
      b.className = "opcao" + (sel ? " escolhida" : "") + (mot ? " incompativel" : "");
      b.disabled = !!mot;
      const dif = item.preco - atual;
      const nota = sel ? "no PC (clique p/ remover)" : !atual ? "adicionar" : (dif > 0 ? "+" : "-") + reais(Math.abs(dif));
      b.innerHTML = (categoria === "case" ? "<span class='miniatura'>" + miniatura(item) + "</span>" : "") +
        "<strong>" + item.nome + "</strong><small class='medida'>" + (categoria === "case" ? item.dim.join(" x ") + " mm" : medidas(categoria, item)) + "</small><span>" + reais(item.preco) +
        "</span><br><span class='delta'>" + nota + "</span>" + (mot ? "<small class='motivo'>" + mot + "</small>" : "");
      b.addEventListener("click", () => alternar(categoria, item.id));
      area.appendChild(b);
    });
  }

  function desenharConfigs() {
    const lista = document.getElementById("lista-configs");
    if (!lista) return;
    lista.innerHTML = "";
    perfis.forEach((p) => {
      const e = presets[p.id], cats = Object.keys(pecas), itens = cats.map((c) => pegar(c, e));
      const total = itens.reduce((t, i) => t + i.preco, 0);
      const cpu = pegar("cpu", e), gpu = pegar("gpu", e), ram = pegar("ram", e);
      const card = document.createElement("article");
      card.className = "config";
      card.innerHTML = "<h3>" + p.nome + "</h3><p class='resumo'>" + p.desc + "</p>" +
        "<p class='faixa-label'>Faixa de preço</p><div class='preco'>" + reais(total * 0.92) + " a " + reais(total * 1.08) + "</div>" +
        "<ul class='pecas-lista'>" + cats.map((c, i) => "<li><span>" + pecas[c].nome + "</span>" + itens[i].nome + "</li>").join("") + "</ul>" +
        "<h4>FPS estimado nos jogos</h4>" +
        jogos.map((j) => {
          const fps = estimarFps(j, cpu, gpu, ram);
          return "<div class='jogo'><div class='jogo-topo'><span>" + j.nome + "</span><strong>" + fps + " FPS</strong></div>" +
            "<div class='barra'><span style='width:" + Math.min(100, (fps / Math.min(j.max, 240)) * 100) + "%'></span></div></div>";
        }).join("");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.dataset.preset = p.id;
      b.textContent = "Carregar no montador";
      card.appendChild(b);
      lista.appendChild(card);
    });
  }

  function desenharResultado() {
    const cats = Object.keys(pecas), escolhidas = cats.filter((c) => obter(c));
    const total = escolhidas.reduce((s, c) => s + obter(c).preco, 0);
    document.getElementById("faixa-preco").textContent = total ? reais(total * 0.92) + " a " + reais(total * 1.08) : "R$ 0";
    const cpu = obter("cpu"), gpu = obter("gpu"), ram = obter("ram"), psu = obter("psu"), cl = obter("cooler");
    const pronto = cpu && gpu;
    const lista = document.getElementById("lista-fps");
    lista.innerHTML = "";
    jogos.forEach((j) => {
      const fps = pronto ? estimarFps(j, cpu, gpu, ram) : 0;
      const div = document.createElement("div");
      div.className = "jogo";
      div.innerHTML = "<div class='jogo-topo'><span>" + j.nome + "</span><strong>" + (pronto ? fps + " FPS" : "--") + "</strong></div>" +
        "<div class='barra'><span style='width:" + Math.min(100, (fps / Math.min(j.max, 240)) * 100) + "%'></span></div>";
      lista.appendChild(div);
    });
    const avisos = [];
    if (pronto && psu && psu.watts < (cpu.w + gpu.w + 100) * 1.2) avisos.push("Fonte abaixo do recomendado (mínimo " + Math.ceil((cpu.w + gpu.w + 100) * 1.2 / 50) * 50 + " W).");
    if (cpu && cl && cl.id === "baixo" && cpu.w >= 120) avisos.push("O cooler compacto pode superaquecer este processador.");
    const aviso = document.getElementById("aviso-fonte");
    aviso.classList.toggle("escondido", !avisos.length);
    aviso.textContent = avisos.join(" ");
    document.getElementById("completo").classList.toggle("escondido", escolhidas.length < cats.length);
    document.getElementById("resumo").textContent = (pronto ? "" : "Escolha processador e placa de vídeo para ver o FPS. ") +
      escolhidas.length + " de " + cats.length + " peças. Peças incompatíveis ficam bloqueadas, com o motivo. Preço com ±8%.";
  }

  function desenhar(mudou) { desenharCategorias(); desenharOpcoes(); desenharResultado(); atualizarPalco(mudou); }

  desenharConfigs();
  document.querySelectorAll("[data-preset]").forEach((b) =>
    b.addEventListener("click", () => { escolha = { ...presets[b.dataset.preset] }; desenhar("todas"); montador.scrollIntoView(); }));
  document.getElementById("limpar").addEventListener("click", () => { escolha = {}; categoria = "case"; desenhar("todas"); });
  document.getElementById("bt-preview").addEventListener("click", () => window.abrirPreview());

  iniciarPalco();
  desenhar();
}
