// Cardápio Digital – Da Juh Bolos e Doces
// Itens e preços do cardápio (PDF). Usado pela página do cliente, pelo sistema e pelo servidor.
// Para mudar um preço ou sabor, altere aqui (o servidor recalcula tudo com estes valores).

export const WHATSAPP_JULIANA = "5521983965412"; // 55 + DDD + número, só dígitos

export const CARDAPIO = {
  bolo: {
    tamanhos: [
      { id: "8", nome: "8 fatias", tradicional: 50 },
      { id: "15", nome: "15/18 fatias", tradicional: 120 },
      { id: "22", nome: "22/25 fatias", tradicional: 170 },
      { id: "28", nome: "28 fatias", tradicional: 190 },
      { id: "35", nome: "35 fatias", tradicional: 230 },
      { id: "40", nome: "40 fatias", tradicional: 265 },
      { id: "50", nome: "50 fatias", tradicional: 330 },
      { id: "60", nome: "60 fatias", tradicional: 398 },
      { id: "100", nome: "100 fatias", tradicional: 600 },
    ],
    recheiosTradicionais: ["Brigadeiro", "Ninho", "Beijinho de côco", "Doce de leite", "Amendoim", "Prestígio", "Doce de leite com côco", "Brigadeiro de morango", "Mousse de chocolate"],
    recheiosEspeciais: ["Ninho com nutella", "Ninho com geleia de morango", "Ninho com morango (fruta)", "Doce de leite com ameixa", "Brigadeiro com crocante", "Oreo", "Doce de leite com gotas de chocolate", "Côco queimado", "Brigadeiro com morango", "Brigadeiro de maracujá", "Torta de limão", "Creme belga com abacaxi"],
    massas: ["Branca", "Chocolate"],
  },
  doces: {
    tradicional: {
      nome: "Doces tradicionais",
      sabores: ["Brigadeiro", "Beijinho", "Ninho", "Casadinho", "Cajuzinho", "Queijo", "Amendoim", "Moranguinho", "2 amores (ninho/morango)"],
      pacotes: [{ qtd: 25, sabores: 1, preco: 35 }, { qtd: 50, sabores: 2, preco: 70 }, { qtd: 100, sabores: 4, preco: 140 }],
    },
    gourmet: {
      nome: "Doces gourmet",
      sabores: ["Brigadeiro ao leite", "Meio amargo", "Morango com nutella", "Ninho com nutella", "Ninho com morango", "Oreo", "Ferrero", "Churros com doce de leite", "Romeu e Julieta", "Côco queimado", "Côco especial", "Kit kat"],
      pacotes: [{ qtd: 25, sabores: 1, preco: 45 }, { qtd: 50, sabores: 2, preco: 90 }, { qtd: 100, sabores: 4, preco: 180 }],
    },
  },
  // Itens vendidos por unidade
  unidades: [
    { id: "brownie-dl", cat: "Brownie", nome: "Brownie de doce de leite", preco: 4.5 },
    { id: "brownie-brig", cat: "Brownie", nome: "Brownie de brigadeiro", preco: 4.5 },
    { id: "brownie-ninho", cat: "Brownie", nome: "Brownie de ninho", preco: 4.5 },
    { id: "brownie-nn", cat: "Brownie", nome: "Brownie de ninho com Nutella", preco: 5.5 },
    { id: "cup-p-brig", cat: "Cupcake", nome: "Cupcake pequeno – brigadeiro", preco: 3.5 },
    { id: "cup-p-dl", cat: "Cupcake", nome: "Cupcake pequeno – doce de leite", preco: 3.5 },
    { id: "cup-p-mor", cat: "Cupcake", nome: "Cupcake pequeno – morango", preco: 3.5 },
    { id: "cup-p-coco", cat: "Cupcake", nome: "Cupcake pequeno – côco", preco: 3.5 },
    { id: "cup-g-brig", cat: "Cupcake", nome: "Cupcake grande – brigadeiro", preco: 5 },
    { id: "cup-g-dl", cat: "Cupcake", nome: "Cupcake grande – doce de leite", preco: 5 },
    { id: "cup-g-mor", cat: "Cupcake", nome: "Cupcake grande – morango", preco: 5 },
    { id: "cup-g-coco", cat: "Cupcake", nome: "Cupcake grande – côco", preco: 5 },
    { id: "bc-dl", cat: "Bem casado", nome: "Bem casado de doce de leite (6x6cm)", preco: 5.5 },
    { id: "bc-churros", cat: "Bem casado", nome: "Bem casado de churros (6x6cm)", preco: 5.5 },
  ],
  kit: { nome: "Kit Festa", preco: 220, inclui: ["Bolo para 15 pessoas", "25 docinhos", "100 salgadinhos", "Vela de brinde"] },
  locaisRetirada: ["Loja", "Produção"],
  pagamentos: ["Pix", "Dinheiro", "Cartão de débito", "Cartão de crédito"],
  regras: ["Sinal de 50% do valor para confirmar a encomenda", "Cancelamento com 3 dias de antecedência"],
  retirada: "Rua Almirante Luiz Maria Piquet, 4 – Cordovil",
  obsRetirada: "Em caso de Uber/moto, o cliente deverá solicitar e compartilhar o código de segurança e a placa do veículo.",
};

