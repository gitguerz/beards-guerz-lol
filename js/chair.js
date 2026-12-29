// Beards & Shears Barber Shop — Interactive Chair Ticket Builder, Live Hours & Instant EN/ES Switcher
(() => {
  const root = document.documentElement;
  const serviceBtns = [...document.querySelectorAll('[data-svc]')];
  const fadeBtns = [...document.querySelectorAll('[data-fade]')];
  const langBtns = [...document.querySelectorAll('[data-lang-toggle]')];
  const ticketMain = document.getElementById('ticket-main');
  const ticketSub = document.getElementById('ticket-sub');

  let lang = 'en';
  let activeSvc = 'fade';
  let activeFade = 'skin';

  const SERVICES = {
    fade:  { price: '$30', mins: 25, en: 'Haircut / Skin Fade', es: 'Corte / Skin Fade' },
    combo: { price: '$40', mins: 30, en: 'Haircut & Beard', es: 'Corte y Barba' },
    full:  { price: '$50', mins: 60, en: 'Full Service Haircut', es: 'Corte Servicio Completo' },
    beard: { price: '$20', mins: 15, en: 'Beard or Line-Up', es: 'Barba o Cerquillo' },
    kids:  { price: '$25', mins: 25, en: "Kids' Cut", es: 'Corte de Niño' },
    shave: { price: '$30', mins: 20, en: 'Head Shave', es: 'Afeitado de Cabeza' }
  };

  const FADES = {
    skin:    { en: 'Skin #0', es: 'Piel #0' },
    low:     { en: 'Low Fade', es: 'Fade Bajo' },
    mid:     { en: 'Mid Fade', es: 'Fade Medio' },
    high:    { en: 'High Fade', es: 'Fade Alto' },
    classic: { en: 'Classic Taper', es: 'Taper Clásico' }
  };

  const I18N = {
    en: {
      nav_why: 'The Shop',
      nav_menu: 'Chair Menu',
      nav_reviews: 'Reviews',
      nav_visit: 'Visit',
      call_cta: 'Call 845-565-5650',
      rating_text: '4.8 from 200 Google reviews',
      hero_title: 'Fresh fades. Sharp lines. Hablamos español.',
      hero_lead: 'A Dominican barbershop on South Plank Road in Gardnertown. Walk in or book on Booksy, grab a cold drink, and leave with a cut that matches what you pictured.',
      book_booksy: 'Book on Booksy',
      directions: 'Get directions',
      fact_open_l: 'Open',
      fact_open_v: 'Mon – Sat',
      fact_walk_l: 'Walk-ins',
      fact_walk_v: 'Welcome',
      fact_kids_l: 'Kids',
      fact_kids_v: 'Little-man cuts',
      fact_late_l: 'Open late',
      fact_late_v: 'Till 7 PM',
      qj_eyebrow: 'Ready for the chair?',
      qj_meta: '47 S Plank Rd · Walk-ins & Booksy',
      qj_menu: 'Chair Menu',
      qj_reviews: 'Reviews',
      qj_hours: 'Hours & Map',
      builder_title: 'Build your chair ticket',
      builder_tag: 'Booksy Pricing',
      builder_step1: '1. Pick your service',
      builder_step2: '2. Pick your fade or taper',
      book_this: 'Book on Booksy',
      why_eyebrow: 'Why Beards & Shears',
      why_title: 'Your new go-to chair.',
      why_lead: 'Skilled barbers, zero rush, cold drinks in the fridge, and clean blends for the whole family.',
      why1_t: 'Blends that blend',
      why1_p: 'Smooth fades with zero harsh lines. Show a photo and they dial it right in.',
      why2_t: 'Never rushed',
      why2_p: 'Barbers like Wander, Arsenio, Johnny, and Emilio take their time and get every edge sharp.',
      why3_t: 'The vibe',
      why3_p: 'Cold drinks, snacks, and Dominican music while you wait—plus wheelchair-accessible entry and parking.',
      why4_t: 'The whole family',
      why4_p: "From your toddler's first cut to a hot-towel full service and razor beard lineup.",
      menu_eyebrow: 'Services & Prices',
      menu_title: 'The chair menu.',
      svc1_n: 'Haircut or skin fade',
      svc1_d: 'Skin fades, tapers, and classic scissor or clipper cuts.',
      svc2_n: 'Haircut & beard',
      svc2_d: 'Full haircut paired with a sculpted, razor-sharp beard.',
      svc3_n: 'Full service haircut',
      svc3_d: 'Precision cut, eyebrow grooming, crisp line-up, and a relaxing hot towel finish.',
      svc4_n: 'Beard or line-up',
      svc4_d: 'Shaped, sharp, and clean between full cuts.',
      svc5_n: "Kids' haircut",
      svc5_d: 'Patient barbers, clean blends, happy little clients.',
      svc6_n: 'Head shave',
      svc6_d: 'Smooth razor or foil finish with warm lather.',
      menu_note_pre: 'Live prices from the shop’s ',
      menu_note_link: 'Booksy page',
      menu_note_post: ', where you can book anytime.',
      steps_eyebrow: 'Getting a cut',
      steps_title: 'Ticket, chair, mirror.',
      step1_b: 'Book on Booksy or walk in.',
      step1_t: ' Call 845-565-5650 or roll right up to 47 S Plank Rd.',
      step2_b: 'Show what you want.',
      step2_t: ' Bring a photo or pick your fade style—English or Español.',
      step3_b: 'Walk out fresh.',
      step3_t: ' Open Monday through Saturday until 7 PM.',
      rev_eyebrow: 'Reviews',
      rev_title: '4.8 stars from 200 reviews.',
      rev_read: 'Read all reviews on Google',
      rev_write: 'Leave a review',
      visit_eyebrow: 'Visit',
      visit_title: 'Fresh on South Plank Road.',
      visit_area: 'In the Gardnertown part of Newburgh—easy to reach from New Windsor, Middlehope, and Marlboro.',
      call_now: 'Call now',
      mon_fri: 'Monday – Friday',
      sat: 'Saturday (Early Open)',
      sun: 'Sunday',
      closed_word: 'Closed',
      ab_book: 'Book',
      ab_call: 'Call',
      ab_dir: 'Directions'
    },
    es: {
      nav_why: 'La Barbería',
      nav_menu: 'Precios',
      nav_reviews: 'Reseñas',
      nav_visit: 'Horario',
      call_cta: 'Llamar 845-565-5650',
      rating_text: '4.8 estrellas · 200 reseñas en Google',
      hero_title: 'Fades limpios. Líneas precisas. Hablamos español.',
      hero_lead: 'Barbería dominicana en South Plank Road, Gardnertown. Ven sin cita o reserva en Booksy, toma una bebida fría y sal con el corte exacto que quieres.',
      book_booksy: 'Reservar en Booksy',
      directions: 'Cómo llegar',
      fact_open_l: 'Abierto',
      fact_open_v: 'Lun – Sáb',
      fact_walk_l: 'Sin cita',
      fact_walk_v: 'Bienvenidos',
      fact_kids_l: 'Niños',
      fact_kids_v: 'Cortes infantiles',
      fact_late_l: 'Hasta tarde',
      fact_late_v: 'Hasta las 7 PM',
      qj_eyebrow: '¿Listo para tu corte?',
      qj_meta: '47 S Plank Rd · Sin cita o Booksy',
      qj_menu: 'Precios',
      qj_reviews: 'Reseñas',
      qj_hours: 'Horario',
      builder_title: 'Arma tu turno en la silla',
      builder_tag: 'Precios Booksy',
      builder_step1: '1. Elige tu servicio',
      builder_step2: '2. Elige tu fade o taper',
      book_this: 'Reservar en Booksy',
      why_eyebrow: 'Por qué Beards & Shears',
      why_title: 'Tu nueva barbería fija.',
      why_lead: 'Barberos con experiencia, sin apuros, bebidas frías y degradados limpios para toda la familia.',
      why1_t: 'Degradados limpios',
      why1_p: 'Fades suaves sin líneas marcadas. Muestra una foto y lo dejan tal cual.',
      why2_t: 'Sin apuros',
      why2_p: 'Barberos como Wander, Arsenio, Johnny y Emilio se toman el tiempo en cada detalle.',
      why3_t: 'Buen ambiente',
      why3_p: 'Bebidas frías, snacks y música dominicana mientras esperas, con entrada y estacionamiento accesibles.',
      why4_t: 'Para toda la familia',
      why4_p: 'Desde el primer corte de tu niño hasta servicio completo con toalla caliente y barba a navaja.',
      menu_eyebrow: 'Servicios y Precios',
      menu_title: 'Menú de la silla.',
      svc1_n: 'Corte o skin fade',
      svc1_d: 'Skin fades, tapers y cortes clásicos con tijera o máquina.',
      svc2_n: 'Corte y barba',
      svc2_d: 'Corte completo más barba perfilada y marcada a navaja.',
      svc3_n: 'Corte servicio completo',
      svc3_d: 'Corte de precisión, cejas, cerquillo limpio y toalla caliente relajante.',
      svc4_n: 'Barba o cerquillo',
      svc4_d: 'Perfilado limpio y rápido entre cortes completos.',
      svc5_n: 'Corte de niño',
      svc5_d: 'Barberos pacientes, degradados limpios y niños contentos.',
      svc6_n: 'Afeitado de cabeza',
      svc6_d: 'Acabado suave con navaja o máquina y espuma tibia.',
      menu_note_pre: 'Precios reales de nuestra ',
      menu_note_link: 'página de Booksy',
      menu_note_post: ', donde puedes reservar a cualquier hora.',
      steps_eyebrow: 'Cómo funciona',
      steps_title: 'Ticket, silla, espejo.',
      step1_b: 'Reserva en Booksy o llega sin cita.',
      step1_t: ' Llama al 845-565-5650 o pasa por 47 S Plank Rd.',
      step2_b: 'Muestra lo que buscas.',
      step2_t: ' Trae una foto o elige tu estilo—en Español o Inglés.',
      step3_b: 'Sal fresco.',
      step3_t: ' Abierto de lunes a sábado hasta las 7 PM.',
      rev_eyebrow: 'Reseñas',
      rev_title: '4.8 estrellas en 200 reseñas.',
      rev_read: 'Ver todas las reseñas en Google',
      rev_write: 'Escribir una reseña',
      visit_eyebrow: 'Visítanos',
      visit_title: 'Fresco en South Plank Road.',
      visit_area: 'En Gardnertown, Newburgh—fácil de llegar desde New Windsor, Middlehope y Marlboro.',
      call_now: 'Llamar ahora',
      mon_fri: 'Lunes – Viernes',
      sat: 'Sábado (Abre temprano)',
      sun: 'Domingo',
      closed_word: 'Cerrado',
      ab_book: 'Reservar',
      ab_call: 'Llamar',
      ab_dir: 'Mapa'
    }
  };

  function updateTicket(emit) {
    const svc = SERVICES[activeSvc];
    const fade = FADES[activeFade];
    if (ticketMain && ticketSub) {
      ticketMain.textContent = `${svc[lang]} · ${svc.price}`;
      const minLabel = lang === 'es' ? `${svc.mins} min aprox.` : `~${svc.mins} min`;
      ticketSub.textContent = `${fade[lang]} · ${minLabel}`;
    }
    serviceBtns.forEach((b) => {
      const k = b.dataset.svc;
      b.setAttribute('aria-pressed', String(k === activeSvc));
      const labelEl = b.querySelector('span');
      if (labelEl && SERVICES[k]) labelEl.textContent = SERVICES[k][lang];
    });
    fadeBtns.forEach((b) => {
      const k = b.dataset.fade;
      b.setAttribute('aria-pressed', String(k === activeFade));
      if (FADES[k]) b.textContent = FADES[k][lang];
    });
    if (emit) {
      window.dispatchEvent(
        new CustomEvent('beards:ticket', { detail: { service: activeSvc, fade: activeFade } })
      );
    }
  }

  serviceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSvc = btn.dataset.svc;
      updateTicket(true);
    });
  });

  fadeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFade = btn.dataset.fade;
      updateTicket(true);
    });
  });

  // Live Newburgh, NY Mon-Sat shop status (Mon-Fri 9-7, Sat 8-7, Sun Closed)
  function updateHoursStatus() {
    const now = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
      month: 'numeric',
      day: 'numeric'
    }).formatToParts(new Date());

    const part = (t) => now.find((p) => p.type === t).value;
    const mins = +part('hour') * 60 + +part('minute');
    const day = part('weekday');
    const date = `${part('month')}/${part('day')}`;
    const hours = day === 'Sun' ? null : day === 'Sat' ? [480, 1140] : [540, 1140];
    const holiday = ['1/1', '7/4', '12/25'].includes(date);
    const isOpen = !holiday && Boolean(hours && mins >= hours[0] && mins < hours[1]);

    const pill = document.getElementById('status-pill');
    const pillText = document.getElementById('status-text');
    if (pill && pillText) {
      pill.dataset.state = holiday ? 'closed' : isOpen ? 'open' : 'closed';
      if (lang === 'es') {
        pillText.textContent = holiday ? 'Feriado' : isOpen ? 'Abierto ahora' : 'Cerrado ahora';
      } else {
        pillText.textContent = holiday ? 'Holiday' : isOpen ? 'Open now' : 'Closed now';
      }
    }
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    langBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(lang === 'es'));
      btn.textContent = lang === 'es' ? 'English' : 'Español';
    });
    updateTicket(false);
    updateHoursStatus();
    if (window.beardsMotion && window.beardsMotion.refreshLabels) {
      window.beardsMotion.refreshLabels();
    }
    if (window.beardsDrawer && window.beardsDrawer.refresh) {
      window.beardsDrawer.refresh();
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLang(lang === 'en' ? 'es' : 'en');
    });
  });

  updateTicket(false);
  updateHoursStatus();
})();
