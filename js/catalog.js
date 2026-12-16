/* ==========================================================================
   CATÁLOGO, GALERIA E PERGUNTAS DO ORÇAMENTO — A D'cor Móveis & Decoração
   --------------------------------------------------------------------------
   Fotos de peças publicadas pela Vanessa de Paula no Marketplace do Facebook
   (uso autorizado). Foram usadas apenas fotos reais das peças; imagens que
   parecem geradas por computador e artes com texto ficaram de fora.
   As descrições citam apenas o que é visível nas fotos ou está no anúncio.
   Para adicionar uma peça: coloque as imagens em assets/img (versão grande
   + versão "-sm" de ~640px) e acrescente um item em PRODUCTS.
   ========================================================================== */
(function (root) {
  'use strict';

  /* Categorias. "form" define qual conjunto de perguntas o orçamento mostra. */
  const CATEGORIES = [
    { key: 'mesas',         label: 'Mesas em madeira maciça',  singular: 'Mesa',                  form: 'mesas' },
    { key: 'iluminacao',    label: 'Lustres e luminárias',     singular: 'Lustre ou luminária',   form: 'iluminacao' },
    { key: 'decoracao',     label: 'Peças decorativas',        singular: 'Peça decorativa',       form: 'decoracao' },
    { key: 'jogos',         label: 'Mesas de jogos',           singular: 'Mesa de jogos',         form: 'jogos' },
    { key: 'personalizado', label: 'Peças sob encomenda',      singular: 'Peça sob encomenda',    form: 'personalizado' }
  ];

  const img = (name, alt) => ({ src: `assets/img/${name}.webp`, sm: `assets/img/${name}-sm.webp`, alt });

  const PRODUCTS = [
    {
      id: 'mesa-cascata',
      name: 'Mesa cascata em madeira maciça',
      category: 'mesas',
      featured: true,
      short: 'Tampo inteiriço que desce em cascata, com as bordas naturais da tora.',
      description: 'Mesa em bloco de madeira maciça cuja lateral desce em "cascata" até o chão, mantendo as bordas e os veios naturais da árvore. No anúncio, a cascata dupla em pequiá mede 4,78 x 1,02 m e 0,80 m de altura, e o acabamento é escolhido pelo cliente.',
      features: ['Madeira maciça', 'Bordas naturais da tora', 'Lateral em cascata', 'Acabamento à escolha'],
      images: [
        img('mesa-cascata-oficina', 'Mesa cascata dupla em madeira maciça na oficina'),
        img('mesa-cascata-ambiente', 'Mesa cascata em madeira clara instalada em sala com janela ampla'),
        img('mesa-cascata-sala', 'Mesa cascata de jantar em madeira clara com cadeiras estofadas')
      ]
    },
    {
      id: 'mesa-centro-lareira',
      name: 'Mesa de centro com lareira',
      category: 'mesas',
      featured: true,
      short: 'Bloco de madeira rústica com lareira embutida no tampo e rodízios.',
      description: 'Mesa de centro feita de um bloco de madeira rústica, com uma lareira embutida no tampo e rodízios pretos na base.',
      features: ['Bloco de madeira rústica', 'Lareira embutida no tampo', 'Rodízios na base'],
      images: [img('lareira-tronco', 'Mesa de centro em bloco de madeira rústica com lareira embutida no tampo')]
    },
    {
      id: 'aparador-madeira',
      name: 'Aparador com tampo de borda natural',
      category: 'mesas',
      featured: true,
      short: 'Tampo maciço com borda natural sobre pés metálicos pretos.',
      description: 'Aparador com tampo em madeira maciça de borda natural apoiado em pés metálicos pretos. No anúncio: madeiras roxinho, cumaru e pequiá, em diversos tamanhos e modelos.',
      features: ['Tampo maciço', 'Borda natural', 'Pés metálicos pretos', 'Roxinho, cumaru ou pequiá'],
      images: [img('aparador', 'Aparador com tampo de madeira maciça de borda natural e pés metálicos pretos')]
    },
    {
      id: 'lustre-tronco-corda',
      name: 'Lustre de galho com corda',
      category: 'iluminacao',
      featured: true,
      short: 'Galho natural suspenso por correntes, com lâmpadas penduradas em corda.',
      description: 'Lustre feito de um galho de madeira natural, suspenso por correntes e envolvido em corda, com lâmpadas aparentes penduradas.',
      features: ['Galho de madeira natural', 'Correntes de sustentação', 'Corda decorativa', 'Lâmpadas aparentes'],
      images: [img('lustre-tronco-corda', 'Lustre de galho natural com corda e lâmpadas aparentes')]
    },
    {
      id: 'luminaria-madeira-natural',
      name: 'Luminária em lâmina de madeira natural',
      category: 'iluminacao',
      featured: true,
      short: 'Peça de madeira com veios marcados, furos naturais e três lâmpadas.',
      description: 'Luminária pendente feita de uma lâmina de madeira com veios marcados e furos naturais, presa por hastes cobreadas e com três lâmpadas aparentes.',
      features: ['Madeira com veios marcados', 'Formato natural da peça', 'Três lâmpadas', 'Hastes cobreadas'],
      images: [img('luminaria-madeira', 'Luminária pendente em lâmina de madeira natural com três lâmpadas acesas')]
    },
    {
      id: 'luminaria-rustica-tres',
      name: 'Luminária rústica de três lâmpadas',
      category: 'iluminacao',
      short: 'Base de madeira escura com três suportes de madeira e lâmpadas.',
      description: 'Luminária de teto com base de madeira rústica escura e três suportes de madeira, cada um com uma lâmpada aparente. No anúncio: soquete padrão E27.',
      features: ['Madeira rústica', 'Três lâmpadas', 'Soquete E27'],
      images: [img('luminaria-rustica', 'Luminária de teto rústica em madeira com três lâmpadas')]
    },
    {
      id: 'lustre-tronco-galhos',
      name: 'Lustre de tronco com galhos',
      category: 'iluminacao',
      short: 'Tronco com galhos envernizado, preso ao teto, com lâmpadas penduradas.',
      description: 'Lustre feito de um tronco com galhos em madeira envernizada, preso ao teto por correntes, com lâmpadas aparentes penduradas.',
      features: ['Tronco com galhos', 'Madeira envernizada', 'Lâmpadas aparentes'],
      images: [img('lustre-tronco', 'Lustre de tronco com galhos e lâmpadas aparentes')]
    },
    {
      id: 'lustre-raiz',
      name: 'Lustre de raiz de árvore',
      category: 'iluminacao',
      short: 'Raiz natural suspensa com muitas lâmpadas penduradas.',
      description: 'Lustre feito de uma raiz de árvore natural suspensa por correntes, com várias lâmpadas aparentes penduradas em alturas diferentes.',
      features: ['Raiz natural', 'Várias lâmpadas', 'Alturas diferentes'],
      images: [img('lustre-raiz', 'Lustre de raiz de árvore com várias lâmpadas penduradas')]
    },
    {
      id: 'luminaria-galho-cupulas',
      name: 'Luminária de chão em galho',
      category: 'iluminacao',
      short: 'Galho natural sobre base de pedra, com cinco cúpulas de tecido.',
      description: 'Luminária de chão feita de um galho natural retorcido, apoiado em base de pedra, com cinco cúpulas de tecido escuro em alturas diferentes.',
      features: ['Galho natural', 'Base de pedra', 'Cinco cúpulas de tecido'],
      images: [img('luminaria-galho', 'Luminária de chão em galho natural com cinco cúpulas de tecido')]
    },
    {
      id: 'luminaria-artesanal',
      name: 'Luminária de mesa artesanal',
      category: 'iluminacao',
      short: 'Haste curva, cúpula em tora de madeira, corda e base de madeira.',
      description: 'Luminária de mesa com haste metálica curva, suporte da lâmpada em tora de madeira com acabamento em corda e base de madeira com interruptor.',
      features: ['Haste metálica curva', 'Suporte em tora de madeira', 'Detalhe em corda', 'Base com interruptor'],
      images: [img('luminaria-artesanal', 'Luminária de mesa com haste curva, suporte em tora de madeira e base de madeira')]
    },
    {
      id: 'escultura-raiz',
      name: 'Escultura em raiz de madeira',
      category: 'decoracao',
      short: 'Raiz natural envernizada sobre base de fatia de tronco.',
      description: 'Peça decorativa feita de uma raiz de madeira natural, envernizada, apoiada sobre uma base de fatia de tronco com os anéis aparentes.',
      features: ['Raiz natural', 'Acabamento envernizado', 'Base em fatia de tronco'],
      images: [img('escultura-luminaria', 'Escultura em raiz de madeira envernizada sobre base de tronco')]
    },
    {
      id: 'relogio-tronco',
      name: 'Relógio em fatia de tronco',
      category: 'decoracao',
      short: 'Fatia de tronco com anéis aparentes, números e ponteiros claros.',
      description: 'Relógio de parede feito em uma fatia de tronco com os anéis e o contorno natural da madeira, números e ponteiros decorativos em branco.',
      features: ['Fatia de tronco natural', 'Anéis da madeira aparentes', 'Ponteiros decorativos'],
      images: [img('relogio-tronco', 'Relógio de parede em fatia de tronco com números brancos')]
    },
    {
      id: 'relogio-folhas',
      name: 'Relógio em tronco com folhagem',
      category: 'decoracao',
      short: 'Fatia de tronco envernizada, números dourados e folhagem em volta.',
      description: 'Relógio de parede em fatia de tronco envernizada, com números e ponteiros dourados, decorado com folhagem em volta.',
      features: ['Fatia de tronco', 'Números dourados', 'Folhagem decorativa'],
      images: [img('relogio-folhas', 'Relógio de parede em fatia de tronco com folhagem em volta')]
    },
    {
      id: 'relogio-quadrado',
      name: 'Relógio rústico quadrado',
      category: 'decoracao',
      short: 'Bloco de madeira com mostrador entalhado e ponteiros dourados.',
      description: 'Relógio em bloco de madeira com o centro entalhado em textura rústica, números nas quatro posições e ponteiros dourados.',
      features: ['Bloco de madeira', 'Centro entalhado', 'Ponteiros dourados'],
      images: [img('relogio-quadrado', 'Relógio rústico quadrado em bloco de madeira entalhada')]
    },
    {
      id: 'relogio-arvore',
      name: 'Relógio com árvore em relevo',
      category: 'decoracao',
      short: 'Mostrador com árvore em relevo, moldura escura e borda de corda.',
      description: 'Relógio redondo com árvore em relevo no mostrador, moldura escura, borda em corda e ponteiros vermelhos.',
      features: ['Árvore em relevo', 'Borda em corda', 'Ponteiros vermelhos'],
      images: [img('relogio-arvore', 'Relógio redondo com árvore em relevo e borda de corda')]
    },
    {
      id: 'suporte-planta',
      name: 'Suporte de planta em tronco',
      category: 'decoracao',
      short: 'Base em tronco no formato de coração, haste preta e vaso de vidro.',
      description: 'Suporte de planta com base em tronco de madeira no formato de coração, haste metálica preta e vaso de vidro pendurado em corda.',
      features: ['Base em tronco', 'Formato de coração', 'Vaso de vidro com corda'],
      images: [img('suporte-planta', 'Suporte de planta com base em tronco no formato de coração e vaso de vidro')]
    },
    {
      id: 'quadro-dragao',
      name: 'Quadro olho de dragão',
      category: 'decoracao',
      short: 'Relevo em madeira com escamas e olho iluminado por LED.',
      description: 'Quadro em relevo com escamas de madeira e um olho de dragão iluminado. No anúncio: LED no olho, peça única e exclusiva.',
      features: ['Relevo em madeira', 'LED no olho', 'Peça única'],
      images: [img('quadro-dragao', 'Quadro em relevo de madeira com olho de dragão iluminado')]
    },
    {
      id: 'espelho-tronco',
      name: 'Espelho com moldura de tronco',
      category: 'decoracao',
      short: 'Espelho alto emoldurado por peças de tronco rústico.',
      description: 'Espelho de corpo inteiro com moldura feita de peças de tronco rústico, apoiado sobre base de madeira.',
      features: ['Moldura em tronco rústico', 'Formato alto', 'Base de madeira'],
      images: [img('espelho-tronco', 'Espelho alto com moldura de tronco rústico')]
    },
    {
      id: 'mesa-bilhar',
      name: 'Mesa de bilhar em madeira maciça',
      category: 'jogos',
      featured: true,
      short: 'Estrutura em madeira avermelhada com tecido preto e caçapas de couro.',
      description: 'Mesa de bilhar com estrutura em madeira de tom avermelhado, tecido preto e caçapas com rede. No anúncio: diversos modelos e medidas de mesas de jogos.',
      features: ['Madeira maciça', 'Tecido preto', 'Caçapas com rede', 'Diversas medidas'],
      images: [img('mesa-bilhar', 'Mesa de bilhar em madeira avermelhada com tecido preto')]
    },
    {
      id: 'pebolim',
      name: 'Pebolim em madeira maciça',
      category: 'jogos',
      short: 'Pebolim modelo oficial com caixa em madeira e campo verde.',
      description: 'Pebolim com caixa em madeira maciça de tom mel, campo verde e bonecos vermelhos e amarelos. No anúncio: modelo oficial, com opções do simples ao master.',
      features: ['Madeira maciça', 'Modelo oficial', 'Opções simples e master'],
      images: [img('pebolim', 'Pebolim com caixa em madeira maciça e campo verde')]
    },
    {
      id: 'projeto-personalizado',
      name: 'Peça sob encomenda',
      category: 'personalizado',
      short: 'Tem uma ideia ou um espaço específico? Conte o que você imagina.',
      description: 'Para peças que não estão no catálogo: conte o que precisa, onde vai ficar e, se tiver, envie medidas e referências. Cada peça em madeira natural é única.',
      features: ['Parte da sua ideia', 'Medidas do seu espaço', 'Acabamento à sua escolha'],
      images: [
        img('mesa-cascata-oficina', 'Peça em madeira maciça sendo produzida na oficina'),
        img('luminaria-madeira', 'Exemplo de peça única em madeira natural')
      ]
    }
  ];

  /* Acabamentos (amostras ilustrativas) */
  const FINISHES = [
    { value: 'Madeira natural', cls: 'sw-wood' },
    { value: 'Tom mais escuro', cls: 'sw-dark-wood' },
    { value: 'Tom mais claro', cls: 'sw-light-wood' },
    { value: 'Outro acabamento', cls: 'sw-other' },
    { value: 'Ainda não decidi', cls: 'sw-undecided' }
  ];

  const NS = 'Não sei, preciso de orientação';
  const ND = 'Ainda não decidi';
  const YN = ['Sim', 'Não', NS];

  /* Perguntas específicas por tipo de móvel.
     type: 'chips' (uma opção) | 'multi' (várias) | 'text' | 'number' | 'textarea'
     label: pergunta exibida | msg: rótulo usado na mensagem do WhatsApp */
  const FORM_FIELDS = {
    mesas: [
      { id: 'tipo', type: 'chips', label: 'Que tipo de mesa?', msg: 'Tipo', options: ['Mesa cascata', 'Mesa de jantar', 'Mesa de centro', 'Aparador', NS] },
      { id: 'madeira', type: 'chips', label: 'Madeira', msg: 'Madeira', options: ['Pequiá', 'Roxinho', 'Cumaru', NS] },
      { id: 'pessoas', type: 'chips', label: 'Quantas pessoas devem caber?', msg: 'Pessoas', options: ['Até 4', '6', '8', '10 ou mais', NS] }
    ],
    iluminacao: [
      { id: 'tipo', type: 'chips', label: 'Que tipo de peça?', msg: 'Tipo', options: ['Lustre', 'Luminária pendente', 'Luminária de mesa', NS] },
      { id: 'lampadas', type: 'chips', label: 'Quantas lâmpadas?', msg: 'Lâmpadas', options: ['1', '2 a 3', '4 ou mais', NS] },
      { id: 'ambiente', type: 'text', label: 'Em qual ambiente vai ficar?', msg: 'Ambiente', placeholder: 'Ex.: sala de jantar, varanda' }
    ],
    jogos: [
      { id: 'tipo', type: 'chips', label: 'Que mesa de jogos?', msg: 'Tipo', options: ['Mesa de bilhar/sinuca', 'Pebolim', 'Outra mesa de jogos', NS] },
      { id: 'ambiente', type: 'text', label: 'Onde ela vai ficar?', msg: 'Ambiente', placeholder: 'Ex.: área gourmet, salão de jogos' }
    ],
    decoracao: [
      { id: 'tipo', type: 'chips', label: 'Que peça você procura?', msg: 'Tipo', options: ['Relógio', 'Espelho', 'Suporte de planta', 'Outra peça'] },
      { id: 'ambiente', type: 'text', label: 'Em qual ambiente vai ficar?', msg: 'Ambiente', placeholder: 'Ex.: sala, hall de entrada' }
    ],
    personalizado: [
      { id: 'movel', type: 'text', label: 'Qual peça deseja encomendar?', msg: 'Peça desejada', placeholder: 'Ex.: aparador em madeira rústica' },
      { id: 'local', type: 'text', label: 'Onde ela vai ficar?', msg: 'Onde vai ficar', placeholder: 'Ex.: sala de estar' }
    ]
  };

  const api = { CATEGORIES, PRODUCTS, FINISHES, FORM_FIELDS };
  root.PM_CATALOG = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
