(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var icon = toggle.querySelector('i');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    icon.className = open ? 'ti ti-x' : 'ti ti-menu-2';
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 880) setMenu(false); });

  // Active nav link on scroll
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  var sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
    var hero = document.querySelector('.hero');
    if (hero) spy.observe(hero); // clears the highlight when back at the top

    // Reveal on scroll
    var items = document.querySelectorAll('.service, .step, .member, .section-head, .about-grid > *, .contact-grid > *');
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rev.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { el.classList.add('reveal'); rev.observe(el); });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Contact form: validate, then open the visitor's email app with the details
  var form = document.getElementById('contact-form');
  var err = document.getElementById('form-error');
  var TO = 'info@abhyudayaconsultants.in';

  form.addEventListener('input', function (e) { e.target.classList.remove('invalid'); err.textContent = ''; });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var msg = form.message.value.trim();
    var problems = [];
    if (!name) { problems.push('Enter your name.'); form.name.classList.add('invalid'); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { problems.push('Enter a valid email address.'); form.email.classList.add('invalid'); }
    if (!msg) { problems.push('Add a few project details.'); form.message.classList.add('invalid'); }
    if (problems.length) { err.textContent = problems.join(' '); return; }

    var subject = 'Website enquiry: ' + form.service.value;
    var body = 'Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + form.phone.value.trim() +
               '\nService: ' + form.service.value + '\n\n' + msg;
    window.location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
