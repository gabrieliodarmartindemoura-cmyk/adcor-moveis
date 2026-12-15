/* ==========================================================================
   A D'cor — interações do site
   Depende de: config.js, catalog.js, message.js
   ========================================================================== */
(function () {
  'use strict';

  const CFG = window.PM_CONFIG || {};
  const { CATEGORIES, PRODUCTS, FINISHES, FORM_FIELDS } = window.PM_CATALOG;
  const { buildMessage, whatsappUrl } = window.PM_MESSAGE;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const catOf = (key) => CATEGORIES.find((c) => c.key === key);
  const productById = (id) => PRODUCTS.find((p) => p.id === id);

  /* ---------------- Utilidades ---------------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    const host = $$('dialog[open]').pop() || document.body;
    if (t.parentElement !== host) host.appendChild(t);
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  function openDialog(d) {
    if (!d.open) d.showModal();
    document.body.classList.add('lock');
  }
  function closeDialog(d) { if (d.open) d.close(); }
  $$('dialog').forEach((d) => {
    d.addEventListener('close', () => { if (!$$('dialog[open]').length) document.body.classList.remove('lock'); });
    d.addEventListener('click', (e) => {
      if (e.target === d) closeDialog(d);
      if (e.target.closest('[data-close]')) closeDialog(d);
    });
  });

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (_) { /* fallback abaixo */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      ($$('dialog[open]').pop() || document.body).appendChild(ta);
      ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (_) { return false; }
  }

  /* ---------------- Revelação suave ao rolar ---------------- */
  let io = null;
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }
  function observeReveal(scope) {
    $$('.reveal:not(.in)', scope).forEach((el, i) => {
      if (!io) { el.classList.add('in'); return; }
      el.style.transitionDelay = `${Math.min(i % 3, 2) * 80}ms`;
      io.observe(el);
    });
  }

  /* ---------------- Cabeçalho e menu ---------------- */
  const header = $('.site-header');
  const nav = $('#menu');
  const toggle = $('.menu-toggle');
  const onScroll = () => header.classList.toggle('solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a, button')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------------- Contato e WhatsApp ---------------- */
  const quickUrl = whatsappUrl(CFG.WHATSAPP_NUMBER, CFG.QUICK_MESSAGE || 'Olá!');
  $$('[data-wa-quick]').forEach((a) => { a.href = quickUrl; });
  if (!String(CFG.WHATSAPP_NUMBER || '').replace(/\D/g, '')) {
    console.warn("[A D'cor] WHATSAPP_NUMBER não configurado em js/config.js");
  }

  (function renderFooterContact() {
    const box = $('#footer-contact');
    const items = [];
    const num = String(CFG.WHATSAPP_NUMBER || '').replace(/\D/g, '');
    if (num) items.push(`<a href="${esc(quickUrl)}" target="_blank" rel="noopener">WhatsApp${CFG.WHATSAPP_DISPLAY ? ' · ' + esc(CFG.WHATSAPP_DISPLAY) : ''}</a>`);
    else items.push(`<a href="${esc(quickUrl)}" target="_blank" rel="noopener">WhatsApp</a>`);
    if (CFG.EMAIL) items.push(`<a href="mailto:${esc(CFG.EMAIL)}">${esc(CFG.EMAIL)}</a>`);
    if (CFG.INSTAGRAM_URL) items.push(`<a href="${esc(CFG.INSTAGRAM_URL)}" target="_blank" rel="noopener">Instagram</a>`);
    if (CFG.FACEBOOK_URL) items.push(`<a href="${esc(CFG.FACEBOOK_URL)}" target="_blank" rel="noopener">Facebook</a>`);
    if (CFG.SERVICE_AREA) items.push(`<span>Atendimento: ${esc(CFG.SERVICE_AREA)}</span>`);
    box.insertAdjacentHTML('beforeend', items.join(''));
    $('#year').textContent = new Date().getFullYear();
  })();

  (function injectSchema() {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'FurnitureStore',
      name: CFG.BRAND_NAME || "A D'cor Móveis & Decoração",
      description: 'Móveis e decoração em madeira natural: mesas cascata, lustres, luminárias, relógios e espelhos em tronco.',
      image: (CFG.SITE_URL ? CFG.SITE_URL + '/' : '') + 'assets/img/og-image.jpg'
    };
    if (CFG.SITE_URL) data.url = CFG.SITE_URL;
    const same = [CFG.FACEBOOK_URL, CFG.INSTAGRAM_URL].filter(Boolean);
    if (same.length) data.sameAs = same;
    const num = String(CFG.WHATSAPP_NUMBER || '').replace(/\D/g, '');
    if (num) data.telephone = '+' + num;
    if (CFG.EMAIL) data.email = CFG.EMAIL;
    if (CFG.SERVICE_AREA) data.areaServed = CFG.SERVICE_AREA;
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  })();

  /* ---------------- Catálogo ---------------- */
  const usedCats = CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.key));

  function renderFilter(el, onPick) {
    const all = [{ key: 'all', label: 'Todos' }, ...usedCats];
    el.innerHTML = all.map((c, i) => `<button type="button" role="tab" data-key="${c.key}" aria-selected="${i === 0}">${esc(c.label)}</button>`).join('');
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      $$('button', el).forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      onPick(b.dataset.key);
    });
  }

  function cardHTML(p) {
    const c = catOf(p.category);
    const im = p.images[0];
    const custom = p.category === 'personalizado';
    return `
      <article class="card reveal${custom ? ' is-custom' : ''}" data-id="${p.id}">
        <button class="card-media" type="button" data-detail="${p.id}" aria-label="Ver detalhes: ${esc(p.name)}">
          <img src="${im.sm}" alt="${esc(im.alt)}" loading="lazy" width="640" height="480">
          ${p.images.length > 1 ? `<span class="card-count">${p.images.length} fotos</span>` : ''}
        </button>
        <div class="card-body">
          <span class="card-cat">${esc(c.label)}</span>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.short)}</p>
          <div class="card-actions">
            <button class="btn ${custom ? 'btn-wood' : 'btn-dark'}" type="button" data-interest="${p.id}">${custom ? 'Quero encomendar' : 'Tenho interesse'}</button>
            <button class="link-btn" type="button" data-detail="${p.id}">Ver detalhes</button>
          </div>
        </div>
      </article>`;
  }

  const grid = $('#catalog-grid');
  function renderCatalog(key) {
    const list = PRODUCTS.filter((p) => key === 'all' || p.category === key);
    grid.innerHTML = list.map(cardHTML).join('');
    observeReveal(grid);
  }
  renderFilter($('#catalog-filter'), renderCatalog);
  renderCatalog('all');

  grid.addEventListener('click', (e) => {
    const d = e.target.closest('[data-detail]');
    const i = e.target.closest('[data-interest]');
    if (i) openQuote(i.dataset.interest);
    else if (d) openProduct(d.dataset.detail);
  });

  /* ---------------- Modal do produto ---------------- */
  const pModal = $('#product-modal');
  const track = $('#pm-track');
  let pCurrent = null;

  function openProduct(id) {
    const p = productById(id);
    if (!p) return;
    pCurrent = p;
    $('#pm-cat').textContent = catOf(p.category).label;
    $('#pm-title').textContent = p.name;
    $('#pm-desc').textContent = p.description;
    $('#pm-features').innerHTML = p.features.map((f) => `<li>${esc(f)}</li>`).join('');
    track.innerHTML = p.images.map((im, i) => `<img src="${im.src}" alt="${esc(im.alt)}" ${i ? 'loading="lazy"' : ''}>`).join('');
    track.scrollLeft = 0;
    const multi = p.images.length > 1;
    $('.pm-nav').hidden = !multi;
    updateCount();
    $('#pm-quote').textContent = p.category === 'personalizado' ? 'Quero encomendar uma peça' : 'Personalizar e solicitar orçamento';
    openDialog(pModal);
  }
  function currentSlide() { return Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); }
  function updateCount() { if (pCurrent) $('#pm-count').textContent = `${currentSlide() + 1} / ${pCurrent.images.length}`; }
  function goSlide(i) {
    const n = pCurrent.images.length;
    const idx = (i + n) % n;
    track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
  }
  track.addEventListener('scroll', () => requestAnimationFrame(updateCount), { passive: true });
  $('#pm-prev').addEventListener('click', () => goSlide(currentSlide() - 1));
  $('#pm-next').addEventListener('click', () => goSlide(currentSlide() + 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goSlide(currentSlide() - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goSlide(currentSlide() + 1); }
  });
  $('#pm-quote').addEventListener('click', () => { const id = pCurrent.id; closeDialog(pModal); openQuote(id); });

  /* ---------------- Galeria ---------------- */
  const galleryItems = [];
  const seen = new Set();
  PRODUCTS.forEach((p) => p.images.forEach((im) => {
    if (seen.has(im.src)) return;
    seen.add(im.src);
    galleryItems.push({ ...im, category: p.category, product: p.name });
  }));
  const gGrid = $('#gallery-grid');
  let gList = galleryItems;
  function renderGallery(key) {
    gList = galleryItems.filter((g) => key === 'all' || g.category === key);
    gGrid.innerHTML = gList.map((g, i) => `
      <button type="button" class="reveal" data-lb="${i}" aria-label="Ampliar: ${esc(g.alt)}">
        <img src="${g.sm}" alt="${esc(g.alt)}" loading="lazy">
        <figcaption>${esc(g.product)}</figcaption>
      </button>`).join('');
    observeReveal(gGrid);
  }
  const galleryCats = usedCats.filter((c) => galleryItems.some((g) => g.category === c.key));
  (function renderGalleryFilter() {
    const el = $('#gallery-filter');
    const all = [{ key: 'all', label: 'Todos' }, ...galleryCats];
    el.innerHTML = all.map((c, i) => `<button type="button" role="tab" data-key="${c.key}" aria-selected="${i === 0}">${esc(c.label)}</button>`).join('');
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', el).forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      renderGallery(b.dataset.key);
    });
  })();
  renderGallery('all');

  /* Lightbox */
  const lb = $('#lightbox');
  let lbIndex = 0;
  function showLb(i) {
    lbIndex = (i + gList.length) % gList.length;
    const g = gList[lbIndex];
    const img = $('#lb-img');
    img.src = g.src; img.alt = g.alt;
    $('#lb-cap').textContent = `${g.product} — ${lbIndex + 1} de ${gList.length}`;
  }
  gGrid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lb]'); if (!b) return;
    showLb(Number(b.dataset.lb)); openDialog(lb);
  });
  $('#lb-prev').addEventListener('click', () => showLb(lbIndex - 1));
  $('#lb-next').addEventListener('click', () => showLb(lbIndex + 1));
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
    if (e.key === 'ArrowRight') showLb(lbIndex + 1);
  });
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 45) showLb(lbIndex + (dx < 0 ? 1 : -1));
  });

  /* ---------------- Formulário de orçamento ---------------- */
  const qModal = $('#quote-modal');
  const form = $('#quote-form');
  const sel = $('#q-product');
  const btnNext = $('#q-next');
  const btnBack = $('#q-back');
  const btnSend = $('#q-send');
  let step = 1;
  let refFile = null;
  let refUrl = null;
  let extrasCat = null;
  const extrasMemory = {};

  /* Opções do select: modelos do catálogo + "outro modelo" por categoria */
  sel.innerHTML = '<option value="">Selecione a peça…</option>' + CATEGORIES.map((c) => {
    const items = PRODUCTS.filter((p) => p.category === c.key);
    const opts = items.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`);
    if (c.key !== 'personalizado') opts.push(`<option value="cat:${c.key}">${esc(c.singular)} — outro modelo</option>`);
    return `<optgroup label="${esc(c.label)}">${opts.join('')}</optgroup>`;
  }).join('');

  /* Acabamentos */
  $('#q-finishes').innerHTML = FINISHES.map((f) => `
    <label><input type="radio" name="acabamento" value="${esc(f.value)}"><span class="sw ${f.cls}"></span>${esc(f.value)}</label>`).join('');

  function selection() {
    const v = sel.value;
    if (!v) return null;
    if (v.startsWith('cat:')) {
      const c = catOf(v.slice(4));
      return { name: `${c.singular} (outro modelo)`, category: c.key, product: null };
    }
    const p = productById(v);
    return p ? { name: p.name, category: p.category, product: p } : null;
  }

  function renderSelected() {
    const s = selection();
    const box = $('#q-selected');
    if (!s || !s.product) { box.hidden = true; box.innerHTML = ''; return; }
    const im = s.product.images[0];
    box.innerHTML = `<img src="${im.sm}" alt=""><div><b>${esc(s.product.name)}</b><span>${esc(catOf(s.category).label)} · ponto de partida, ajustável</span></div>`;
    box.hidden = false;
  }

  function fieldHTML(f) {
    const name = `x_${f.id}`;
    if (f.type === 'chips' || f.type === 'multi') {
      const t = f.type === 'chips' ? 'radio' : 'checkbox';
      return `<fieldset class="field"><legend>${esc(f.label)}${f.type === 'multi' ? ' <small>(pode marcar mais de um)</small>' : ''}</legend>
        <div class="chips choice">${f.options.map((o) => `<label><input type="${t}" name="${name}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div></fieldset>`;
    }
    const id = `q-x-${f.id}`;
    const input = f.type === 'number'
      ? `<div class="suffix"><input id="${id}" name="${name}" type="number" inputmode="numeric" min="1" max="9999" placeholder="${esc(f.placeholder || '')}">${f.suffix ? `<span>${esc(f.suffix)}</span>` : ''}</div>`
      : `<input id="${id}" name="${name}" type="text" maxlength="120" placeholder="${esc(f.placeholder || '')}">`;
    return `<div class="field"><label for="${id}">${esc(f.label)} <small>(opcional)</small></label>${input}</div>`;
  }

  function readExtras(cat) {
    const out = {};
    (FORM_FIELDS[cat] || []).forEach((f) => {
      const els = $$(`[name="x_${f.id}"]`, form);
      if (f.type === 'multi') out[f.id] = els.filter((e) => e.checked).map((e) => e.value);
      else if (f.type === 'chips') out[f.id] = (els.find((e) => e.checked) || {}).value || '';
      else out[f.id] = els[0] ? els[0].value : '';
    });
    return out;
  }

  function restoreExtras(cat, data) {
    if (!data) return;
    (FORM_FIELDS[cat] || []).forEach((f) => {
      const v = data[f.id];
      $$(`[name="x_${f.id}"]`, form).forEach((e) => {
        if (f.type === 'multi') e.checked = Array.isArray(v) && v.includes(e.value);
        else if (f.type === 'chips') e.checked = e.value === v;
        else e.value = v || '';
      });
    });
  }

  function renderExtras() {
    const s = selection();
    const cat = s ? s.category : null;
    if (cat === extrasCat) return;
    if (extrasCat) extrasMemory[extrasCat] = readExtras(extrasCat);
    extrasCat = cat;
    const box = $('#q-extras');
    const fields = cat ? FORM_FIELDS[catOf(cat).form] || [] : [];
    box.innerHTML = fields.length ? `<h3 class="extras-title">${cat === 'personalizado' ? 'Sobre a sua peça' : 'Personalização · ' + esc(catOf(cat).singular)}</h3>` + fields.map(fieldHTML).join('') : '';
    restoreExtras(cat, extrasMemory[cat]);
    const custom = cat === 'personalizado';
    $('#q-obs-label').textContent = custom ? 'Descrição da peça' : 'Outros detalhes';
    $('#q-obs').placeholder = custom ? 'Descreva a ideia: função, estilo, o que não pode faltar…' : 'Conte o que for importante: uso, ambiente, ideias…';
  }

  function collect() {
    const s = selection();
    const fd = new FormData(form);
    const cat = s ? s.category : '';
    return {
      greeting: CFG.GREETING,
      productName: s ? (s.product ? s.product.name : s.name) : '',
      categoryKey: cat,
      quantity: fd.get('quantity'),
      nome: fd.get('nome'),
      cidade: fd.get('cidade'),
      medidasMode: fd.get('medidasMode') || '',
      comprimento: fd.get('comprimento'),
      largura: fd.get('largura'),
      altura: fd.get('altura'),
      acabamento: fd.get('acabamento') || '',
      acabamentoOutro: fd.get('acabamentoOutro'),
      extras: cat ? readExtras(cat) : {},
      observacoes: fd.get('observacoes'),
      hasReference: !!refFile
    };
  }

  function message() {
    const st = collect();
    const fields = st.categoryKey ? FORM_FIELDS[catOf(st.categoryKey).form] : [];
    return buildMessage(st, fields);
  }

  function updatePreview() {
    const text = message();
    $('#q-preview').textContent = text;
    btnSend.href = whatsappUrl(CFG.WHATSAPP_NUMBER, text);
    $('#q-done-link').href = btnSend.href;
  }

  /* Validação */
  function setError(input, msg) {
    const p = $(`[data-error-for="${input.id}"]`);
    if (p) p.textContent = msg || '';
    input.closest('.field').classList.toggle('invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function validateStep(n) {
    let firstBad = null;
    if (n === 1) {
      const ok = !!sel.value;
      setError(sel, ok ? '' : 'Escolha uma peça ou “Peça sob encomenda”.');
      if (!ok) firstBad = sel;
    }
    if (n === 3) {
      const nm = $('#q-name'); const ct = $('#q-city');
      const okN = nm.value.trim().length >= 2;
      const okC = ct.value.trim().length >= 2;
      setError(nm, okN ? '' : 'Informe seu nome.');
      setError(ct, okC ? '' : 'Informe sua cidade e bairro.');
      firstBad = !okN ? nm : (!okC ? ct : null);
    }
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function goStep(n) {
    step = n;
    $$('.q-step', form).forEach((s) => { s.hidden = Number(s.dataset.step) !== n; });
    $('#q-done').hidden = true;
    $('#q-foot').hidden = false;
    $$('[data-step-dot]', form).forEach((d) => {
      const k = Number(d.dataset.stepDot);
      d.classList.toggle('active', k === n);
      d.classList.toggle('done', k < n);
      if (k === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
    });
    btnBack.style.visibility = n === 1 ? 'hidden' : 'visible';
    btnNext.hidden = n === 3;
    btnSend.hidden = n !== 3;
    if (n === 2) renderExtras();
    if (n === 3) updatePreview();
    $('.q-body', form).scrollTop = 0;
  }

  btnNext.addEventListener('click', () => { if (validateStep(step)) goStep(step + 1); });
  btnBack.addEventListener('click', () => goStep(Math.max(1, step - 1)));

  btnSend.addEventListener('click', (e) => {
    if (!validateStep(3)) { e.preventDefault(); return; }
    updatePreview();
    /* o link abre o WhatsApp em nova aba; mostramos a confirmação aqui */
    setTimeout(() => {
      $$('.q-step', form).forEach((s) => { s.hidden = true; });
      $('#q-foot').hidden = true;
      $('#q-done-ref').hidden = !refFile;
      $('#q-done').hidden = false;
      $$('[data-step-dot]', form).forEach((d) => { d.classList.remove('active'); d.classList.add('done'); });
    }, 60);
  });

  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', (e) => {
    if (e.target.id === 'q-name' || e.target.id === 'q-city') setError(e.target, '');
    if (step === 3) updatePreview();
  });
  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t === sel) { setError(sel, ''); renderSelected(); renderExtras(); }
    if (t.name === 'medidasMode') $('#q-dims').hidden = !(t.value === 'exatas' || t.value === 'aproximadas');
    if (t.name === 'acabamento') {
      const other = t.value === 'Outro acabamento';
      $('#q-other-wrap').hidden = !other;
      if (other) $('#q-other').focus();
    }
    if (step === 3) updatePreview();
  });

  /* Quantidade */
  form.addEventListener('click', (e) => {
    const b = e.target.closest('[data-qty]');
    if (!b) return;
    const q = $('#q-qty');
    const v = Math.min(999, Math.max(1, (parseInt(q.value, 10) || 1) + Number(b.dataset.qty)));
    q.value = v;
  });
  $('#q-qty').addEventListener('blur', (e) => {
    const v = parseInt(e.target.value, 10);
    e.target.value = Number.isFinite(v) && v >= 1 ? Math.min(999, v) : 1;
  });

  /* Imagem de referência — pré-visualização local, nada é enviado */
  const fileIn = $('#q-file');
  fileIn.addEventListener('change', () => {
    const f = fileIn.files && fileIn.files[0];
    if (!f) return;
    if (!/^image\//.test(f.type)) { toast('Escolha um arquivo de imagem (JPG, PNG, WEBP…).'); fileIn.value = ''; return; }
    if (refUrl) URL.revokeObjectURL(refUrl);
    refFile = f;
    refUrl = URL.createObjectURL(f);
    $('#q-ref-img').src = refUrl;
    $('#q-ref-name').textContent = f.name;
    $('#q-ref').hidden = false;
    $('#q-upload').querySelector('.upload-text').innerHTML = '<b>Trocar imagem</b>';
    updatePreview();
  });
  $('#q-ref-remove').addEventListener('click', () => {
    if (refUrl) URL.revokeObjectURL(refUrl);
    refFile = null; refUrl = null; fileIn.value = '';
    $('#q-ref').hidden = true;
    $('#q-upload').querySelector('.upload-text').innerHTML = '<b>Escolher imagem</b> — inspiração, desenho ou foto do espaço';
    updatePreview();
  });

  $('#q-copy').addEventListener('click', async () => {
    const ok = await copyText(message());
    toast(ok ? 'Mensagem copiada. Cole na conversa do WhatsApp.' : 'Não foi possível copiar automaticamente. Selecione o texto da prévia.');
  });

  $('#q-config-warn').hidden = !!String(CFG.WHATSAPP_NUMBER || '').replace(/\D/g, '');

  function openQuote(preset) {
    if (preset === 'personalizado') sel.value = 'projeto-personalizado';
    else if (preset && productById(preset)) sel.value = preset;
    else if (preset) sel.value = '';
    setError(sel, '');
    renderSelected();
    renderExtras();
    goStep(1);
    openDialog(qModal);
    setTimeout(() => (sel.value ? $('[name="medidasMode"]') : sel).focus({ preventScroll: true }), 50);
  }
  window.PM_openQuote = openQuote;

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-quote]');
    if (!b) return;
    e.preventDefault();
    openQuote(b.dataset.quote || null);
  });

  /* ---------------- Revelação suave (títulos e blocos) ---------------- */
  $$('.section-head, .about-inner, .cta-inner, .custom-inner').forEach((el) => el.classList.add('reveal'));
  observeReveal(document);
})();