export const STATUS_ENCOMENDA = {
  novo: "A conferir",
  confirmado: "Pendente",
  sinal: "Agendado",
  entregue: "Entregue",
  cancelado: "Cancelado",
};

const cTxt = (v, max = 120) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const arred = (v) => Math.round(v * 100) / 100;

// Recebe os itens escolhidos e devolve os itens com nome, detalhe, categoria e preço.
// Itens "a consultar" ficam com preco = null e consultar = true.
export function calcularPedido(brutos, opc = {}) {
  const C = CARDAPIO, itens = [];
  if (!Array.isArray(brutos) || !brutos.length) throw new Error("Escolha pelo menos um item do cardápio");
  if (brutos.length > 40) throw new Error("Pedido grande demais");
  for (const b of brutos) {
    if (b.tipo === "bolo" || b.tipo === "kit") {
      const rec = (b.recheios || []).map((r) => cTxt(r)).filter(Boolean);
      const validos = b.tipo === "kit" ? C.bolo.recheiosTradicionais : [...C.bolo.recheiosTradicionais, ...C.bolo.recheiosEspeciais];
      if (rec.length !== 2 || !rec.every((r) => validos.includes(r))) throw new Error(b.tipo === "kit" ? "Escolha 2 recheios tradicionais para o bolo do kit" : "Escolha 2 recheios para o bolo");
      if (!C.bolo.massas.includes(b.massa)) throw new Error("Escolha a massa do bolo");
      if (b.tipo === "kit") {
        if (!C.doces.tradicional.sabores.includes(b.docinho)) throw new Error("Escolha o sabor dos docinhos do kit");
        itens.push({ cat: "Kit Festa", nome: "Kit Festa", detalhe: `Bolo 15 pessoas (massa ${b.massa.toLowerCase()}; ${rec.join(" + ")}) · 25 docinhos de ${b.docinho.toLowerCase()} · 100 salgadinhos · vela de brinde`, qtd: 1, preco: C.kit.preco, consultar: false });
        continue;
      }
      const t = C.bolo.tamanhos.find((x) => x.id === String(b.tamanho));
      if (!t) throw new Error("Escolha o tamanho do bolo");
      const especial = rec.some((r) => C.bolo.recheiosEspeciais.includes(r));
      itens.push({ cat: "Bolo", nome: `Bolo ${t.nome}${especial ? " (sabor especial)" : ""}`, detalhe: `Massa ${b.massa.toLowerCase()} · ${rec.join(" + ")} · 3 camadas`, qtd: 1, preco: especial ? null : t.tradicional, consultar: especial });
    } else if (b.tipo === "doces") {
      const linha = C.doces[b.linha];
      if (!linha) throw new Error("Linha de doces inválida");
      const pac = linha.pacotes.find((p) => p.qtd === Number(b.pacote));
      if (!pac) throw new Error("Escolha a quantidade de doces");
      const sab = (b.sabores || []).map((s) => cTxt(s)).filter(Boolean);
      if (sab.length !== pac.sabores || !sab.every((s) => linha.sabores.includes(s)) || new Set(sab).size !== sab.length) throw new Error(`Escolha ${pac.sabores} sabor(es) diferentes para ${pac.qtd} ${linha.nome.toLowerCase()}`);
      itens.push({ cat: linha.nome, nome: `${pac.qtd} ${linha.nome.toLowerCase()}`, detalhe: sab.join(", "), qtd: 1, preco: pac.preco, consultar: false });
    } else if (b.tipo === "unid") {
      const u = C.unidades.find((x) => x.id === b.id);
      const q = Math.floor(Number(b.qtd));
      if (!u || !(q > 0) || q > 2000) throw new Error("Quantidade inválida");
      itens.push({ cat: u.cat, nome: u.nome, detalhe: "", qtd: q, preco: arred(u.preco * q), consultar: false });
    } else if (b.tipo === "fixo" && opc.permitirFixo) {
      // item antigo que não dá para remontar pelo cardápio: mantém como estava (só a loja usa)
      const i = b.item || {}, preco = i.preco === null || i.preco === undefined ? null : Number(i.preco);
      if (!cTxt(i.nome) || (preco !== null && (isNaN(preco) || preco < 0))) throw new Error("Item inválido");
      itens.push({ cat: cTxt(i.cat, 40) || "Outros", nome: cTxt(i.nome, 120), detalhe: cTxt(i.detalhe, 300), qtd: Math.max(1, Math.floor(Number(i.qtd)) || 1), preco: preco === null ? null : arred(preco), consultar: preco === null || !!i.consultar });
    } else throw new Error("Item inválido");
  }
  const total = arred(itens.reduce((s, i) => s + (i.preco || 0), 0));
  return { itens, total, consultar: itens.some((i) => i.consultar) };
}

