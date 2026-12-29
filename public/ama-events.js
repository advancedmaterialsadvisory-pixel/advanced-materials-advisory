// Counts contact clicks and tape searches with Vercel Web Analytics custom events.
// No cookies, no visitor ID, no text that people type, apart from tape numbers (see page.js).
(function () {
  window.amaEvent = function (name, data) {
    try { if (window.va) window.va('event', { name: name, data: data }); } catch { /* never break the page */ }
  };

  function contactType(url) {
    if (url.protocol === 'mailto:') return 'Email';
    if (/(^|\.)calendly\.com$/.test(url.hostname)) return 'Booking';
    if (/(^|\.)linkedin\.com$/.test(url.hostname)) return 'LinkedIn';
    return null;
  }
  // Which offer the email is about. Only our own fixed subjects ("AMA | ...") are recorded.
  function topic(url) {
    var match = /^\?subject=AMA%20%7C%20(.+)$/.exec(url.search);
    return match ? decodeURIComponent(match[1]) : 'General';
  }
  function onClick(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    var url = new URL(link.href);
    var type = contactType(url);
    if (!type) return;
    var data = { type: type, page: location.pathname };
    if (type === 'Email') data.topic = topic(url);
    window.amaEvent('Contact click', data);
  }
  document.addEventListener('click', onClick);
  document.addEventListener('auxclick', onClick);
})();
