(function () {
  'use strict';

  // First-touch source tracking. The source is kept for the browser tab, so a
  // visitor who lands from Pinterest and then opens a guide keeps Pinterest
  // as the source. Payhip links and signup forms carry that source.
  var SOURCE_KEY = 'ukpd_first_source';
  var CAMPAIGN = 'jan-2027';
  var OWN_HOST = 'ukprodigital.github.io';
  var HOST_SOURCES = {
    'google.com': 'google',
    'google.co.uk': 'google',
    'bing.com': 'bing',
    'pinterest.com': 'pinterest',
    'pin.it': 'pinterest',
    'x.com': 'x',
    'twitter.com': 'x',
    't.co': 'x',
    'facebook.com': 'facebook',
    'l.facebook.com': 'facebook',
    'm.facebook.com': 'facebook',
    'youtube.com': 'youtube',
    'm.youtube.com': 'youtube',
    'reddit.com': 'reddit',
    'quora.com': 'quora',
    'linkedin.com': 'linkedin',
    'lnkd.in': 'linkedin',
    'mail.google.com': 'email',
    'outlook.live.com': 'email',
    'outlook.office.com': 'email'
  };

  function cleanSource(value) {
    if (!value) return '';
    return String(value).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  }

  function bareHost(host) {
    return String(host || '').toLowerCase().replace(/^www\./, '');
  }

  function sourceFromReferrer(referrer) {
    if (!referrer) return '';
    var host;
    try {
      host = new URL(referrer).hostname.toLowerCase();
    } catch (error) {
      return '';
    }
    if (host === OWN_HOST || bareHost(host) === OWN_HOST) return '';
    if (HOST_SOURCES[host]) return HOST_SOURCES[host];
    host = bareHost(host);
    if (HOST_SOURCES[host]) return HOST_SOURCES[host];
    var parts = host.split('.');
    return parts.length >= 2 ? cleanSource(parts[parts.length - 2]) : cleanSource(host);
  }

  function readSource() {
    try {
      return sessionStorage.getItem(SOURCE_KEY) || '';
    } catch (error) {
      return '';
    }
  }

  function saveSource(value) {
    try {
      sessionStorage.setItem(SOURCE_KEY, value);
    } catch (error) {
      // Private mode or storage disabled: the source still works for this page.
    }
  }

  function firstSource() {
    var stored = readSource();
    if (stored) return stored;
    var source = '';
    try {
      source = cleanSource(new URLSearchParams(window.location.search).get('utm_source'));
    } catch (error) {
      source = '';
    }
    if (!source) source = sourceFromReferrer(document.referrer);
    if (!source) source = 'direct';
    saveSource(source);
    return source;
  }

  // Returns the pack ID for a Payhip product link, "store" for the shop home,
  // and an empty string for anything else (such as the Terms of sale).
  function payhipContent(href) {
    if (!href || href.indexOf('payhip.com') === -1) return '';
    if (href.indexOf('payhip.com/UKProdigital/blog') !== -1) return '';
    var product = href.match(/payhip\.com\/b\/([A-Za-z0-9]+)/);
    if (product) return product[1];
    if (/^https?:\/\/(www\.)?payhip\.com\/UKProdigital\/?(\?|#|$)/.test(href)) return 'store';
    return '';
  }

  function addPayhipTags(anchor, source) {
    var href = anchor.getAttribute ? anchor.getAttribute('href') : anchor.href;
    if (!href || href.indexOf('payhip.com') === -1) return;
    if (href.indexOf('utm_source=') !== -1) return;
    var content = payhipContent(href);
    if (!content) return;
    var url;
    try {
      url = new URL(href, window.location.href);
    } catch (error) {
      return;
    }
    url.searchParams.set('utm_source', source || 'direct');
    url.searchParams.set('utm_medium', 'referral');
    url.searchParams.set('utm_campaign', CAMPAIGN);
    url.searchParams.set('utm_content', content);
    anchor.setAttribute('href', url.toString());
  }

  function tagPayhipLinks(source) {
    if (typeof document.querySelectorAll !== 'function') return;
    var links = document.querySelectorAll('a[href*="payhip.com"]');
    for (var i = 0; i < links.length; i++) addPayhipTags(links[i], source);
  }

  // Keeps the existing page value ("landing-page", "prs-deadline-checker",
  // "rental-property-register-checklist") and adds the source and page path:
  // "landing-page / pinterest / index.html"
  function setSignupSource(source) {
    if (typeof document.querySelectorAll !== 'function') return;
    var fields = document.querySelectorAll('input[name="fields[signup_source]"]');
    var path = window.location.pathname.split('/').pop() || 'index.html';
    for (var i = 0; i < fields.length; i++) {
      var current = fields[i].getAttribute ? (fields[i].getAttribute('value') || '') : '';
      var value = fields[i].value || current || 'website';
      var base = value.split(' / ')[0] || 'website';
      fields[i].value = base + ' / ' + source + ' / ' + path;
    }
  }

  function handleAnchorClick(target) {
    var element = target;
    while (element && element !== document) {
      if (element.tagName === 'A') {
        addPayhipTags(element, firstSource());
        return;
      }
      element = element.parentNode;
    }
  }

  var source = firstSource();
  tagPayhipLinks(source);
  setSignupSource(source);

  if (typeof document.addEventListener === 'function') {
    document.addEventListener('click', function (event) {
      handleAnchorClick(event.target);
    }, true);
    document.addEventListener('auxclick', function (event) {
      handleAnchorClick(event.target);
    }, true);
    document.addEventListener('submit', function () {
      setSignupSource(firstSource());
    }, true);
  }

  // Mobile menu.
  var header = document.querySelector('.site-header');
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!header || !toggle || !nav) return;
  document.documentElement.classList.add('has-js');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close menu' : 'Menu';
  });
  nav.addEventListener('click', function (e) {
    if (e.target && e.target.tagName === 'A' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
    }
  });
})();
