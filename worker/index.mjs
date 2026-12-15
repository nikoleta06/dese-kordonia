/* ===== Δέσε Κορδόνια — Worker μόνο για τα 404 =====
   Το Cloudflare σερβίρει τα αρχεία του _site κατευθείαν. Αυτός ο κώδικας τρέχει ΜΟΝΟ
   όταν το αρχείο δεν υπάρχει (π.χ. τα πρώτα δευτερόλεπτα ενός deploy, όταν μια σελίδα
   ζητά ένα νέο js/ που δεν έχει φτάσει ακόμα παντού).
   Γιατί: ο κανόνας /js/* του _headers βάζει «immutable για έναν χρόνο» και στα 404,
   οπότε ο browser κρατούσε το 404 και η σελίδα έμενε χαλασμένη. Εδώ το 404 φεύγει με
   no-store: το επόμενο reload ξαναρωτά και βρίσκει το αρχείο. */
export default {
  async fetch(request, env) {
    // Η σελίδα 404.html, όπως ορίζει το not_found_handling στο wrangler.jsonc
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) return res;

    const headers = new Headers(res.headers);
    headers.set('Cache-Control', 'no-store');
    return new Response(res.body, { status: 404, statusText: res.statusText, headers: headers });
  }
};