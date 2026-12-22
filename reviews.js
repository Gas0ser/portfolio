/* Reviews section for the portfolio.
 *
 * Nothing appears in the reviews grid until a review is added to REVIEWS below.
 * To publish a review that has been checked and approved, add one object:
 *
 *   {
 *     name:      "الاسم زي ما صاحبه كتبه",
 *     nameEn:    "name in English (optional)",
 *     role:      "شغله أو شركته (optional)",
 *     roleEn:    "role in English (optional)",
 *     project:   "المشروع (optional)",
 *     projectEn: "project in English (optional)",
 *     rating:    5,              // 1-5, optional
 *     text:      "نص التقييم زي ما اتبعت بالظبط",
 *     textEn:    "English version (optional)",
 *     date:      "2026-12-23"    // optional
 *   }
 *
 * Rules: the text is the person's own words, copied as sent. No sample or
 * placeholder reviews live here. An empty array shows the "first review" card.
 */
window.REVIEWS = [
];

(function () {
  var WA_NUMBER = '201223774497';
  var MAIL = 'gasersheri5@gmail.com';

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pick(o, base) {
    if (lang() === 'en' && o[base + 'En']) return o[base + 'En'];
    return o[base] || '';
  }
  function starsHTML(n) {
    n = Math.max(0, Math.min(5, parseInt(n, 10) || 0));
    var out = '';
    for (var i = 1; i <= 5; i++) out += '<span class="' + (i <= n ? '' : 'off') + '">★</span>';
    return out;
  }
  function initials(name) {
    var parts = String(name || '').trim().split(/\s+/).slice(0, 2);
    return parts.map(function (p) { return p.charAt(0); }).join('').toUpperCase() || '·';
  }

  function cardHTML(r) {
    var name = pick(r, 'name');
    var role = pick(r, 'role');
    var project = pick(r, 'project');
    var text = pick(r, 'text');
    var rating = parseInt(r.rating, 10) || 0;
    var h = '<article class="rev-card">';
    h += '<span class="rev-mark" aria-hidden="true">”</span>';
    if (rating) h += '<div class="rev-stars" aria-label="' + rating + '/5">' + starsHTML(rating) + '</div>';
    h += '<p class="rev-text" dir="auto">' + esc(text).replace(/\n+/g, '<br>') + '</p>';
    if (project) h += '<span class="rev-proj" dir="auto">' + esc(project) + '</span>';
    h += '<div class="rev-who">';
    h += '<span class="rev-av" aria-hidden="true">' + esc(initials(name)) + '</span>';
    h += '<span><b dir="auto">' + esc(name) + '</b>';
    if (role) h += '<small dir="auto">' + esc(role) + '</small>';
    if (r.date) h += '<small class="mono" dir="ltr">' + esc(r.date) + '</small>';
    h += '</span></div></article>';
    return h;
  }

  function emptyHTML() {
    var en = lang() === 'en';
    var h = '<div class="rev-empty">';
    h += '<span class="rev-badge" aria-hidden="true">”</span>';
    h += '<div class="rev-stars" aria-hidden="true">' + starsHTML(5) + '</div>';
    h += '<b>' + (en ? 'No reviews published yet' : 'لسه مفيش تقييمات منشورة') + '</b>';
    h += '<p>' + (en
      ? 'This space is kept for the first one. If we have worked together, write yours in the form below, and it appears here once it has been checked.'
      : 'المساحة دي محجوزة لأول تقييم. لو اشتغلنا مع بعض، اكتب رأيك في الفورم اللي تحت، وأول ما يتراجع هيظهر هنا.') + '</p>';
    h += '<a class="rev-cta" href="#revForm">' + (en ? 'Write the first review' : 'اكتب أول تقييم') + '</a>';
    h += '</div>';
    return h;
  }

  function render() {
    var grid = document.getElementById('revGrid');
    if (!grid) return;
    var list = (window.REVIEWS || []).filter(function (r) { return r && r.text; });
    grid.innerHTML = list.length ? list.map(cardHTML).join('') : emptyHTML();
  }

  function applyPlaceholders() {
    var l = lang();
    var nodes = document.querySelectorAll('[data-ar-ph]');
    for (var i = 0; i < nodes.length; i++) {
      var v = nodes[i].getAttribute('data-' + l + '-ph');
      if (v) nodes[i].setAttribute('placeholder', v);
    }
  }

  /* ---- form ---- */
  var rating = 0;
  var form = document.getElementById('revForm');
  var nameEl = document.getElementById('rfName');
  var roleEl = document.getElementById('rfRole');
  var projEl = document.getElementById('rfProject');
  var textEl = document.getElementById('rfText');
  var errEl = document.getElementById('rfErr');
  var doneEl = document.getElementById('rfDone');
  var mailEl = document.getElementById('rfMail');
  var starWrap = document.getElementById('rfStars');

  function buildMessage() {
    var en = lang() === 'en';
    var lines = [en ? "Review for Jasser's portfolio:" : 'تقييم على موقع جاسر:', ''];
    if (nameEl.value.trim()) lines.push((en ? 'Name: ' : 'الاسم: ') + nameEl.value.trim());
    if (roleEl.value.trim()) lines.push((en ? 'Role: ' : 'الشغل: ') + roleEl.value.trim());
    if (projEl.value.trim()) lines.push((en ? 'Project: ' : 'المشروع: ') + projEl.value.trim());
    if (rating) {
      var s = '';
      for (var i = 1; i <= 5; i++) s += i <= rating ? '★' : '☆';
      lines.push((en ? 'Rating: ' : 'التقييم: ') + s + ' (' + rating + '/5)');
    }
    lines.push('', textEl.value.trim());
    return lines.join('\n');
  }

  function valid() {
    var ok = nameEl.value.trim().length > 0 && textEl.value.trim().length > 0;
    errEl.classList.toggle('show', !ok);
    if (!ok) (!nameEl.value.trim() ? nameEl : textEl).focus();
    return ok;
  }

  if (starWrap) {
    starWrap.addEventListener('click', function (e) {
      var b = e.target.closest('.rf-star');
      if (!b) return;
      var v = parseInt(b.getAttribute('data-v'), 10);
      rating = rating === v ? 0 : v;
      var all = starWrap.querySelectorAll('.rf-star');
      for (var i = 0; i < all.length; i++) {
        var on = parseInt(all[i].getAttribute('data-v'), 10) <= rating;
        all[i].classList.toggle('on', on);
        all[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid()) return;
      var en = lang() === 'en';
      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage());
      window.open(url, '_blank', 'noopener');
      doneEl.innerHTML = (en
        ? 'WhatsApp opened in a new tab with your review ready. Press send there. '
        : 'واتساب اتفتح في تاب جديد ومعاه تقييمك جاهز. اضغط إرسال هناك. ')
        + '<a href="' + url + '" target="_blank" rel="noopener">'
        + (en ? 'Did not open? Open WhatsApp' : 'مفتحش؟ افتح واتساب') + '</a>';
      doneEl.classList.add('show');
    });

    if (mailEl) {
      mailEl.addEventListener('click', function (e) {
        if (!valid()) { e.preventDefault(); return; }
        var en = lang() === 'en';
        var subject = en ? 'Review for Jasser (portfolio)' : 'تقييم على موقع جاسر';
        mailEl.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject)
          + '&body=' + encodeURIComponent(buildMessage());
      });
    }
  }

  function wireCta() {
    /* The empty-state button jumps to the form card itself (not the inner
       form) so its heading stays visible under the fixed nav. */
    var card = document.querySelector('.rev-form-card');
    if (!card) return;
    if (!card.id) card.id = 'reviewFormCard';
    card.style.scrollMarginTop = window.innerWidth <= 820 ? '80px' : '90px';
    var grid = document.getElementById('revGrid');
    var cta = grid && grid.querySelector('.rev-cta');
    if (cta) cta.setAttribute('href', '#reviewFormCard');
  }

  function refresh() { applyPlaceholders(); render(); wireCta(); }
  window.__renderReviews = refresh;

  var langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.addEventListener('click', function () { setTimeout(refresh, 0); });

  refresh();
})();
