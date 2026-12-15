/* ===== Δέσε Κορδόνια — κοινή κλήση στο API =====
   Μία συνάρτηση για κάθε αίτημα στο api.desekordonia.com (MDN, Using the Fetch API):
   - στέλνει πάντα το cookie της σύνδεσης (credentials: 'include')
   - σταματά το αίτημα αν αργήσει (AbortController), για να μην κολλά το κουμπί
   - διαβάζει JSON μόνο όταν ο server στέλνει JSON
   - σε λάθος πετά Error με status (0 = καμία απάντηση) και code από τον server
   Χρήση: const user = await dkApi('/api/auth/me');
          await dkApi('/api/profile', { method: 'PUT', body: { name: 'Νικολέτα' } }); */
(function () {
  const BASE = (location.hostname === 'localhost') ? 'http://localhost:4000' : 'https://api.desekordonia.com';
  const TIMEOUT_MS = 15000;

  function fail(message, status, code, data) {
    const err = new Error(message);
    err.status = status;
    err.code = code;
    err.data = data;
    return err;
  }

  async function dkApi(path, options) {
    const opts = options || {};
    const hasBody = opts.body !== undefined;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), opts.timeout || TIMEOUT_MS);

    let r;
    try {
      r = await fetch(BASE + path, {
        method: opts.method || 'GET',
        headers: hasBody ? { 'Content-Type': 'application/json' } : undefined,
        credentials: 'include',
        body: hasBody ? JSON.stringify(opts.body) : undefined,
        signal: ctrl.signal
      });
    } catch (e) {
      // Δεν ήρθε καμία απάντηση: χωρίς internet, server εκτός, ή άργησε πολύ
      const timedOut = e && e.name === 'AbortError';
      throw fail(timedOut ? 'Timeout' : 'Network error', 0, timedOut ? 'timeout' : 'network');
    } finally {
      clearTimeout(timer);
    }

    const isJson = (r.headers.get('content-type') || '').includes('application/json');
    const data = isJson ? await r.json().catch(() => null) : null;

    if (!r.ok) {
      // Ο server στέλνει { error, code } ή { error, reason }
      throw fail((data && data.error) || ('HTTP ' + r.status), r.status, data && (data.code || data.reason), data);
    }
    return data;
  }

  dkApi.BASE = BASE;
  window.dkApi = dkApi;
})();