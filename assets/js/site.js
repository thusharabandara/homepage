(function () {
  var root = document.documentElement;
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
  });

  var menuBtn = document.getElementById('menu-toggle');
  menuBtn.addEventListener('click', function () {
    var open = document.getElementById('menu').classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  // ABS and BIB buttons on publications
  document.querySelectorAll('[data-panel]').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = document.getElementById(b.dataset.panel);
      function toggle() {
        p.hidden = !p.hidden;
        b.setAttribute('aria-expanded', !p.hidden);
      }
      // A pasted entry in assets/bib/ replaces the automatic one
      var pre = p.querySelector('pre[data-bib]');
      if (!pre) return toggle();
      var src = pre.dataset.bib;
      pre.removeAttribute('data-bib');
      fetch(src)
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) { if (t.trim()) pre.textContent = t.trim(); })
        .catch(function () {})
        .then(toggle);
    });
  });

  // Repos page: read the public repository list from GitHub
  var box = document.getElementById('repos');
  if (!box) return;
  function names(s) { return s ? s.toLowerCase().split(',') : []; }
  function el(tag, text) { var e = document.createElement(tag); e.textContent = text; return e; }
  var featured = names(box.dataset.featured), hide = names(box.dataset.hide);
  fetch('https://api.github.com/users/' + box.dataset.user + '/repos?per_page=100&sort=pushed')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (list) {
      function rank(r) { var i = featured.indexOf(r.name.toLowerCase()); return i < 0 ? featured.length : i; }
      list = list.filter(function (r) { return !r.fork && hide.indexOf(r.name.toLowerCase()) < 0; })
        .sort(function (a, b) { return rank(a) - rank(b) || new Date(b.pushed_at) - new Date(a.pushed_at); });
      box.textContent = '';
      list.forEach(function (r) {
        var card = el('div', ''); card.className = 'repo';
        var a = el('a', r.name); a.href = r.html_url; card.appendChild(a);
        card.appendChild(el('p', r.description || ''));
        var meta = [];
        if (r.language) meta.push(r.language);
        if (r.stargazers_count) meta.push(r.stargazers_count + (r.stargazers_count === 1 ? ' star' : ' stars'));
        meta.push('updated ' + new Date(r.pushed_at).toLocaleDateString('en-AU', { month: 'short', year: 'numeric' }));
        card.appendChild(el('small', meta.join(' · ')));
        box.appendChild(card);
      });
      if (!list.length) box.appendChild(el('p', 'No public repositories to show yet.'));
    })
    .catch(function () {
      box.textContent = '';
      box.appendChild(el('p', 'GitHub did not return the list just now. Please use the profile link above.'));
    });
})();
