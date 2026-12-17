'use strict';
(() => {
  const list = $('rlist');
  if (!list) return;

  // La hoja sustituye la selección local. Places siempre tiene prioridad para Google.
  let selection = OPINIONES;
  let places = null;
  const googleReview = r => ['google','google maps'].includes(key(r.fuente));
  const facebookReview = r => key(r.fuente) === 'facebook';
  const stars = r => {
    const n = Number(r.estrellas);
    return Number.isInteger(n) && n >= 1 && n <= 5 ? n : 0;
  };

  function card(r) {
    const name = r.nombre || 'Cliente';
    const initial = Array.from(name.trim())[0] || '?';
    const n = stars(r);
    const rating = n
      ? `<span class="stars" role="img" aria-label="${n} de 5 estrellas">${'★'.repeat(n)}</span>`
      : `<span class="stars recommend">${facebookReview(r) ? 'Recomienda Mea Culpa' : ''}</span>`;
    const source = /^https:\/\/[^\s<>]+$/i.test(r.enlace || '')
      ? `<a href="${esc(r.enlace)}" target="_blank" rel="noopener noreferrer">${esc(r.fuente || 'Ver reseña')} ↗</a>`
      : `<span>${esc(r.fuente)}</span>`;
    return `<article class="rv">
      <div class="rv-head"><span class="av" aria-hidden="true">${esc(initial.toUpperCase())}</span>
        <div><strong>${esc(name)}</strong><small>${esc(r.fecha)}</small></div>
      </div>
      <blockquote>“${esc(r.opinion)}”</blockquote>
      <div class="rv-base">${rating}${source}</div>
    </article>`;
  }

  function draw() {
    const rows = places?.reviews.length
      ? [...places.reviews, ...selection.filter(r => !googleReview(r))]
      : selection;
    const scores = rows.filter(googleReview).map(stars).filter(Boolean);
    const count = places?.count ?? scores.length;
    const average = places?.rating ?? (scores.length ? scores.reduce((a,b) => a+b) / scores.length : null);
    $('gscore').textContent = average ? average.toFixed(1) : '';
    $('gcount').textContent = count ? count + (count === 1 ? ' reseña' : ' reseñas') : 'Ver reseñas';
    if (selection !== OPINIONES) {
      const fb = rows.filter(facebookReview).length;
      $('fcount').textContent = fb ? fb + (fb === 1 ? ' opinión' : ' opiniones') : 'Ver opiniones';
    }
    list.innerHTML = rows.filter(r => r.opinion).map(card).join('');
  }

  async function fromSheet() {
    const response = await fetch(OPINIONES_CSV, {credentials:'omit',referrerPolicy:'no-referrer'});
    if (!response.ok) return;
    const rows = parseCSV(await response.text()).filter(r => r.opinion);
    if (rows.length) {
      selection = rows;
      draw();
    }
  }

  async function fromPlaces() {
    const cacheKey = 'mc-reviews-' + PLACE_ID;
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey));
      if (Array.isArray(cached?.data?.reviews) && Date.now() - cached.time < 30 * 60 * 1000) {
        places = cached.data;
        draw();
        return;
      }
    } catch {}
    if (!window.google?.maps?.importLibrary) {
      await new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(GOOGLE_MAPS_KEY) + '&v=weekly&language=es&loading=async&callback=__mcMaps';
        window.__mcMaps = () => { delete window.__mcMaps; resolve(); };
        script.onerror = () => { delete window.__mcMaps; reject(); };
        document.head.appendChild(script);
      });
    }
    const {Place} = await window.google.maps.importLibrary('places');
    const place = new Place({id:PLACE_ID, requestedLanguage:'es'});
    await place.fetchFields({fields:['rating','userRatingCount','reviews']});
    const reviews = (place.reviews || []).map(r => ({
      nombre:r.authorAttribution?.displayName,
      opinion:r.originalText || r.text,
      estrellas:r.rating,
      fuente:'Google',
      fecha:r.relativePublishTimeDescription,
      enlace:r.googleMapsURI || 'https://www.google.com/maps/place/?q=place_id:' + encodeURIComponent(PLACE_ID)
    })).filter(r => r.opinion);
    places = {rating:place.rating, count:place.userRatingCount, reviews};
    draw();
    try {
      localStorage.setItem(cacheKey, JSON.stringify({time:Date.now(),data:places}));
    } catch {}
  }

  draw();
  if (OPINIONES_CSV) fromSheet().catch(() => {});
  if (GOOGLE_MAPS_KEY && PLACE_ID) fromPlaces().catch(() => {});
})();
