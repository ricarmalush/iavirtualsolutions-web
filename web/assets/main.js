// VirtuAI Solutions — interacción
// =====================================================================
//  CONFIGURACIÓN: cambia solo estos valores
// =====================================================================
var CONFIG = {
  // Número de WhatsApp con prefijo de país, sin "+" ni espacios. Ej.: "34612345678"
  whatsapp: '34634758400',
  whatsappText: 'Hola, me interesa saber más sobre los agentes de IA para mi negocio.',
  // Página de citas de Google Calendar (Calendar > Programación de citas > Compartir > "Insertar en sitio web":
  // copia SOLO la dirección que hay dentro de src="..."). Ej.:
  // "https://calendar.google.com/calendar/appointments/schedules/AcZssZ...?gv=true"
  googleCalendar: '',
  // Número de prueba del agente de voz, con prefijo de país. Ej.: "34912345678". Vacío = el botón no se muestra.
  demoPhone: ''
};
// Si un valor está vacío, el botón lleva al formulario de contacto.
// =====================================================================

(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Enlaces de WhatsApp y reserva ----------
  function setLinks(selector, url) {
    if (!url) return;
    document.querySelectorAll(selector).forEach(function (a) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  if (CONFIG.whatsapp) {
    setLinks('.js-wa', 'https://wa.me/' + CONFIG.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(CONFIG.whatsappText));
  }

  if (CONFIG.demoPhone) {
    document.querySelectorAll('.js-demo-call').forEach(function (a) {
      a.href = 'tel:+' + CONFIG.demoPhone.replace(/\D/g, '');
      a.hidden = false;
    });
  }

  // ---------- Agenda de Google (se carga solo al pulsar, por privacidad) ----------
  var calBtn = document.getElementById('load-calendar');
  if (calBtn) {
    var cal = (CONFIG.googleCalendar || '').trim();
    if (!/^https:\/\/calendar\.google\.com\//.test(cal)) {
      calBtn.textContent = 'Déjanos tus datos y te llamamos';
      document.getElementById('calendar-note').textContent = 'Déjanos tus datos en el formulario o escríbenos por WhatsApp y acordamos contigo día y hora.';
      calBtn.addEventListener('click', function () {
        document.getElementById('formulario').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    } else {
      if (cal.indexOf('gv=true') === -1) cal += (cal.indexOf('?') === -1 ? '?' : '&') + 'gv=true';
      calBtn.addEventListener('click', function () {
        var f = document.createElement('iframe');
        f.src = cal;
        f.title = 'Agenda de citas de VirtuAI Solutions (Google Calendar)';
        f.loading = 'lazy';
        var box = document.getElementById('calendar-box');
        box.appendChild(f);
        document.getElementById('calendar-consent').remove();
      });
    }
  }

  // ---------- Año del pie ----------
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Menú móvil ----------
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // ---------- Animaciones al hacer scroll ----------
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // ---------- Conversación animada de WhatsApp ----------
  var chat = document.getElementById('wa-chat');
  var sub = document.getElementById('wa-sub');
  if (chat && !reduceMotion) {
    var script = Array.prototype.map.call(chat.querySelectorAll('.msg'), function (m) {
      return { html: m.outerHTML, out: m.classList.contains('out') };
    });
    var day = '<span class="wa-day">HOY</span>';
    var timers = [];
    var running = false;

    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function add(html) {
      var t = document.createElement('div');
      t.innerHTML = html;
      var el = t.firstElementChild;
      chat.appendChild(el);
      return el;
    }
    function play() {
      running = true;
      chat.innerHTML = day;
      var t = 600;
      script.forEach(function (m) {
        if (m.out) {
          later(function () {
            sub.textContent = 'escribiendo…';
            sub.className = 'typing-label';
            add('<div class="typing"><i></i><i></i><i></i></div>');
          }, t);
          t += 1400;
          later(function () {
            var ty = chat.querySelector('.typing');
            if (ty) ty.remove();
            sub.textContent = 'en línea';
            sub.className = '';
            add(m.html);
          }, t);
          t += 1500;
        } else {
          later(function () { add(m.html); }, t);
          t += 1700;
        }
      });
      later(function () { running = false; play(); }, t + 4500); // repetir en bucle
    }
    function stop() {
      timers.forEach(clearTimeout);
      timers = [];
      running = false;
    }
    // Solo se anima cuando el móvil está en pantalla
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { if (!running) play(); } else { stop(); }
      }, { threshold: 0.3 }).observe(chat);
    } else {
      play();
    }
  }

  // ---------- Formulario de contacto (Web3Forms) ----------
  var form = document.getElementById('contact-form');
  if (!form) return;
  var errBox = document.getElementById('form-error');

  // UTMs guardadas durante la visita (sessionStorage, no cookies)
  var params = new URLSearchParams(window.location.search);
  var campos = { utm_source: 'campana_origen', utm_medium: 'campana_medio', utm_campaign: 'campana_nombre' };
  Object.keys(campos).forEach(function (k) {
    var v = params.get(k);
    try { if (v) sessionStorage.setItem(k, v); else v = sessionStorage.getItem(k); } catch (e) {}
    if (v && form.elements[campos[k]]) form.elements[campos[k]].value = v.slice(0, 100);
  });
  if (form.elements.pagina) form.elements.pagina.value = window.location.href.split('#')[0];

  function showError(msg) { errBox.textContent = msg; errBox.classList.add('show'); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errBox.classList.remove('show');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form.elements.botcheck.checked) return; // bot
    if (form.elements.access_key.value.indexOf('TU_ACCESS_KEY') === 0) {
      showError('El formulario aún no está configurado. Escríbenos a administracion@iavirtualsolutions.com.');
      return;
    }
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Enviando…';

    var data = Object.fromEntries(new FormData(form));
    data.name = data.nombre;
    data.replyto = data.email;
    data.subject = 'Nuevo contacto: ' + data.negocio + ' (' + data.sector + ')';

    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.success) throw new Error(j.message);
        form.reset();
        form.classList.add('sent');
        form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        document.getElementById('thanks').focus({ preventScroll: true });
      })
      .catch(function () {
        showError('No se ha podido enviar. Inténtalo de nuevo o escríbenos a administracion@iavirtualsolutions.com.');
      })
      .finally(function () { btn.disabled = false; btn.innerHTML = label; });
  });
})();
