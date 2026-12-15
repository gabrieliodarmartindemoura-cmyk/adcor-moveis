# Site A D'cor Móveis & Decoração — Peças em madeira natural

Site estático (HTML, CSS e JavaScript puro). Não precisa de banco de dados, servidor
especial, cadastro de clientes nem serviços pagos. Pode ser publicado em qualquer
hospedagem estática: Hostinger, Netlify, Vercel, GitHub Pages, Cloudflare Pages etc.

## Antes de publicar — itens a confirmar

Tudo fica em **um único arquivo: `js/config.js`**.

| Campo | O que preencher | Situação |
|---|---|---|
| `WHATSAPP_NUMBER` | Número da A D'cor, só dígitos, com 55 + DDD | Preenchido: (11) 96912-3699, publicado nos anúncios |
| `WHATSAPP_DISPLAY` | Número como aparece no rodapé. Ex.: `(11) 99999-9999` | Opcional |
| `SERVICE_AREA` | Região de atendimento (SEO local e rodapé) | Cotia - SP (do perfil público) |
| `SITE_URL` | Endereço final do site, sem barra no fim | A confirmar |
| `EMAIL`, `INSTAGRAM_URL` | Contatos extras | Não encontrados — ficam ocultos se vazios |
| `FACEBOOK_URL` | Perfil da Vanessa de Paula no Marketplace | Preenchido |

Se `WHATSAPP_NUMBER` ficar vazio, o botão abre o WhatsApp para o cliente
escolher o contato e o formulário mostra um aviso de "número não configurado".

Depois de definir o domínio, ajuste também:
- `index.html`: a tag `og:image` com o endereço completo (`https://.../assets/img/og-image.jpg`);
- `sitemap.xml` e `robots.txt`: troque `SEU-DOMINIO`.

## Estrutura

```
index.html            página única (todas as seções)
css/style.css         identidade visual e responsividade
js/config.js          << dados de contato e WhatsApp (editar aqui)
js/catalog.js         móveis, categorias, acabamentos e perguntas do orçamento
js/message.js         montagem da mensagem do WhatsApp (função pura, testada)
js/app.js             catálogo, galeria, modais e formulário
assets/img/           fotos dos trabalhos (WebP, versão grande e "-sm")
assets/favicon.svg
tests/message.test.js testes automáticos da mensagem
```

## Como adicionar um móvel

1. Salve as fotos em `assets/img/` como `nome.webp` (até ~1000 px) e `nome-sm.webp` (~640 px).
2. Em `js/catalog.js`, acrescente um item em `PRODUCTS` com `id`, `name`, `category`,
   `short`, `description`, `features` e `images`.
3. A categoria define automaticamente as perguntas do orçamento (`FORM_FIELDS`).

## Fotografias

Todas as fotos são de peças publicadas por Vanessa de Paula no Marketplace do Facebook,
com uso autorizado. Foram usadas apenas fotos reais das peças; imagens que parecem geradas
por computador, artes com texto e preços ficaram de fora. Os textos sobrepostos (telefone,
medidas, barras do celular) foram removidos apenas por recorte, sem alterar cores ou formas.
Para melhor qualidade, substitua pelos arquivos originais mantendo os mesmos nomes.

## Testes

```bash
node --test tests/message.test.js
```

Testes de navegador realizados (Chrome, 1366 px, 768 px, 390 px e 320 px):
links e botões, filtros do catálogo e da galeria, modal de detalhes, fluxo de orçamento
completo para cada um dos 7 itens, perguntas específicas por categoria, medidas
opcionais, acabamentos (inclusive "Outra cor"), imagem de referência, validação de nome e
cidade, geração da mensagem e redirecionamento para `wa.me` com a mensagem codificada,
lightbox, menu mobile e ausência de rolagem horizontal.

## Observações de segurança e privacidade

- Nenhum dado do cliente é armazenado ou enviado a servidores: a mensagem é montada no
  navegador e aberta no WhatsApp para o próprio cliente enviar.
- A imagem de referência é apenas pré-visualizada localmente; o cliente a anexa
  manualmente na conversa (o WhatsApp não aceita anexos por link).
- Política de segurança de conteúdo (CSP) restringe scripts ao próprio site.
