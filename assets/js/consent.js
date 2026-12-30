// Toolfrnd consent mode v2 + cookie banner
// Loaded before Google Analytics to block tracking until user consents (GDPR).
// Exposes window.showCookieBanner() for the Cookie Preferences link.

(function() {
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  // Default consent: everything denied (GDPR compliant)
  gtag('consent', 'default', {
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'ad_storage': 'denied',
    'analytics_storage': 'denied',
    'wait_for_update': 500
  });

  var stored = null;
  try { stored = localStorage.getItem('tn-consent'); } catch (e) {}

  // Returning user who already accepted - grant immediately
  if (stored === 'accept') {
    gtag('consent', 'update', {
      'ad_user_data': 'granted',
      'ad_personalization': 'granted',
      'ad_storage': 'granted',
      'analytics_storage': 'granted'
    });
  }

  function showBanner() {
    if (document.querySelector('.cookie-banner')) return;
    var b = document.createElement('div');
    b.className = 'cookie-banner';
    b.innerHTML = '<p>We would like to use Google Analytics cookies to see which tools are used. They are only set if you click Accept. Your tool inputs never leave your browser. See our <a href="/privacy">Privacy Policy</a>.</p><div class="cookie-actions"><button type="button" class="btn btn-secondary" data-choice="reject">Reject</button><button type="button" class="btn" data-choice="accept">Accept</button></div>';
    document.body.appendChild(b);
    b.addEventListener('click', function(e) {
      var choice = e.target.dataset && e.target.dataset.choice;
      if (!choice) return;
      try { localStorage.setItem('tn-consent', choice); } catch (err) {}
      if (choice === 'accept') {
        gtag('consent', 'update', {
          'ad_user_data': 'granted',
          'ad_personalization': 'granted',
          'ad_storage': 'granted',
          'analytics_storage': 'granted'
        });
      }
      b.remove();
    });
  }

  // Cookie Preferences link handler (GDPR: as easy to withdraw as to give)
  window.showCookieBanner = function() {
    try { localStorage.removeItem('tn-consent'); } catch (e) {}
    gtag('consent', 'update', {
      'ad_user_data': 'denied',
      'ad_personalization': 'denied',
      'ad_storage': 'denied',
      'analytics_storage': 'denied'
    });
    var existing = document.querySelector('.cookie-banner');
    if (existing) existing.remove();
    showBanner();
  };

  // Show banner on first visit (no stored decision)
  if (!stored) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showBanner);
    } else {
      showBanner();
    }
  }
})();
