/* OrchidByte Solutions: site behaviour. Plain JavaScript, no dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'ob_theme_v2';
  var WHATSAPP = '2348156661246';
  var EMAIL = 'info@orchidbyte.com.ng';
  var THEME_COLORS = { light: '#f2f2ef', dark: '#0e0e0e' };
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var liveRegion = null;
  function announce(msg) {
    if (!liveRegion) {
      liveRegion = document.createElement('p');
      liveRegion.className = 'visually-hidden';
      liveRegion.setAttribute('aria-live', 'polite');
      document.body.appendChild(liveRegion);
    }
    liveRegion.textContent = '';
    window.setTimeout(function () { liveRegion.textContent = msg; }, 60);
  }

  /* ---------- Theme: saved choice, else the device setting, else light ---------- */
  var themeButtons = $$('[data-theme-toggle]');
  var themeMetas = $$('meta[name="theme-color"]');
  var savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) {}
  // The previous site wrote "dark" for every visitor; that value was never a real choice.
  try { localStorage.removeItem('ob_theme'); } catch (e) {}

  function syncTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      var state = $('.state', btn);
      if (state) state.textContent = dark ? 'ON' : 'OFF';
    });
  }

  function paintChrome(theme) {
    themeMetas.forEach(function (m) { m.setAttribute('content', THEME_COLORS[theme]); });
  }

  if (savedTheme === 'dark' || savedTheme === 'light') paintChrome(savedTheme);
  syncTheme();

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      savedTheme = next;
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      paintChrome(next);
      syncTheme();
    });
  });

  if (window.matchMedia) {
    var osDark = window.matchMedia('(prefers-color-scheme: dark)');
    var onOsChange = function (e) {
      if (savedTheme === 'dark' || savedTheme === 'light') return;
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      syncTheme();
    };
    if (osDark.addEventListener) osDark.addEventListener('change', onOsChange);
  }

  /* ---------- The one authored motion: a tag swings once on selection ---------- */
  function swing(el) {
    if (!el || reduceMotion.matches) return;
    el.classList.remove('is-swinging');
    void el.offsetWidth;
    el.classList.add('is-swinging');
  }

  document.addEventListener('animationend', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('is-swinging')) t.classList.remove('is-swinging');
  });

  /* ---------- Menu drawer ---------- */
  var drawer = $('#drawer');
  var openBtn = $('[data-menu-open]');
  var lastFocus = null;

  function focusables(ctx) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', ctx);
  }

  function onDrawerKey(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer(true);
      return;
    }
    if (e.key !== 'Tab') return;
    var items = focusables(drawer);
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.removeAttribute('inert');
    drawer.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onDrawerKey);
    var close = $('[data-menu-close]', drawer);
    window.setTimeout(function () { if (close) close.focus(); }, 40);
  }

  function closeDrawer(restoreFocus) {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('inert', '');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onDrawerKey);
    if (restoreFocus && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (drawer && openBtn) {
    openBtn.addEventListener('click', openDrawer);
    var closeBtn = $('[data-menu-close]', drawer);
    if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(true); });
    $$('a', drawer).forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(false); });
    });
    if (window.matchMedia) {
      var wide = window.matchMedia('(min-width: 1180px)');
      if (wide.addEventListener) wide.addEventListener('change', function (e) { if (e.matches) closeDrawer(false); });
    }
  }

  /* ---------- Floating contact: tucked away while the page already shows it ---------- */
  var floats = $$('[data-float]');
  var offers = $$('[data-hero-actions], #request');
  if (floats.length && offers.length && 'IntersectionObserver' in window) {
    var inView = [];
    var floatIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var i = inView.indexOf(en.target);
        if (en.isIntersecting && i === -1) inView.push(en.target);
        if (!en.isIntersecting && i > -1) inView.splice(i, 1);
      });
      var tuck = inView.length > 0;
      floats.forEach(function (f) {
        f.classList.toggle('is-tucked', tuck);
        if ('inert' in f) f.inert = tuck;
      });
    });
    offers.forEach(function (el) { floatIO.observe(el); });
  }

  /* ---------- Hero rail: four live apps on one hanger ---------- */
  var rail = $('[data-rail]');
  if (rail) {
    var tabs = $$('[role="tab"]', rail);
    var panel = $('#rail-panel', rail);
    var railImg = $('[data-rail-img]', rail);
    var railTag = $('[data-rail-tag]', rail);
    var tagId = $('[data-tag-id]', rail);
    var fields = {};
    $$('[data-f]', rail).forEach(function (el) { fields[el.getAttribute('data-f')] = el; });

    var warmed = false;
    var warm = function () {
      if (warmed) return;
      warmed = true;
      tabs.forEach(function (t) { var im = new Image(); im.src = t.getAttribute('data-img'); });
    };
    var tablist = $('[role="tablist"]', rail);
    if (tablist) {
      tablist.addEventListener('pointerenter', warm);
      tablist.addEventListener('focusin', warm);
      tablist.addEventListener('touchstart', warm, { passive: true });
    }

    var selectTab = function (tab, moveFocus) {
      if (tab.getAttribute('aria-selected') === 'true') {
        if (moveFocus) tab.focus();
        return;
      }
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      railImg.src = tab.getAttribute('data-img');
      railImg.alt = tab.getAttribute('data-alt');
      ['object', 'name', 'zone', 'host'].forEach(function (k) {
        if (fields[k]) fields[k].textContent = tab.getAttribute('data-' + k);
      });
      if (tagId) tagId.textContent = tab.getAttribute('data-tag');
      panel.setAttribute('aria-labelledby', tab.id);
      swing(railTag);
      swing(tab);
      if (moveFocus) tab.focus();
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { selectTab(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          selectTab(next, true);
        }
      });
    });
  }

  /* ---------- Live app rows: the active row wears the orange tag ---------- */
  var rows = $$('[data-row]');
  function activate(row) {
    if (!row || row.hidden || row.classList.contains('is-active')) return;
    rows.forEach(function (r) { r.classList.toggle('is-active', r === row); });
    swing($('.ziptag', row));
  }
  rows.forEach(function (row) {
    row.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') activate(row); });
    row.addEventListener('focusin', function () { activate(row); });
  });
  if (rows.length && 'IntersectionObserver' in window) {
    var rowIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) activate(en.target); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    rows.forEach(function (r) { rowIO.observe(r); });
  }

  /* ---------- Copy the SchoolSync demo login ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  $$('[data-copy]').forEach(function (btn) {
    var label = $('span', btn);
    var icon = $('use', btn);
    var original = label ? label.textContent : '';
    var timer = null;
    var done = function () {
      btn.classList.add('is-done');
      if (label) label.textContent = 'Copied';
      if (icon) icon.setAttribute('href', '#i-check');
      announce('Copied to clipboard');
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        btn.classList.remove('is-done');
        if (label) label.textContent = original;
        if (icon) icon.setAttribute('href', '#i-copy');
      }, 1800);
    };
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { if (fallbackCopy(text)) done(); });
      } else if (fallbackCopy(text)) {
        done();
      }
    });
  });

  /* ---------- Questions ---------- */
  $$('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ---------- Project filters (projects page) ---------- */
  var filters = $$('[data-filter]');
  if (filters.length) {
    var items = $$('[data-category]');
    var filterStatus = $('[data-filter-status]');
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        var cat = f.getAttribute('data-filter');
        filters.forEach(function (b) { b.setAttribute('aria-pressed', b === f ? 'true' : 'false'); });
        var shown = 0;
        var firstShown = null;
        items.forEach(function (it) {
          var match = cat === 'all' || it.getAttribute('data-category').split(' ').indexOf(cat) > -1;
          it.hidden = !match;
          if (match) {
            shown += 1;
            if (!firstShown) firstShown = it;
          }
        });
        rows.forEach(function (r) { r.classList.remove('is-active'); });
        if (firstShown) firstShown.classList.add('is-active');
        if (filterStatus) filterStatus.textContent = shown === 1 ? 'Showing 1 project' : 'Showing ' + shown + ' projects';
        swing(f);
      });
    });
  }

  /* ---------- "Ask about this" fills in the service on the request form ---------- */
  var serviceSelect = $('#f-service');
  $$('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!serviceSelect) return;
      serviceSelect.value = a.getAttribute('data-service');
      serviceSelect.removeAttribute('aria-invalid');
      var err = $('#e-service');
      if (err) err.hidden = true;
    });
  });

  /* ---------- Project request form ---------- */
  var form = $('#request-form');
  if (form) setupRequestForm(form);

  function setupRequestForm(form) {
    var statusBox = $('#request-status');
    var submitBtn = $('[data-submit]', form);
    var submitLabel = $('[data-submit-label]', form);
    var fineprint = $('[data-fineprint]', form);
    var key = form.elements.access_key ? form.elements.access_key.value.trim() : '';
    var mode = key ? 'email' : 'whatsapp';
    var idleLabel = mode === 'email' ? 'Send request' : 'Send on WhatsApp';
    var touched = false;
    var order = ['name', 'email', 'service', 'message'];

    submitLabel.textContent = idleLabel;
    if (mode === 'whatsapp' && fineprint) {
      fineprint.innerHTML = 'Pressing send opens WhatsApp with your request written out, ready to send to us. Prefer email? Write to <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>. See our <a href="privacy-policy.html">privacy policy</a>.';
    }

    var rules = {
      name: function (v) { return v ? '' : 'Please tell us your name.'; },
      email: function (v) {
        if (!v) return 'Please enter your email address so we can reply.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email address looks incomplete. Check for a missing @ or dot.';
      },
      service: function (v) { return v ? '' : 'Please choose what you need. Pick "Not sure yet" if you are unsure.'; },
      message: function (v) {
        if (!v) return 'Please tell us a little about the project.';
        return v.length < 10 ? 'Please add a little more detail so we can help.' : '';
      }
    };

    function check(name) {
      var input = form.elements[name];
      var msg = rules[name](input.value.trim());
      var err = document.getElementById('e-' + name);
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        if (err) {
          $('span', err).textContent = msg;
          err.hidden = false;
        }
      } else {
        input.removeAttribute('aria-invalid');
        if (err) err.hidden = true;
      }
      return !msg;
    }

    order.forEach(function (name) {
      var input = form.elements[name];
      input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'blur', function () { if (touched) check(name); });
      input.addEventListener('input', function () {
        if (touched && input.getAttribute('aria-invalid') === 'true') check(name);
      });
    });

    function collect() {
      var f = form.elements;
      return {
        name: f.name.value.trim(),
        organisation: f.organisation.value.trim(),
        email: f.email.value.trim(),
        phone: f.phone.value.trim(),
        service: f.service.value,
        budget: f.budget.value,
        message: f.message.value.trim()
      };
    }

    function summary(d) {
      var lines = ['Hello OrchidByte, here is my project request.', '', 'Name: ' + d.name];
      if (d.organisation) lines.push('School or business: ' + d.organisation);
      lines.push('Email: ' + d.email);
      if (d.phone) lines.push('Phone: ' + d.phone);
      lines.push('Need: ' + d.service);
      if (d.budget) lines.push('Budget: ' + d.budget);
      lines.push('', d.message);
      return lines.join('\n');
    }

    function waLink(d) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(summary(d)); }
    function mailLink(d) {
      return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Project request from ' + d.name) + '&body=' + encodeURIComponent(summary(d));
    }

    function showStatus(kind, d) {
      var html;
      if (kind === 'sent') {
        html = '<h3 tabindex="-1">Request received.</h3>' +
          '<p>Thank you, ' + esc(d.name.split(/\s+/)[0]) + '. A senior engineer will reply within one business day, by email or on WhatsApp.</p>' +
          '<div class="row-actions"><button class="btn btn-ghost btn-sm" type="button" data-again>Send another request</button></div>';
      } else if (kind === 'whatsapp') {
        html = '<h3 tabindex="-1">Almost sent.</h3>' +
          '<p>WhatsApp should now be open with your request written out. Press send there and it reaches us. If it did not open, use one of these:</p>' +
          '<div class="row-actions"><a class="btn btn-primary btn-sm" href="' + waLink(d) + '" target="_blank" rel="noopener">Open WhatsApp</a>' +
          '<a class="btn btn-ghost btn-sm" href="' + mailLink(d) + '">Send by email</a></div>';
      } else {
        html = '<h3 tabindex="-1">Not sent yet.</h3>' +
          '<p>Something went wrong and your request did not reach us. Your details are still in the form below. Try again, or send the same request on WhatsApp.</p>' +
          '<div class="row-actions"><button class="btn btn-primary btn-sm" type="submit" form="request-form">Try again</button>' +
          '<a class="btn btn-ghost btn-sm" href="' + waLink(d) + '" target="_blank" rel="noopener">Send on WhatsApp</a></div>';
      }
      statusBox.innerHTML = html;
      statusBox.setAttribute('data-kind', kind);
      statusBox.hidden = false;
      var again = $('[data-again]', statusBox);
      if (again) {
        again.addEventListener('click', function () {
          statusBox.hidden = true;
          form.hidden = false;
          form.reset();
          touched = false;
          form.elements.name.focus();
        });
      }
      var heading = $('h3', statusBox);
      if (heading) heading.focus();
    }

    function setBusy(busy) {
      submitBtn.disabled = busy;
      submitBtn.setAttribute('aria-busy', busy ? 'true' : 'false');
      submitLabel.textContent = busy ? 'Sending…' : idleLabel;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      touched = true;
      if (form.elements.botcheck && form.elements.botcheck.checked) return;

      var firstBad = null;
      order.forEach(function (name) {
        if (!check(name) && !firstBad) firstBad = name;
      });
      if (firstBad) {
        form.elements[firstBad].focus();
        return;
      }

      var d = collect();

      if (mode === 'whatsapp') {
        window.open(waLink(d), '_blank', 'noopener');
        showStatus('whatsapp', d);
        return;
      }

      setBusy(true);
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: 'Project request: ' + d.service + ' (' + d.name + ')',
          from_name: 'OrchidByte website',
          name: d.name,
          email: d.email,
          organisation: d.organisation,
          phone: d.phone,
          service: d.service,
          budget: d.budget,
          message: d.message,
          page: window.location.href
        })
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (json) {
          if (!res.ok || !json.success) throw new Error(json.message || 'Request failed');
        });
      }).then(function () {
        form.hidden = true;
        showStatus('sent', d);
      }).catch(function () {
        showStatus('error', d);
      }).then(function () {
        setBusy(false);
      });
    });
  }

  /* ---------- Footer year ---------- */
  var year = $('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