function hojeISO() {
  const d = new Date(Date.now() - 3 * 3600e3); // horário de Brasília
  return d.toISOString().slice(0, 10);
}

// Valida os dados do cliente + itens e devolve a encomenda pronta para guardar
// Dados da festa: todos obrigatórios
export function validarDadosFesta(p, origem) {
  const festa = String(p.festa || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(festa)) return "Informe a data da festa";
  if (origem === "cliente" && festa < hojeISO()) return "A data da festa já passou";
  if (!/^\d{2}:\d{2}$/.test(String(p.horario || ""))) return "Informe o horário de retirada";
  if (!CARDAPIO.locaisRetirada.includes(p.retirada)) return "Escolha o local de retirada (Loja ou Produção)";
  if (!cTxt(p.tema)) return "Informe o tema da festa";
  if (!cTxt(p.crianca)) return "Informe o nome da criança";
  const idade = Number(String(p.idade ?? "").replace(",", "."));
  if (String(p.idade ?? "").trim() === "" || isNaN(idade) || idade < 0 || idade > 120) return "Informe a idade da criança";
  if (!cTxt(p.nome)) return "Informe o nome do cliente";
  if (cTxt(p.telefone).replace(/\D/g, "").length < 10) return "Informe o telefone com DDD";
  if (!cTxt(p.bairro)) return "Informe o bairro";
  return "";
}

export function montarEncomenda(p, origem) {
  const erro = validarDadosFesta(p, origem);
  if (erro) throw new Error(erro);
  const festa = String(p.festa);
  const nome = cTxt(p.nome, 80), telefone = cTxt(p.telefone, 30).replace(/[^\d()+\s-]/g, "");
  const calc = calcularPedido(p.itens, { permitirFixo: origem === "sistema" });
  return {
    brutos: limparBrutos(p.itens),
    festa, horario: cTxt(p.horario, 10), retirada: p.retirada, tema: cTxt(p.tema, 80), crianca: cTxt(p.crianca, 80), idade: cTxt(p.idade, 5),
    nome, telefone, bairro: cTxt(p.bairro, 60),
    pagamento: CARDAPIO.pagamentos.includes(p.pagamento) ? p.pagamento : "",
    obs: cTxt(p.obs, 500), itens: calc.itens, total: calc.total, consultar: calc.consultar,
  };
}

