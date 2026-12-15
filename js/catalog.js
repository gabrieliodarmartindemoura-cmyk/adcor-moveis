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
        img('mesa-cascata-ambiente', 'Mesa cascata em madeira clara instalada em sala com janela ampla')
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
      id: 'relogio-tronco',
      name: 'Relógio em fatia de tronco',
      category: 'decoracao',
      short: 'Fatia de tronco com anéis aparentes, números e ponteiros claros.',
      description: 'Relógio de parede feito em uma fatia de tronco com os anéis e o contorno natural da madeira, números e ponteiros decorativos em branco.',
      features: ['Fatia de tronco natural', 'Anéis da madeira aparentes', 'Ponteiros decorativos'],
      images: [img('relogio-tronco', 'Relógio de parede em fatia de tronco com números brancos')]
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
