// Menus, sliders and the advisory form. No other scripts are needed.
(function () {
  var all = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  var small = window.matchMedia('(max-width: 760px)');

  // Drop-down menus: open on mouse over, on click and with the keyboard
  var menus = all('.has-menu').map(function (box) {
    return { box: box, button: box.querySelector('.menu-toggle'), list: box.querySelector('.submenu'), hoverAt: 0 };
  });
  function setMenu(menu, open) {
    menu.list.hidden = !open;
    menu.button.setAttribute('aria-expanded', String(open));
  }
  function closeOthers(menu) { menus.forEach(function (m) { if (m !== menu) setMenu(m, false); }); }
  menus.forEach(function (menu) {
    menu.box.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || small.matches) return;
      menu.hoverAt = Date.now(); closeOthers(menu); setMenu(menu, true);
    });
    menu.box.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse' && !small.matches) setMenu(menu, false);
    });
    menu.button.addEventListener('click', function () {
      if (Date.now() - menu.hoverAt < 600) return;
      closeOthers(menu); setMenu(menu, menu.list.hidden);
    });
  });
  document.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (!m.box.contains(e.target)) setMenu(m, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) {
      if (!m.list.hidden && m.box.contains(document.activeElement)) m.button.focus();
      setMenu(m, false);
    });
  });

  // Menu button on phones
  var navButton = document.querySelector('.nav-button');
  var nav = document.getElementById('main-menu');
  if (navButton && nav) navButton.addEventListener('click', function () {
    navButton.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
  });

  // Banner slider
  all('.slider').forEach(function (slider) {
    var slides = all('.slide', slider), current = 0;
    all('[data-step]', slider).forEach(function (button) {
      button.addEventListener('click', function () {
        slides[current].hidden = true;
        current = (current + Number(button.dataset.step) + slides.length) % slides.length;
        slides[current].hidden = false;
      });
    });
  });

  // Events on the home page
  var events = all('.event'), dots = all('[data-event]');
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      events.forEach(function (item, j) { item.hidden = j !== i; });
      dots.forEach(function (d, j) { d.firstElementChild.style.background = j === i ? '#005f69' : '#767676'; });
    });
  });

  // Advisory form: opens an email that the visitor sends. Replace this when you have a form service.
  all('.advisory-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (name) { return form.elements[name].value.trim(); };
      var body = ['Name: ' + v('name'), 'Email: ' + v('email'), 'Phone: ' + v('phone'), 'Programme/Activity: ' + v('programme'), '', v('content')].join('\r\n');
      var note = form.querySelector('.form-note');
      note.textContent = 'Your email app should open with your request. Press Send there to finish. If nothing opens, write to ' + form.dataset.to + '.';
      note.hidden = false;
      location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent('Request for program advisory: ' + v('programme')) + '&body=' + encodeURIComponent(body);
    });
  });
})();