// Guarda as escolhas originais (para a loja poder editar o pedido depois)
function limparBrutos(lista) {
  return (lista || []).map((b) => {
    if (b.tipo === "bolo") return { tipo: "bolo", tamanho: String(b.tamanho), massa: b.massa, recheios: [...(b.recheios || [])] };
    if (b.tipo === "kit") return { tipo: "kit", massa: b.massa, recheios: [...(b.recheios || [])], docinho: b.docinho };
    if (b.tipo === "doces") return { tipo: "doces", linha: b.linha, pacote: Number(b.pacote), sabores: [...(b.sabores || [])] };
    if (b.tipo === "unid") return { tipo: "unid", id: b.id, qtd: Math.floor(Number(b.qtd)) };
    if (b.tipo === "fixo") { const i = b.item || {}; return { tipo: "fixo", item: { cat: i.cat, nome: i.nome, detalhe: i.detalhe, qtd: i.qtd, preco: i.preco, consultar: !!i.consultar } }; }
    return null;
  }).filter(Boolean);
}

// Remonta as escolhas a partir dos itens já calculados (pedidos antigos, feitos antes de guardar as escolhas)
export function itensParaBrutos(k) {
  if (Array.isArray(k.brutos) && k.brutos.length) return JSON.parse(JSON.stringify(k.brutos));
  const C = CARDAPIO, igual = (a, b) => String(a).toLowerCase().trim() === String(b).toLowerCase().trim();
  const achar = (lista, v) => lista.find((x) => igual(x, v));
  return (k.itens || []).map((i) => {
    let b = null;
    try {
      if (i.cat === "Bolo") {
        const t = C.bolo.tamanhos.slice().sort((a, z) => z.nome.length - a.nome.length).find((x) => String(i.nome).startsWith("Bolo " + x.nome));
        const m = /^Massa (.+?) · (.+?) · /.exec(i.detalhe || "");
        if (t && m) b = { tipo: "bolo", tamanho: t.id, massa: achar(C.bolo.massas, m[1]), recheios: m[2].split(" + ").map((r) => achar([...C.bolo.recheiosTradicionais, ...C.bolo.recheiosEspeciais], r) || r) };
      } else if (i.cat === "Kit Festa") {
        const m = /massa (.+?); (.+?)\) · 25 docinhos de (.+?) · /.exec(i.detalhe || "");
        if (m) b = { tipo: "kit", massa: achar(C.bolo.massas, m[1]), recheios: m[2].split(" + ").map((r) => achar(C.bolo.recheiosTradicionais, r) || r), docinho: achar(C.doces.tradicional.sabores, m[3]) };
      } else if (i.cat === C.doces.tradicional.nome || i.cat === C.doces.gourmet.nome) {
        const linha = i.cat === C.doces.tradicional.nome ? "tradicional" : "gourmet";
        b = { tipo: "doces", linha, pacote: parseInt(i.nome, 10), sabores: String(i.detalhe || "").split(", ").map((s) => achar(C.doces[linha].sabores, s) || s) };
      } else {
        const u = C.unidades.find((x) => x.nome === i.nome && x.cat === i.cat);
        if (u) b = { tipo: "unid", id: u.id, qtd: i.qtd };
      }
      if (b) { const r = calcularPedido([b]).itens[0]; if (r.nome !== i.nome || r.detalhe !== i.detalhe) b = null; }
    } catch { b = null; }
    return b || { tipo: "fixo", item: { ...i } };
  });
}

