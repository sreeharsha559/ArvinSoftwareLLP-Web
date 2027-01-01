/* Company constants for centralized configuration */
var COMPANY = {
  name: 'Arvin Software LLP',
  llpin: 'ACY-8777',
  gstin: '29ACOFA6499H1ZL',
  phone: '+91 91879 28944',
  phoneLink: 'tel:+919187928944',
  email: 'Arvinsoftwarellp@gmail.com',
  emailLink: 'mailto:Arvinsoftwarellp@gmail.com',
  address: 'NO 246/3, Balaji Service Station, 9th main road, Banasawadi, Bengaluru district, Bengaluru Urban, Karnataka, 560043'
};

(function () {
  'use strict';

  /* Load Navbar Component */
  var loadNavbar = function () {
    var navbarPlaceholder = document.getElementById('navbar-placeholder');
    if (!navbarPlaceholder) return;

    fetch('components/navbar.html')
      .then(function (response) {
        if (!response.ok) throw new Error('Failed to load navbar');
        return response.text();
      })
      .then(function (html) {
        navbarPlaceholder.innerHTML = html;
        initializeNavbar();
      })
      .catch(function (error) {
        console.error('Error loading navbar:', error);
      });
  };

  /* Load Footer Component */
  var loadFooter = function () {
    var footerPlaceholder = document.getElementById('footer-placeholder');
    if (!footerPlaceholder) return;

    fetch('components/footer.html')
      .then(function (response) {
        if (!response.ok) throw new Error('Failed to load footer');
        return response.text();
      })
      .then(function (html) {
        footerPlaceholder.innerHTML = html;
        initializeFooter();
      })
      .catch(function (error) {
        console.error('Error loading footer:', error);
      });
  };

  /* Initialize Navbar Functionality */
  var initializeNavbar = function () {
    var nav = document.getElementById('site-nav');
    if (!nav) return;

    var onScroll = function () {
      if (window.scrollY > 24) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* Highlight active navigation link */
    var currentPath = window.location.pathname;
    var currentFile = document.body.classList.contains('admin') ? 'admin' : (currentPath.split('/').pop() || 'index.html');

    nav.querySelectorAll('.site-nav-link').forEach(function (link) {
      var linkPath = link.getAttribute('href');
      if (currentFile === 'admin' && linkPath === 'careers.html') {
        link.setAttribute('aria-current', 'location');
      }
      if (linkPath === currentFile || (currentFile === '' && linkPath === 'index.html') || (currentFile === 'index.html' && linkPath === 'index.html')) {
        link.style.color = '#5B1EF6';
        link.setAttribute('aria-current', 'page');
      }
    });

    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    if (toggle && menu) {
      var setMenu = function (open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        var icon = toggle.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = open ? 'close' : 'menu';
      };
      toggle.addEventListener('click', function () {
        setMenu(!menu.classList.contains('open'));
      });
      nav.addEventListener('focusout', function (event) {
        if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false);
      });
      window.matchMedia('(min-width: 900px)').addEventListener('change', function () { setMenu(false); });
      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
          setMenu(false);
          toggle.focus();
        }
      });
    }
  };

  /* Initialize Footer Functionality */
  var initializeFooter = function () {
    var renderCopyright = function () {
      var copyrightEl = document.getElementById('footer-copyright');
      if (!copyrightEl) return;
      var currentYear = new Date().getFullYear();
      var isMobile = window.innerWidth < 768;
      copyrightEl.innerHTML = [
        '<span>© ' + currentYear + ' ' + COMPANY.name + '. All rights reserved.</span>',
        isMobile ? '' : '<span class="separator">|</span>',
        '<span class="font-semibold">LLPIN: ' + COMPANY.llpin + '</span>',
        isMobile ? '' : '<span class="separator">|</span>',
        '<span class="font-semibold"> GSTIN: ' + COMPANY.gstin + '</span>'
      ].filter(Boolean).join('');
    };
    renderCopyright();
    window.addEventListener('resize', renderCopyright);
  };

  /* Initialize All Components */
  var init = function () {
    loadNavbar();
    loadFooter();
  };

  /* Start initialization when DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
