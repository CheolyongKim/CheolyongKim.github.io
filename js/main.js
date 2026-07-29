document.addEventListener('DOMContentLoaded', function () {
  var data = SITE_DATA;

  document.getElementById('hero-title').innerHTML = data.hero.titleTop + '<br>' + data.hero.titleBottom;
  document.getElementById('about-copy').textContent = data.stickyText.words.join(' ');
  document.getElementById('tl-heading').textContent = data.timeline.heading;
  document.getElementById('tl-subtext').textContent = data.timeline.subtext;
  document.getElementById('footer-text').textContent = data.footer.copy;

  var navMarkup = data.nav.links.map(function (item) {
    return '<a href="#' + item.id + '">' + item.label + '</a>';
  }).join('');
  document.getElementById('nav-links').innerHTML = navMarkup;
  document.getElementById('nav-mobile').innerHTML = navMarkup + '<a href="#contact">Contact</a>';

  document.getElementById('project-grid').innerHTML = data.projects.items.map(function (project, index) {
    return '<article class="project-card reveal-child" style="--i:' + (index + 1) + '">' +
      '<div class="project-copy"><span class="project-index">0' + (index + 1) + ' · ' + project.tag + '</span>' +
      '<h3>' + project.title + '</h3><p>' + project.desc + '</p>' +
      '<div class="project-meta"><span>Case study 준비 중</span><span aria-hidden="true">·</span><span>Prototype</span></div></div>' +
      '<div class="project-media"><img src="' + project.image + '" alt="' + project.title + ' 프로젝트 화면" loading="lazy"></div>' +
      '</article>';
  }).join('');

  document.getElementById('tech-grid').innerHTML = data.tech.items.map(function (item, index) {
    return '<article class="capability reveal-child" style="--i:' + (index + 1) + '"><span class="capability-number">0' + (index + 1) + '</span>' +
      '<h3>' + item.name + '</h3><p>' + item.desc + '</p></article>';
  }).join('');

  document.getElementById('timeline-list').innerHTML = data.timeline.items.map(function (item, index) {
    var parts = item.q.split('|');
    return '<article class="timeline-row reveal-child" style="--i:' + (index + 1) + '"><div class="timeline-date">' + (parts[0] || '') + '</div>' +
      '<div class="timeline-body"><h3>' + (parts[1] || parts[0]) + '</h3><p>' + item.a + '</p></div></article>';
  }).join('');

  document.getElementById('contact-grid').innerHTML = data.contact.items.map(function (item, index) {
    var external = item.href.indexOf('http') === 0 ? ' target="_blank" rel="noopener noreferrer"' : '';
    return '<div class="contact-link reveal-child" style="--i:' + (index + 1) + '"><span>' + item.label + '</span><a href="' + item.href + '"' + external + '>' + item.value + '</a></div>';
  }).join('');

  var toggle = document.getElementById('nav-toggle');
  var mobileMenu = document.getElementById('nav-mobile');
  toggle.addEventListener('click', function () {
    var isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
    mobileMenu.classList.toggle('open', !isOpen);
  });
  mobileMenu.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
      mobileMenu.classList.remove('open');
    }
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08, rootMargin: '0px 0px -32px' });
  document.querySelectorAll('.reveal, .reveal-child').forEach(function (element) { observer.observe(element); });
});