// Operações das encomendas (chamadas pelo servidor)
export function aplicarEncomenda(e, op) {
  e.encomendas = e.encomendas || [];
  const agora = new Date().toISOString();
  const achar = (id) => { const x = e.encomendas.find((k) => k.id === id); if (!x) throw new Error("Encomenda não encontrada"); return x; };
  switch (op.tipo) {
    case "novaEncomenda": {
      const origem = op.origem === "cliente" ? "cliente" : "sistema";
      const dados = montarEncomenda(op.pedido || {}, origem);
      const numero = (e.encomendas.reduce((m, k) => Math.max(m, k.numero || 0), 0) || 0) + 1;
      // número do pedido: ano + sequência do ano (202601, 202602, …)
      const ano = hojeISO().slice(0, 4);
      const seq = e.encomendas.filter((k) => String(k.codigo || "").startsWith(ano)).reduce((m, k) => Math.max(m, Number(String(k.codigo).slice(4)) || 0), 0) + 1;
      const codigo = ano + String(seq).padStart(2, "0");
      const nova = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), numero, codigo, criadoEm: agora, origem, ...dados, status: "novo", valorCombinado: null, sinalPago: null, nota: "", historico: [{ em: agora, txt: origem === "cliente" ? "Pedido feito pelo cliente no cardápio digital" : "Pedido lançado no sistema" }] };
      e.encomendas.push(nova);
      return nova;
    }
    case "statusEncomenda": {
      const k = achar(op.id);
      if (!STATUS_ENCOMENDA[op.status]) throw new Error("Situação inválida");
      if (op.status === "cancelado") {
        const m = cTxt(op.motivo, 200);
        if (!m) throw new Error("Informe o motivo do cancelamento");
        k.motivoCancelamento = m; k.canceladaEm = agora;
      } else if (k.status === "cancelado") { k.motivoCancelamento = ""; k.canceladaEm = null; }
      // entrega: guarda o dia em que foi entregue (é a data que conta no faturamento)
      if (op.status === "entregue") {
        if (op.valorCombinado !== undefined && op.valorCombinado !== null && op.valorCombinado !== "") {
          const v = Number(op.valorCombinado); if (isNaN(v) || v < 0) throw new Error("Valor inválido"); k.valorCombinado = arred(v);
        }
        if (k.consultar && k.valorCombinado == null) throw new Error("Informe o valor final antes de marcar como entregue");
        k.entregueEm = agora;
        if (!k.pagoTotal) { k.pagoTotal = true; k.pagoEm = agora; k.pagoNaEntrega = true; }
      } else if (k.status === "entregue") {
        k.entregueEm = null;
        if (k.pagoNaEntrega) { k.pagoTotal = false; k.pagoEm = null; k.pagoNaEntrega = false; }
      }
      k.status = op.status;
      if (op.status === "sinal" && op.sinal != null && !isNaN(Number(op.sinal))) k.sinalPago = arred(Number(op.sinal));
      if (k.sinalPago > 0 && !k.sinalEm) k.sinalEm = agora; // dia em que a entrada foi recebida
      k.historico.push({ em: agora, txt: "Situação: " + STATUS_ENCOMENDA[op.status] + (op.status === "cancelado" ? " · Motivo: " + k.motivoCancelamento : "") });
      break;
    }
    case "editarEncomenda": {
      const k = achar(op.id);
      if (op.valorCombinado !== undefined) {
        const v = op.valorCombinado === null || op.valorCombinado === "" ? null : Number(op.valorCombinado);
        if (v !== null && (isNaN(v) || v < 0)) throw new Error("Valor inválido");
        k.valorCombinado = v === null ? null : arred(v);
      }
      if (op.sinalPago !== undefined) {
        const v = op.sinalPago === null || op.sinalPago === "" ? null : Number(op.sinalPago);
        if (v !== null && (isNaN(v) || v < 0)) throw new Error("Valor do sinal inválido");
        k.sinalPago = v === null ? null : arred(v);
      }
      if (op.nota !== undefined) k.nota = cTxt(op.nota, 500);
      if (op.producao !== undefined) { k.producao = !!op.producao; k.historico.push({ em: agora, txt: k.producao ? "Conferido · em produção" : "Produção desmarcada" }); }
      // Entrada (sinal): marcar como paga muda a etapa para "Sinal pago"; desmarcar volta para "Confirmado"
      if (op.entradaPaga === true) {
        if (!(k.sinalPago > 0)) throw new Error("Digite o valor da entrada");
        if (!k.sinalEm) k.sinalEm = agora; // dia em que a entrada foi recebida
        if (k.status === "novo" || k.status === "confirmado") k.status = "sinal";
      } else if (op.entradaPaga === false) {
        k.sinalPago = null; k.sinalEm = null;
        if (k.status === "sinal") k.status = op.status === "novo" ? "novo" : "confirmado";
      }
      if (op.pedidoPago === true) {
        if (k.consultar && k.valorCombinado == null) throw new Error("Informe o valor total combinado antes de marcar como pago");
        if (!k.pagoTotal) { k.pagoTotal = true; k.pagoEm = agora; k.pagoNaEntrega = false; k.historico.push({ em: agora, txt: "Pedido pago · restante recebido" }); }
        if (k.status === "novo" || k.status === "confirmado") k.status = "sinal";
      } else if (op.pedidoPago === false && k.pagoTotal) {
        k.pagoTotal = false; k.pagoEm = null; k.pagoNaEntrega = false; k.historico.push({ em: agora, txt: "Pedido pago desmarcado" });
      }
      // dia em que o dinheiro entrou (pode ser um dia passado, ex.: entrada paga em outubro e lançada agora)
      const dataRec = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(String(d || "")) ? new Date(d + "T15:00:00.000Z").toISOString() : null); // 12h de Brasília
      const fmt = (iso) => iso.slice(8, 10) + "/" + iso.slice(5, 7) + "/" + iso.slice(0, 4);
      const ds = dataRec(op.sinalData);
      if (ds && k.sinalPago > 0 && (!k.sinalEm || k.sinalEm.slice(0, 10) !== ds.slice(0, 10))) { k.sinalEm = ds; k.historico.push({ em: agora, txt: "Entrada recebida em " + fmt(ds) }); }
      const dp = dataRec(op.pagoData);
      if (dp && k.pagoTotal && (!k.pagoEm || k.pagoEm.slice(0, 10) !== dp.slice(0, 10))) { k.pagoEm = dp; k.historico.push({ em: agora, txt: "Restante recebido em " + fmt(dp) }); }
      if (op.festa !== undefined) { if (!/^\d{4}-\d{2}-\d{2}$/.test(op.festa)) throw new Error("Data inválida"); k.festa = op.festa; }
      if (op.horario !== undefined) k.horario = cTxt(op.horario, 10);
      k.historico.push({ em: agora, txt: "Encomenda atualizada" });
      break;
    }
    case "alterarPedido": {
      // só a loja: troca dados da festa e itens, mantendo etapa, pagamentos e histórico
      const k = achar(op.id);
      const n = montarEncomenda(op.pedido || {}, "sistema");
      const antes = k.valorCombinado != null ? k.valorCombinado : k.total, totalAntes = k.total || 0;
      Object.assign(k, n);
      let txt = "Pedido alterado pela loja";
      if (!k.consultar) k.valorCombinado = null;
      // valor combinado: soma (ou tira) a diferença dos itens com preço que entraram/saíram
      else if (k.valorCombinado != null) k.valorCombinado = Math.max(0, arred(k.valorCombinado + (k.total - totalAntes)));
      const depois = k.valorCombinado != null ? k.valorCombinado : k.total;
      if (depois !== antes) {
        txt += ` · total de ${antes.toFixed(2).replace(".", ",")} para ${depois.toFixed(2).replace(".", ",")}`;
        if (k.pagoTotal && depois > antes && k.status !== "entregue") { k.pagoTotal = false; k.pagoEm = null; k.pagoNaEntrega = false; txt += " · \"Pedido pago\" desmarcado (falta a diferença)"; }
      }
      if (k.consultar && k.valorCombinado != null) txt += " · confira o valor combinado";
      k.historico.push({ em: agora, txt });
      break;
    }
    case "apagarEncomenda":
      e.encomendas = e.encomendas.filter((k) => k.id !== op.id);
      break;
    default:
      return undefined;
  }
  return true;
}
