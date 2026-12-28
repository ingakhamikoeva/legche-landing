/* Legche. Runs on the marketing site only, after React's link handler. */
(() => {
  if (location.origin !== 'https://legche.online') return;
  const keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','yclid'];
  function decorate(a) {
    try {
      if (!a || localStorage.getItem('legche_cookie_ok') !== '1') return;
      const link = new URL(a.href);
      if (link.origin !== 'https://app.legche.online' || !['','/','/register','/register/'].includes(link.pathname)) return;
      const params = new URLSearchParams(location.search);
      for (const k of keys) {
        const value = params.get(k);
        if (!value || value.length > 200 || /[@\x00-\x1f]/.test(value)) continue;
        if (k === 'yclid' && !/^\d{1,32}$/.test(value)) continue;
        link.searchParams.set(k,value);
      }
      if (link.href !== a.href) a.href = link.href;
    } catch {}
  }
  for (const type of ['click','auxclick','contextmenu','pointerdown']) {
    window.addEventListener(type, ev=>decorate(ev.target.closest?.('a[href]')));
  }
})();
