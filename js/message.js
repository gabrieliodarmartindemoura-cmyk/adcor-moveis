/* ==========================================================================
   MONTAGEM DA MENSAGEM DO WHATSAPP
   Função pura (sem DOM) — testada em tests/message.test.js
   Regras: nenhum campo vazio entra na mensagem; nada é inventado.
   ========================================================================== */
(function (root) {
  'use strict';

  const clean = (v) => (v == null ? '' : String(v).replace(/\s+/g, ' ').trim());
  const cleanBlock = (v) => (v == null ? '' : String(v).replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim());
  const dot = (s) => (/[.!?…:]$/.test(s) ? s : s + '.');
  const line = (label, value) => { const v = clean(value); return v ? `${label}: ${dot(v)}` : ''; };

  function quantityText(q) {
    const n = parseInt(q, 10);
    if (!Number.isFinite(n) || n < 1) return '';
    return n === 1 ? '1 unidade' : `${n} unidades`;
  }

  function measuresBlock(s) {
    const dims = [['Comprimento', s.comprimento], ['Largura/profundidade', s.largura], ['Altura', s.altura]]
      .map(([k, v]) => [k, clean(v)])
      .filter(([, v]) => v && Number(v) > 0)
      .map(([k, v]) => `${k}: ${v} cm.`);

    if (s.medidasMode === 'nao-sei') return ['Medidas: Não sei, preciso de orientação.'];
    if (s.medidasMode === 'exatas' || s.medidasMode === 'aproximadas') {
      const title = s.medidasMode === 'exatas' ? 'Medidas (exatas):' : 'Medidas (aproximadas):';
      if (dims.length) return [title, ...dims];
      return [s.medidasMode === 'exatas' ? 'Medidas: Tenho as medidas exatas e posso enviar na conversa.' : 'Medidas: Tenho medidas aproximadas e posso enviar na conversa.'];
    }
    return dims.length ? ['Medidas:', ...dims] : [];
  }

  function finishText(s) {
    const a = clean(s.acabamento);
    if (!a) return '';
    if (a === 'Outro acabamento') { const o = clean(s.acabamentoOutro); return o ? `Outro acabamento (${o})` : 'Outro acabamento'; }
    return a;
  }

  /**
   * @param {object} s      estado do formulário
   * @param {Array}  fields definição das perguntas específicas (FORM_FIELDS[tipo])
   */
  function buildMessage(s, fields) {
    fields = fields || [];
    const isCustom = s.categoryKey === 'personalizado';
    const out = [];

    out.push(s.greeting || 'Olá! Tudo bem?', '');
    out.push(isCustom ? 'Gostaria de encomendar uma peça e solicitar um orçamento.' : 'Gostaria de solicitar um orçamento.', '');
    out.push(isCustom ? '*PEÇA SOB ENCOMENDA*' : '*INFORMAÇÕES DO PEDIDO*', '');

    const head = [];
    head.push(line('Nome', s.nome));
    if (!isCustom) head.push(line('Peça escolhida', s.productName));
    else {
      const movel = (s.extras || {}).movel;
      head.push(line('Peça desejada', movel));
      head.push(line('Onde vai ficar', (s.extras || {}).local));
      if (s.productName && s.productName !== 'Peça sob encomenda') head.push(line('Referência do catálogo', s.productName));
    }
    head.push(line('Quantidade', quantityText(s.quantity)));
    pushGroup(out, head.filter(Boolean));

    pushGroup(out, measuresBlock(s));
    pushGroup(out, [line('Acabamento desejado', finishText(s))].filter(Boolean));

    const skip = isCustom ? new Set(['movel', 'local']) : new Set();
    const pers = [];
    fields.forEach((f) => {
      if (skip.has(f.id)) return;
      let v = (s.extras || {})[f.id];
      if (Array.isArray(v)) v = v.map(clean).filter(Boolean).join(', ');
      v = clean(v);
      if (!v) return;
      if (f.type === 'number' && !(Number(v) > 0)) return;
      if (f.suffix) v = `${v} ${f.suffix}`;
      pers.push(`- ${f.msg}: ${dot(v)}`);
    });
    if (pers.length) pushGroup(out, ['Personalizações:', ...pers]);

    pushGroup(out, [line('Local', s.cidade)].filter(Boolean));

    const obs = cleanBlock(s.observacoes);
    if (obs) pushGroup(out, [isCustom ? 'Descrição da peça:' : 'Observações:', obs]);

    if (s.hasReference) pushGroup(out, ['Imagem de referência: vou enviar a imagem logo em seguida, nesta conversa.']);

    out.push(isCustom
      ? 'Gostaria de conversar sobre a ideia e receber um orçamento.'
      : 'Gostaria de conversar sobre as possibilidades e receber um orçamento.', '');
    out.push('Obrigado!');
    return out.join('\n');
  }

  function pushGroup(out, lines) {
    if (!lines.length) return;
    out.push(...lines, '');
  }

  function whatsappUrl(number, text) {
    const digits = String(number || '').replace(/\D/g, '');
    const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
    return `${base}?text=${encodeURIComponent(text)}`;
  }

  const api = { buildMessage, whatsappUrl };
  root.PM_MESSAGE = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
