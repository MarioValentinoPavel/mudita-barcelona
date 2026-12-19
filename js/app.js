// Muditā Barcelona · lógica de la web
// Portada con pase de fotos, cartera con filtros y «Mi selección», ficha con galería, casas vendidas,
// compositor de mensajes (WhatsApp / correo / copiar) y horario de atención en hora de Madrid.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;
  html.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = () => (window.I18N ? I18N.get() : 'es');
  const t = (m) => (m[L()] ?? m.es);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const WA = '34619057764';
  const MAIL = 'mudita@mudita.barcelona';
  const SITE = 'https://mudita.barcelona/portfolio/';
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (_) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* sin almacenamiento */ } } };

  // ---------- textos dinámicos ----------
  const TX = {
    all: { es: 'Todas', ca: 'Totes', en: 'All' },
    kind: {
      casa: { es: 'Casas', ca: 'Cases', en: 'Houses' },
      finca: { es: 'Fincas y masías', ca: 'Finques i masies', en: 'Estates and masías' },
      obra: { es: 'Obra nueva', ca: 'Obra nova', en: 'New build' },
      piso: { es: 'Pisos y áticos', ca: 'Pisos i àtics', en: 'Flats and penthouses' },
      terreno: { es: 'Terrenos', ca: 'Terrenys', en: 'Plots' },
      edificio: { es: 'Edificios', ca: 'Edificis', en: 'Buildings' }
    },
    kind1: {
      casa: { es: 'Casa', ca: 'Casa', en: 'House' },
      finca: { es: 'Finca · masía', ca: 'Finca · masia', en: 'Estate · masía' },
      obra: { es: 'Obra nueva', ca: 'Obra nova', en: 'New build' },
      piso: { es: 'Piso', ca: 'Pis', en: 'Flat' },
      terreno: { es: 'Terreno', ca: 'Terreny', en: 'Plot' },
      edificio: { es: 'Edificio', ca: 'Edifici', en: 'Building' }
    },
    zone: {
      '': { es: 'Todas las zonas', ca: 'Totes les zones', en: 'All areas' },
      barcelona: { es: 'Barcelona ciudad', ca: 'Barcelona ciutat', en: 'Barcelona city' },
      maresme: { es: 'Maresme', ca: 'Maresme', en: 'Maresme' },
      'valles-oriental': { es: 'Vallès Oriental', ca: 'Vallès Oriental', en: 'Vallès Oriental' },
      osona: { es: 'Osona', ca: 'Osona', en: 'Osona' },
      bages: { es: 'Bages', ca: 'Bages', en: 'Bages' },
      'baix-llobregat': { es: 'Baix Llobregat', ca: 'Baix Llobregat', en: 'Baix Llobregat' },
      girona: { es: 'Costa Brava y Girona', ca: 'Costa Brava i Girona', en: 'Costa Brava and Girona' },
      'costa-daurada': { es: 'Penedès y Tarragonès', ca: 'Penedès i Tarragonès', en: 'Penedès and Tarragonès' }
    },
    state: {
      seg: { es: 'Segunda mano', ca: 'Segona mà', en: 'Resale' },
      ref: { es: 'Para actualizar o reformar', ca: 'Per actualitzar o reformar', en: 'To update or renovate' },
      nue: { es: 'Renovada', ca: 'Renovada', en: 'Renovated' },
      ter: { es: 'Obra nueva terminada', ca: 'Obra nova acabada', en: 'New build, finished' },
      con: { es: 'Obra nueva en construcción', ca: 'Obra nova en construcció', en: 'New build under construction' },
      pro: { es: 'En proyecto · pendiente de licencia', ca: 'En projecte · pendent de llicència', en: 'Project · licence pending' },
      sue: { es: 'Suelo urbano sin edificar', ca: 'Sòl urbà sense edificar', en: 'Undeveloped urban land' }
    },
    note: {
      ia: { es: 'Su ficha indica que algunas imágenes pueden incluir ajustes con IA para resaltar el potencial de los espacios.', ca: 'La fitxa indica que algunes imatges poden incloure ajustos amb IA per ressaltar el potencial dels espais.', en: 'Its listing notes that some images may include AI adjustments to show the potential of the spaces.' },
      ed: { es: 'Fotografías editadas para optimizar luz, color y perspectiva. La visita permite conocer el estado real.', ca: 'Fotografies editades per optimitzar llum, color i perspectiva. La visita permet conèixer l’estat real.', en: 'Photos edited for light, colour and perspective. A visit shows the actual condition.' },
      render: { es: 'Imágenes de proyecto (render), orientativas.', ca: 'Imatges de projecte (render), orientatives.', en: 'Project images (renders), for guidance only.' }
    },
    flag: { ia: { es: 'Imágenes con ajustes IA', ca: 'Imatges amb ajustos IA', en: 'AI-adjusted images' }, ed: { es: 'Fotos editadas', ca: 'Fotos editades', en: 'Edited photos' }, render: { es: 'Render del proyecto', ca: 'Render del projecte', en: 'Project render' } },
    ask: { es: 'Precio a consultar', ca: 'Preu a consultar', en: 'Price on request' },
    from: { es: 'Desde', ca: 'Des de', en: 'From' },
    more: { es: 'más de', ca: 'més de', en: 'over' },
    built: { es: 'construidos', ca: 'construïts', en: 'built' },
    plot: { es: 'parcela', ca: 'parcel·la', en: 'plot' },
    beds: { es: 'dorm.', ca: 'dorm.', en: 'bed.' },
    rooms: { es: 'Dormitorios', ca: 'Dormitoris', en: 'Bedrooms' },
    baths: { es: 'Baños', ca: 'Banys', en: 'Bathrooms' },
    sBuilt: { es: 'Superficie construida', ca: 'Superfície construïda', en: 'Built area' },
    sPlot: { es: 'Parcela', ca: 'Parcel·la', en: 'Plot' },
    sState: { es: 'Estado', ca: 'Estat', en: 'Condition' },
    sKind: { es: 'Tipo', ca: 'Tipus', en: 'Type' },
    sZone: { es: 'Zona', ca: 'Zona', en: 'Area' },
    count: { es: (n, all) => n === all ? `${n} propiedades publicadas` : `${n} de ${all} propiedades`, ca: (n, all) => n === all ? `${n} propietats publicades` : `${n} de ${all} propietats`, en: (n, all) => n === all ? `${n} listed properties` : `${n} of ${all} properties` },
    save: { es: 'Guardar', ca: 'Desar', en: 'Save' },
    saved: { es: 'Guardada', ca: 'Desada', en: 'Saved' },
    saveAria: { es: 'Guardar en mi selección', ca: 'Desar a la meva selecció', en: 'Save to my shortlist' },
    unsaveAria: { es: 'Quitar de mi selección', ca: 'Treure de la meva selecció', en: 'Remove from my shortlist' },
    openAria: { es: 'Abrir la ficha', ca: 'Obre la fitxa', en: 'Open the listing' },
    bag: { es: (n) => `${n} ${n === 1 ? 'casa guardada' : 'casas guardadas'}`, ca: (n) => `${n} ${n === 1 ? 'casa desada' : 'cases desades'}`, en: (n) => `${n} saved ${n === 1 ? 'home' : 'homes'}` },
    hi: { es: 'Hola, Muditā.', ca: 'Hola, Muditā.', en: 'Hello, Muditā.' },
    waOne: { es: (x) => `Me interesa esta casa: «${x}».`, ca: (x) => `M’interessa aquesta casa: «${x}».`, en: (x) => `I am interested in this property: «${x}».` },
    waOneEnd: { es: '¿Podéis enviarme el dossier y contarme cómo verla?', ca: 'Em podeu enviar el dossier i explicar-me com veure-la?', en: 'Could you send me the dossier and tell me how to view it?' },
    waBag: { es: 'He guardado estas casas en vuestra web y me gustaría recibir su dossier:', ca: 'He desat aquestes cases a la vostra web i m’agradaria rebre’n el dossier:', en: 'I saved these properties on your website and would like their dossier:' },
    toastSave: { es: 'Guardada en tu selección', ca: 'Desada a la teva selecció', en: 'Saved to your shortlist' },
    toastUnsave: { es: 'Quitada de tu selección', ca: 'Treta de la teva selecció', en: 'Removed from your shortlist' },
    copied: { es: 'Mensaje copiado', ca: 'Missatge copiat', en: 'Message copied' },
    photo: { es: (i, n) => `Foto ${i} de ${n}`, ca: (i, n) => `Foto ${i} de ${n}`, en: (i, n) => `Photo ${i} of ${n}` },
    soldN: { es: (a, b, n) => `${a}–${b} de ${n}`, ca: (a, b, n) => `${a}–${b} de ${n}`, en: (a, b, n) => `${a}–${b} of ${n}` },
    errName: { es: 'Escribe tu nombre para firmar el mensaje.', ca: 'Escriu el teu nom per signar el missatge.', en: 'Please write your name to sign the message.' },
    errMuni: { es: 'Indica el municipio de la vivienda.', ca: 'Indica el municipi de l’habitatge.', en: 'Please tell us where the property is.' },
    open: { es: 'Ahora estamos en horario de atención', ca: 'Ara som en horari d’atenció', en: 'We are open now' },
    closed: { es: 'Ahora mismo, fuera del horario de atención', ca: 'Ara mateix, fora de l’horari d’atenció', en: 'Outside office hours right now' },
    subj: { vender: { es: 'Vender o valorar mi vivienda', ca: 'Vendre o valorar el meu habitatge', en: 'Selling or valuing my home' }, comprar: { es: 'Busco vivienda', ca: 'Busco habitatge', en: 'Looking for a home' }, off: { es: 'Off market', ca: 'Off market', en: 'Off market' }, otra: { es: 'Consulta', ca: 'Consulta', en: 'Enquiry' } },
    f: {
      muni: { es: 'Municipio', ca: 'Municipi', en: 'Town' }, kind: { es: 'Tipo', ca: 'Tipus', en: 'Type' }, zone: { es: 'Zona', ca: 'Zona', en: 'Area' },
      budget: { es: 'Presupuesto', ca: 'Pressupost', en: 'Budget' }, when: { es: 'Plazos', ca: 'Terminis', en: 'Timing' },
      coord: { es: 'Necesito coordinar la venta con la compra de otra casa.', ca: 'Necessito coordinar la venda amb la compra d’una altra casa.', en: 'I need to coordinate the sale with buying another home.' },
      disc: { es: 'Prefiero una venta discreta.', ca: 'Prefereixo una venda discreta.', en: 'I would prefer a discreet sale.' },
      offSell: { es: 'Quiero vender con discreción, sin exponer la casa en portales.', ca: 'Vull vendre amb discreció, sense exposar la casa als portals.', en: 'I want to sell discreetly, without listing the home on portals.' },
      offBuy: { es: 'Me gustaría conocer propiedades off market.', ca: 'M’agradaria conèixer propietats off market.', en: 'I would like to hear about off-market properties.' },
      reach: { es: 'Contacto', ca: 'Contacte', en: 'Contact' }, sign: { es: 'Un saludo,', ca: 'Una salutació,', en: 'Kind regards,' }
    }
  };

  // ---------- formato ----------
  // miles siempre agrupados (es-ES no agrupa 4 cifras: «1265»)
  const fmt = (n) => {
    const en = L() === 'en'; const [i, d] = String(Math.round(n * 100) / 100).split('.');
    return i.replace(/\B(?=(\d{3})+(?!\d))/g, en ? ',' : '.') + (d ? (en ? '.' : ',') + d : '');
  };
  const eur = (n) => (L() === 'en' ? '€' + fmt(n) : fmt(n) + ' €');
  const m2 = (n) => n >= 10000 ? fmt(Math.round(n / 1000) / 10) + ' ha' : fmt(n) + ' m²';
  const priceTxt = (p) => p.p == null ? t(TX.ask) : (p.from ? t(TX.from) + ' ' : '') + eur(p.p);
  const plus = (p, k) => (p.plus && p.plus.includes(k) ? t(TX.more) + ' ' : '');
  const place = (p) => `${p.m} · ${t(TX.zone[p.z])}`;
  const cover = (p) => `assets/img/p/${p.id}.webp`;
  const gal = (p) => { const a = [cover(p)]; for (let i = 1; i <= p.g; i++) a.push(`assets/img/g/${p.id}-${i}.webp`); return a; };
  const P = window.PROPS || [];
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));

  // ---------- toast ----------
  let toastT;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('is-on'), 2200); }

  // ---------- cabecera ----------
  const top = $('#top');
  let lastY = scrollY;
  function onScroll() {
    const y = scrollY;
    const heroH = $('.hero').offsetHeight;
    top.classList.toggle('is-solid', y > heroH - 90);
    top.classList.toggle('is-hidden', y > heroH && y > lastY + 4 && !document.body.classList.contains('menu-open'));
    if (y < lastY - 4) top.classList.remove('is-hidden');
    lastY = y;
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // menú móvil
  const menu = $('#menu'), mbtn = $('.menu-btn');
  $$('#menu li').forEach((li, i) => li.style.setProperty('--i', i));
  function setMenu(open) {
    mbtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    menu.hidden = !open;
    menu.classList.toggle('is-open', open);
    html.style.overflow = open ? 'hidden' : '';
    if (open) $('a', menu).focus();
  }
  mbtn.addEventListener('click', () => setMenu(mbtn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); mbtn.focus(); } });
  matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  // ---------- portada ----------
  const hero = $('.hero');
  const slides = $$('.slide', hero), dots = $$('.dots button', hero);
  const DUR = 7000;
  let cur = 0, timer = null, paused = reduce;
  hero.style.setProperty('--dur', DUR / 1000 + 's');
  function show(i) {
    const prev = cur;
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('is-on', k === cur); s.classList.toggle('is-out', k === prev && k !== cur); });
    const img = $('img', slides[cur]); if (img.loading === 'lazy') img.loading = 'eager';
    dots.forEach((d, k) => { d.removeAttribute('aria-current'); if (k === cur) { void d.offsetWidth; d.setAttribute('aria-current', 'true'); } });
    schedule();
  }
  function schedule() { clearTimeout(timer); if (!paused) timer = setTimeout(() => show(cur + 1), DUR); }
  function setPaused(v) {
    paused = v; hero.classList.toggle('is-paused', v);
    const b = $('.hero__pause'); b.setAttribute('aria-label', t(v ? { es: 'Reanudar las fotografías', ca: 'Reprèn les fotografies', en: 'Resume the photos' } : { es: 'Pausar las fotografías', ca: 'Atura les fotografies', en: 'Pause the photos' }));
    schedule();
  }
  dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
  $('.hero__pause').addEventListener('click', () => setPaused(!paused));
  $('[data-open-current]').addEventListener('click', () => openSheet(slides[cur].dataset.prop, $('[data-open-current]')));
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else schedule(); });
  if (reduce) hero.classList.add('is-paused');
  // preparar la imagen siguiente cuando la primera ya está
  const first = $('img', slides[0]);
  const ready = () => { requestAnimationFrame(() => html.classList.add('is-ready')); setTimeout(() => { $$('img', hero).forEach((im) => { im.loading = 'eager'; }); }, 1500); schedule(); };
  if (first.complete) ready(); else { first.addEventListener('load', ready, { once: true }); first.addEventListener('error', ready, { once: true }); }
  setTimeout(() => html.classList.add('is-ready'), 2500);

  // ---------- cartera ----------
  let saved = store.get('mudita-sel', []).filter((id) => byId[id]);
  const state = { kind: '', zone: '', price: '', sort: 'o', onlySaved: false, shown: 9 };
  const STEP = 9;
  const grid = $('#grid');

  function buildFilters() {
    const kinds = ['casa', 'finca', 'obra', 'piso', 'terreno', 'edificio'];
    const n = (k) => P.filter((p) => !k || p.k === k).length;
    $('#f-type').innerHTML = ['', ...kinds].map((k) => `<button type="button" data-kind="${k}" aria-pressed="${state.kind === k}">${esc(k ? t(TX.kind[k]) : t(TX.all))} <small>${n(k)}</small></button>`).join('');
    const zones = ['', 'barcelona', 'maresme', 'valles-oriental', 'osona', 'bages', 'baix-llobregat', 'girona', 'costa-daurada'].filter((z) => !z || P.some((p) => p.z === z));
    $('#f-zone').innerHTML = zones.map((z) => `<option value="${z}"${state.zone === z ? ' selected' : ''}>${esc(t(TX.zone[z]))}${z ? ` (${P.filter((p) => p.z === z).length})` : ''}</option>`).join('');
  }
  $('#f-type').addEventListener('click', (e) => { const b = e.target.closest('[data-kind]'); if (!b) return; state.kind = b.dataset.kind; state.shown = STEP; $$('#f-type button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); render(true); });
  $('#f-zone').addEventListener('change', (e) => { state.zone = e.target.value; state.shown = STEP; render(true); });
  $('#f-price').addEventListener('change', (e) => { state.price = e.target.value; state.shown = STEP; render(true); });
  $('#f-sort').addEventListener('change', (e) => { state.sort = e.target.value; render(true); });
  $('#f-saved').addEventListener('click', () => { state.onlySaved = !state.onlySaved; state.shown = STEP; render(true); });
  $('#more').addEventListener('click', () => { const from = state.shown; state.shown += STEP; render(false, from); const next = grid.children[from]; if (next) $('button.prop__open', next).focus({ preventScroll: true }); });
  $('#reset').addEventListener('click', () => { Object.assign(state, { kind: '', zone: '', price: '', sort: 'o', onlySaved: false, shown: STEP }); $('#f-price').value = ''; $('#f-sort').value = 'o'; buildFilters(); render(true); });

  function list() {
    let a = P.slice();
    if (state.kind) a = a.filter((p) => p.k === state.kind);
    if (state.zone) a = a.filter((p) => p.z === state.zone);
    if (state.price) { const [lo, hi] = state.price.split('-').map((v) => (v === '' ? Infinity : +v)); a = a.filter((p) => p.p != null && p.p >= lo && p.p < (hi || Infinity)); }
    if (state.onlySaved) a = a.filter((p) => saved.includes(p.id));
    const num = (v, d) => (v == null ? d : v);
    const s = { o: (x, y) => x.o - y.o, pa: (x, y) => num(x.p, 1e12) - num(y.p, 1e12), pd: (x, y) => num(y.p, -1) - num(x.p, -1), bd: (x, y) => num(y.b, -1) - num(x.b, -1), ld: (x, y) => num(y.pl, -1) - num(x.pl, -1) }[state.sort];
    return a.sort(s);
  }

  function card(p, i) {
    const on = saved.includes(p.id);
    const data = [`<span><b>${esc(priceTxt(p))}</b></span>`];
    if (p.b) data.push(`<span>${esc(m2(p.b))} ${esc(t(TX.built))}</span>`);
    if (p.pl) data.push(`<span>${esc(plus(p, 'pl') + m2(p.pl))} ${esc(t(TX.plot))}</span>`);
    else if (p.d) data.push(`<span>${p.d} ${esc(t(TX.beds))}</span>`);
    return `<li class="prop" style="--i:${i}" data-id="${p.id}">
      <button class="prop__open" type="button" aria-label="${esc(t(TX.openAria) + ': ' + p.t)}">
        <span class="prop__fig"><img src="${cover(p)}" width="900" height="675" loading="lazy" decoding="async" alt="">
          <span class="prop__kind">${esc(t(TX.kind1[p.k]))}</span>${p.n ? `<span class="prop__flag">${esc(t(TX.flag[p.n]))}</span>` : ''}</span>
        <span class="prop__body"><span class="prop__place">${esc(place(p))}</span><span class="prop__t">${esc(p.t)}</span><span class="prop__data">${data.join('')}</span></span>
      </button>
      <button class="prop__save" type="button" aria-pressed="${on}" aria-label="${esc(t(on ? TX.unsaveAria : TX.saveAria))}"><svg class="ic"><use href="#i-${on ? 'saved' : 'save'}"/></svg></button>
    </li>`;
  }

  function render(fresh, from = 0) {
    const a = list();
    $('#count').textContent = t(TX.count)(a.length, P.length);
    const shown = a.slice(0, state.shown);
    if (fresh) grid.innerHTML = shown.map((p, i) => card(p, i)).join('');
    else grid.insertAdjacentHTML('beforeend', shown.slice(from).map((p, i) => card(p, i)).join(''));
    if (!reduce) $$('.prop', grid).slice(fresh ? 0 : from).forEach((li) => li.classList.add('is-in'));
    $('#more').hidden = a.length <= state.shown;
    $('#empty').hidden = a.length > 0;
    $('#f-saved').setAttribute('aria-pressed', String(state.onlySaved));
  }

  grid.addEventListener('click', (e) => {
    const li = e.target.closest('.prop'); if (!li) return;
    if (e.target.closest('.prop__save')) { toggleSave(li.dataset.id); return; }
    if (e.target.closest('.prop__open')) openSheet(li.dataset.id, e.target.closest('.prop__open'));
  });

  function toggleSave(id) {
    const on = !saved.includes(id);
    saved = on ? [...saved, id] : saved.filter((x) => x !== id);
    store.set('mudita-sel', saved);
    $$(`.prop[data-id="${id}"] .prop__save`).forEach((b) => { b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', t(on ? TX.unsaveAria : TX.saveAria)); $('use', b).setAttribute('href', on ? '#i-saved' : '#i-save'); });
    if (sheetId === id) sheetSaveBtn();
    toast(t(on ? TX.toastSave : TX.toastUnsave));
    updateBag(on);
    if (state.onlySaved && !on) render(true);
  }

  // barra de selección
  const bag = $('#bag');
  function updateBag(animate) {
    const n = saved.length;
    $('#f-saved-n').textContent = n;
    $('#bag-n').textContent = t(TX.bag)(n);
    $('#bag-c').textContent = n;
    const was = !bag.hidden;
    bag.hidden = n === 0;
    if (n && !was && animate) { bag.classList.remove('is-in'); void bag.offsetWidth; bag.classList.add('is-in'); }
  }
  function linkOf(p) { return SITE + p.id + '/'; }
  $('#bag-send').addEventListener('click', () => {
    const lines = saved.map((id) => byId[id]).map((p) => `· ${p.t} (${p.m}) ${priceTxt(p)}\n  ${linkOf(p)}`);
    open('https://wa.me/' + WA + '?text=' + encodeURIComponent(`${t(TX.hi)}\n${t(TX.waBag)}\n\n${lines.join('\n')}`), '_blank', 'noopener');
  });
  $('#bag-show').addEventListener('click', () => { state.onlySaved = true; state.shown = 99; render(true); $('#cartera').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });

  // ---------- ficha ----------
  const sheet = $('#sheet');
  let sheetId = null, gi = 0, gl = [], opener = null;
  function sheetSaveBtn() {
    const on = saved.includes(sheetId);
    $('#sheet-save-l').textContent = t(on ? TX.saved : TX.save);
    $('#sheet-save use').setAttribute('href', on ? '#i-saved' : '#i-save');
    $('#sheet-save').setAttribute('aria-pressed', String(on));
  }
  function openSheet(id, from) {
    const p = byId[id]; if (!p) return;
    sheetId = id; opener = from || null; gl = gal(p); gi = 0;
    $('#sheet-place').textContent = place(p);
    $('#sheet-t').textContent = p.t;
    $('#sheet-price').textContent = priceTxt(p);
    const rows = [[TX.sKind, t(TX.kind1[p.k])]];
    if (p.b) rows.push([TX.sBuilt, m2(p.b)]);
    if (p.pl) rows.push([TX.sPlot, plus(p, 'pl') + m2(p.pl)]);
    if (p.d) rows.push([TX.rooms, plus(p, 'd') + p.d]);
    if (p.ba) rows.push([TX.baths, p.ba]);
    if (p.s) rows.push([TX.sState, t(TX.state[p.s])]);
    rows.push([TX.sZone, t(TX.zone[p.z])]);
    $('#sheet-spec').innerHTML = rows.map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('#sheet-note').textContent = p.n ? t(TX.note[p.n]) : '';
    $('#sheet-note').hidden = !p.n;
    $('#sheet-tag').hidden = !p.n; if (p.n) $('#sheet-tag').textContent = t(TX.flag[p.n]);
    $('#sheet-wa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(`${t(TX.hi)}\n${t(TX.waOne)(p.t)}\n${linkOf(p)}\n${t(TX.waOneEnd)}`);
    $('#sheet-link').href = linkOf(p);
    $('#sheet-thumbs').innerHTML = gl.map((src, i) => `<button type="button" aria-label="${esc(t(TX.photo)(i + 1, gl.length))}"${i === 0 ? ' aria-current="true"' : ''}><img src="${src}" alt="" loading="lazy" width="120" height="90"></button>`).join('');
    $('#sheet-thumbs').hidden = gl.length < 2;
    $$('.sheet__nav').forEach((b) => { b.hidden = gl.length < 2; });
    sheetSaveBtn();
    photo(0);
    if (sheet.open) return;
    if (typeof sheet.showModal === 'function') sheet.showModal(); else sheet.setAttribute('open', '');
    $('.sheet__x').focus();
  }
  function photo(i) {
    gi = (i + gl.length) % gl.length;
    const img = $('#sheet-img');
    img.classList.add('is-loading');
    img.onload = () => img.classList.remove('is-loading');
    img.src = gl[gi];
    img.alt = `${byId[sheetId].t} · ${t(TX.photo)(gi + 1, gl.length)}`;
    $$('#sheet-thumbs button').forEach((b, k) => { if (k === gi) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } else b.removeAttribute('aria-current'); });
    if (gl[gi + 1]) { const pre = new Image(); pre.src = gl[gi + 1]; }
  }
  $('#sheet-thumbs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) photo($$('#sheet-thumbs button').indexOf(b)); });
  $$('.sheet__nav').forEach((b) => b.addEventListener('click', () => photo(gi + +b.dataset.step)));
  sheet.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') photo(gi + 1); if (e.key === 'ArrowLeft') photo(gi - 1); });
  $('[data-close]', sheet).addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener('close', () => { if (opener && document.contains(opener)) opener.focus(); });
  $('#sheet-save').addEventListener('click', () => toggleSave(sheetId));
  // swipe en móvil
  let sx = null;
  $('.sheet__view').addEventListener('pointerdown', (e) => { sx = e.clientX; });
  $('.sheet__view').addEventListener('pointerup', (e) => { if (sx != null && Math.abs(e.clientX - sx) > 40) photo(gi + (e.clientX < sx ? 1 : -1)); sx = null; });

  // ---------- vendidas ----------
  // orden: primero las fincas, masías y casas con más carácter; el índice es la foto s<i>.webp
  const SOLD = [
    [25, 'Tavertet · Finca', 'Diez hectáreas, licencia turística y el paisaje de Osona alrededor.'],
    [21, 'Tavertet · Masía', 'Piedra, bosque y el Pantano de Sau a pocos pasos.'],
    [4, 'Sant Celoni · Casa modernista', 'Hierro forjado, madera tallada y una terraza mirando al Montnegre.'],
    [3, 'Fogars de Montclús · Masía', 'Piedra, pinos y el Tordera al lado: un antiguo hostal en el Montseny.'],
    [6, 'Palamós · Apartamento', 'Una terraza larga, el mar al fondo y los tejados del pueblo.'],
    [22, 'Tordera · Casa con piscina', 'Vistas al Mediterráneo desde una casa reformada con criterio.'],
    [16, 'Breda · Masía', 'Piedra, campos y el Montseny cerca: Can Sarola sigue su historia.'],
    [10, 'Gualba · Casa con jardín', 'Un magnolio en flor frente a la puerta y el Montseny desde el balcón.'],
    [2, 'Sant Pere de Vilamajor · Casa con piscina', 'Madera, piedra y un jardín a los pies del Montseny.'],
    [8, 'Llinars del Vallès · Casa con piscina', 'Piedra, jardín y bosque detrás, a media ladera.'],
    [7, 'Manlleu · Casa de pueblo', 'Una casa de 1900 con portal, jardín y otra vida por delante.'],
    [23, "L'Ametlla del Vallès · Casa", 'Una casa entre pinos, con vistas abiertas sobre El Serrat.'],
    [24, 'Argentona · Casa', 'Un porche acristalado y espacio de sobra en Les Ginesteres.'],
    [15, 'Barcelona · Apartamento', 'Un jardín con piscina a los pies del Turó de la Rovira.'],
    [14, 'Breda · Apartamento', 'Una terraza con el Montseny enfrente y el campanario al fondo.'],
    [18, 'Canet de Mar · Planta baja', 'Una terraza donde la vida sale fuera, cerca del mar.'],
    [19, 'Cubelles · Ático', 'Una terraza privada con toldo para comer al aire libre.'],
    [12, 'Cunit · Casa adosada', 'Contraventanas verdes, un patio al sol y el mar a pocos minutos.'],
    [9, 'Roda de Ter · Casa de pueblo', 'Una casa en esquina con dos entradas y el pueblo a la puerta.'],
    [13, 'Campins · Terreno urbano', 'Una ladera frente al Montseny donde ahora empieza una casa.'],
    [17, 'Gualba · Casa con piscina', 'Un porche, un jardín y el Montseny al otro lado.'],
    [20, 'Tordera · Planta baja con jardín', 'Un jardín propio para que la vida continúe fuera.'],
    [11, 'Granollers · Apartamento tríplex', 'Una buhardilla con claraboya y su propio baño, en pleno Vallès.'],
    [5, 'Palau-solità i Plegamans · Casa con piscina', 'Todo en una planta, con el jardín a la puerta.'],
    [1, "L'Ametlla del Vallès · Terreno", 'Mil metros y todo el Vallès por delante.'],
    [0, 'Mataró · Local', 'Planta baja diáfana, a pie de calle.']
  ];
  const sold = $('#sold');
  sold.innerHTML = SOLD.map(([i, a, b]) => `<li><img src="assets/img/s/s${i}.webp" width="720" height="540" loading="lazy" decoding="async" alt=""><h3>${esc(a)}</h3><p lang="es">${esc(b)}</p></li>`).join('');
  function soldStep() { const li = sold.children[0]; return li ? li.getBoundingClientRect().width + parseFloat(getComputedStyle(sold).columnGap || 24) : 300; }
  function soldInfo() {
    const w = soldStep(); const vis = Math.max(1, Math.floor((sold.clientWidth + 8) / w));
    const a = Math.min(SOLD.length, Math.round(sold.scrollLeft / w) + 1); const b = Math.min(SOLD.length, a + vis - 1);
    $('#sold-n').textContent = t(TX.soldN)(a, b, SOLD.length);
    $('[data-strip="-1"]').disabled = sold.scrollLeft < 4;
    $('[data-strip="1"]').disabled = sold.scrollLeft + sold.clientWidth >= sold.scrollWidth - 4;
  }
  $$('[data-strip]').forEach((b) => b.addEventListener('click', () => { const vis = Math.max(1, Math.floor((sold.clientWidth + 8) / soldStep())); sold.scrollBy({ left: +b.dataset.strip * soldStep() * vis, behavior: reduce ? 'auto' : 'smooth' }); }));
  let st; sold.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(soldInfo, 60); }, { passive: true });
  addEventListener('resize', soldInfo);

  // ---------- compositor ----------
  const form = $('#form');
  let mode = 'vender';
  function setMode(m, focus) {
    mode = m;
    $$('.tabs [role="tab"]').forEach((b) => { const on = b.dataset.mode === m; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on) form.setAttribute('aria-labelledby', b.id); });
    $$('[data-for]', form).forEach((el) => { el.hidden = !el.dataset.for.split(' ').includes(m); });
    if (focus) $('.tabs [aria-selected="true"]').focus();
  }
  $('.tabs').addEventListener('click', (e) => { const b = e.target.closest('[role="tab"]'); if (b) setMode(b.dataset.mode); });
  $('.tabs').addEventListener('keydown', (e) => {
    const tabs = $$('.tabs [role="tab"]'); const i = tabs.findIndex((b) => b.getAttribute('aria-selected') === 'true');
    const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (j == null) return; e.preventDefault(); setMode(tabs[(j + tabs.length) % tabs.length].dataset.mode, true);
  });
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-compose]'); if (a) setMode(a.dataset.compose); });
  setMode('vender');

  function message() {
    const f = new FormData(form); const g = (k) => (f.get(k) || '').toString().trim();
    const optText = (name) => { const s = form.elements[name]; return s && s.value ? s.options[s.selectedIndex].text : ''; };
    const out = [t(TX.hi), '', t(TX.subj[mode])];
    const add = (k, v) => { if (v) out.push(`${t(TX.f[k])}: ${v}`); };
    if (mode === 'vender') { add('muni', g('muni')); add('kind', optText('kind')); add('when', optText('when')); if (f.get('coord')) out.push(t(TX.f.coord)); if (f.get('discreet')) out.push(t(TX.f.disc)); }
    if (mode === 'comprar') { add('zone', optText('zone')); add('kind', optText('kind')); add('budget', g('budget')); add('when', optText('when')); }
    if (mode === 'off') out.push(t(g('offmode') === 'buy' ? TX.f.offBuy : TX.f.offSell));
    if (g('msg')) out.push('', g('msg'));
    out.push('', t(TX.f.sign), g('name'));
    if (g('reach')) out.push(`${t(TX.f.reach)}: ${g('reach')}`);
    return out.join('\n');
  }
  function check() {
    const err = $('#form-err'); const name = form.elements.name; const muni = form.elements.muni;
    [name, muni].forEach((el) => el.removeAttribute('aria-invalid'));
    let msg = '';
    if (mode === 'vender' && !muni.value.trim()) { msg = t(TX.errMuni); muni.setAttribute('aria-invalid', 'true'); muni.focus(); }
    else if (!name.value.trim()) { msg = t(TX.errName); name.setAttribute('aria-invalid', 'true'); name.focus(); }
    err.hidden = !msg; err.textContent = msg;
    return !msg;
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!check()) return;
    const how = e.submitter ? e.submitter.dataset.send : 'wa';
    const text = message();
    if (how === 'wa') open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    else if (how === 'mail') location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Muditā · ' + t(TX.subj[mode]))}&body=${encodeURIComponent(text)}`;
    else { try { await navigator.clipboard.writeText(text); toast(t(TX.copied)); } catch (_) { prompt('', text); } }
  });

  // ---------- horario (hora de Madrid) ----------
  const HOURS = { 1: [540, 1200], 2: [540, 1200], 3: [540, 1200], 4: [540, 1200], 5: [540, 1200], 6: [540, 840] };
  function hours() {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const g = (k) => (parts.find((p) => p.type === k) || {}).value;
    const wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[g('weekday')];
    const min = +g('hour') * 60 + +g('minute');
    const h = HOURS[wd]; const open = !!h && min >= h[0] && min < h[1];
    const el = $('#now'); el.textContent = t(open ? TX.open : TX.closed); el.classList.toggle('is-open', open);
    const rows = $$('.hours dl div'); rows.forEach((r) => r.classList.remove('is-today'));
    (wd === 0 ? rows[2] : wd === 6 ? rows[1] : rows[0]).classList.add('is-today');
  }
  setInterval(hours, 60000);

  // ---------- apariciones ----------
  const revealEls = $$('.head, .h2--c, .door, .path, .quote, .quotes li, .people li, .net, .faq__cols, .off__fig, .off__txt, .method__txt, .buy__txt, .plan li, .collage img, .compose, .card');
  if (!reduce && 'IntersectionObserver' in window) {
    revealEls.forEach((el) => el.setAttribute('data-reveal', ''));
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-seen'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
    setTimeout(() => revealEls.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-seen'); }), 3000);
  }

  // ---------- idioma ----------
  document.addEventListener('langchange', () => {
    buildFilters(); render(true); updateBag(false); soldInfo(); hours(); setPaused(paused);
    if (sheet.open && sheetId) openSheet(sheetId, opener);
    $('#f-saved-n').textContent = saved.length;
  });
  $('#year').textContent = new Date().getFullYear();
  if (!window.I18N) { buildFilters(); render(true); updateBag(false); soldInfo(); hours(); }
})();
