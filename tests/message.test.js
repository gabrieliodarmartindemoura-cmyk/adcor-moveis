/* Testes da montagem da mensagem do WhatsApp.
   Executar: node --test tests/message.test.js  (Node 18+) */
const test = require('node:test');
const assert = require('node:assert');
const { buildMessage, whatsappUrl } = require('../js/message.js');
const { FORM_FIELDS, PRODUCTS, CATEGORIES } = require('../js/catalog.js');

test('mensagem completa segue o modelo e não traz campos vazios', () => {
  const msg = buildMessage({
    greeting: "Olá, A D'cor! Tudo bem?", productName: 'Mesa cascata em madeira maciça', categoryKey: 'mesas', quantity: '1',
    nome: 'Gabriel', cidade: 'Granja Viana, Cotia - SP', medidasMode: 'exatas',
    comprimento: '300', largura: '100', altura: '78', acabamento: 'Madeira natural',
    extras: { madeira: 'Pequiá', pessoas: '8', tipo: '' },
    observacoes: 'Quero para a sala de jantar.', hasReference: false
  }, FORM_FIELDS.mesas);
  assert.match(msg, /^Olá, A D'cor! Tudo bem\?/);
  assert.match(msg, /\*INFORMAÇÕES DO PEDIDO\*/);
  assert.match(msg, /Nome: Gabriel\./);
  assert.match(msg, /Peça escolhida: Mesa cascata em madeira maciça\./);
  assert.match(msg, /Quantidade: 1 unidade\./);
  assert.match(msg, /Comprimento: 300 cm\.\nLargura\/profundidade: 100 cm\.\nAltura: 78 cm\./);
  assert.match(msg, /Acabamento desejado: Madeira natural\./);
  assert.match(msg, /- Madeira: Pequiá\./);
  assert.match(msg, /- Pessoas: 8\./);
  assert.doesNotMatch(msg, /Tipo/);
  assert.match(msg, /Local: Granja Viana, Cotia - SP\./);
  assert.match(msg, /Observações:\nQuero para a sala/);
  assert.match(msg, /Obrigado!$/);
  assert.doesNotMatch(msg, /undefined|null|: \.|\n\n\n/);
});

test('mensagem mínima contém só nome, peça e local', () => {
  const msg = buildMessage({ productName: 'Espelho com moldura de tronco', categoryKey: 'decoracao', quantity: '', nome: 'Ana', cidade: 'Centro, Cotia', extras: {} }, FORM_FIELDS.decoracao);
  assert.doesNotMatch(msg, /Quantidade|Medidas|Acabamento|Personalizações|Observações|Imagem/);
  assert.match(msg, /Nome: Ana\.\nPeça escolhida: Espelho com moldura de tronco\./);
});

test('"não sei as medidas" e medidas aproximadas sem números', () => {
  const a = buildMessage({ productName: 'X', categoryKey: 'mesas', nome: 'A', cidade: 'B', medidasMode: 'nao-sei', comprimento: '100' }, []);
  assert.match(a, /Medidas: Não sei, preciso de orientação\./);
  assert.doesNotMatch(a, /Comprimento/);
  const b = buildMessage({ productName: 'X', categoryKey: 'mesas', nome: 'A', cidade: 'B', medidasMode: 'aproximadas', comprimento: '', largura: '0' }, []);
  assert.match(b, /Tenho medidas aproximadas/);
  const c = buildMessage({ productName: 'X', categoryKey: 'mesas', nome: 'A', cidade: 'B', medidasMode: 'aproximadas', altura: '110' }, []);
  assert.match(c, /Medidas \(aproximadas\):\nAltura: 110 cm\./);
});

test('outro acabamento, quantidade plural e imagem de referência', () => {
  const msg = buildMessage({ productName: 'X', categoryKey: 'iluminacao', nome: 'A', cidade: 'B', quantity: '3', acabamento: 'Outro acabamento', acabamentoOutro: 'envelhecido', hasReference: true }, FORM_FIELDS.iluminacao);
  assert.match(msg, /Quantidade: 3 unidades\./);
  assert.match(msg, /Acabamento desejado: Outro acabamento \(envelhecido\)\./);
  assert.match(msg, /Imagem de referência: vou enviar/);
});

test('peça sob encomenda usa cabeçalho e campos próprios', () => {
  const msg = buildMessage({
    productName: 'Peça sob encomenda', categoryKey: 'personalizado', nome: 'Carla', cidade: 'Cotia',
    extras: { movel: 'Aparador em tronco', local: 'Sala de estar' }, observacoes: 'Com tampo de 1,80 m.'
  }, FORM_FIELDS.personalizado);
  assert.match(msg, /\*PEÇA SOB ENCOMENDA\*/);
  assert.match(msg, /Peça desejada: Aparador em tronco\./);
  assert.match(msg, /Onde vai ficar: Sala de estar\./);
  assert.match(msg, /Descrição da peça:\nCom tampo de 1,80 m\./);
  assert.doesNotMatch(msg, /Peça escolhida|Referência do catálogo|Personalizações/);
});

test('campos de texto entram e campos vazios somem', () => {
  const ok = buildMessage({ productName: 'Lustre', categoryKey: 'iluminacao', nome: 'A', cidade: 'B', extras: { tipo: 'Lustre', ambiente: 'varanda' } }, FORM_FIELDS.iluminacao);
  assert.match(ok, /- Tipo: Lustre\./);
  assert.match(ok, /- Ambiente: varanda\./);
  const vazio = buildMessage({ productName: 'Lustre', categoryKey: 'iluminacao', nome: 'A', cidade: 'B', extras: { tipo: '', ambiente: '   ' } }, FORM_FIELDS.iluminacao);
  assert.doesNotMatch(vazio, /Tipo|Ambiente/);
});

test('link do WhatsApp codifica a mensagem e limpa o número', () => {
  const text = "Olá, A D'cor!\n*Teste* & 100% ok?";
  const url = whatsappUrl('+55 (11) 96912-3699', text);
  assert.ok(url.startsWith('https://wa.me/5511969123699?text='));
  assert.strictEqual(decodeURIComponent(url.split('text=')[1]), text);
  assert.ok(whatsappUrl('', 'a').startsWith('https://wa.me/?text='));
});

test('catálogo: toda categoria de produto tem perguntas e imagens existem', () => {
  const fs = require('node:fs'); const path = require('node:path');
  PRODUCTS.forEach((p) => {
    const c = CATEGORIES.find((x) => x.key === p.category);
    assert.ok(c, `categoria de ${p.id}`);
    assert.ok(FORM_FIELDS[c.form], `perguntas para ${c.form}`);
    p.images.forEach((im) => {
      assert.ok(fs.existsSync(path.join(__dirname, '..', im.src)), im.src);
      assert.ok(fs.existsSync(path.join(__dirname, '..', im.sm)), im.sm);
    });
  });
});
