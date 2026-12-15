# ADR 0020: Βελτιώσεις με οδηγό το MDN, cookie και cache στο API, κοινή κλήση dkApi(), 404 χωρίς cache

- **Κατάσταση:** Αποδεκτή
- **Ημερομηνία:** 15 Δεκεμβρίου 2026
- **Αποφάσισε:** Νικολέτα Ακρίδα
- **Υλοποίηση:**
  - Backend, `master` [`b4a49a4`](https://github.com/nikoleta06/dese-kordonia-backend/commit/b4a49a4) (cookie, `Cache-Control`, απάντηση στο `/`)
  - Site, `main` [`7aad481`](https://github.com/nikoleta06/dese-kordonia/commit/7aad481) (`dkApi()`)
  - Site, [PR #43](https://github.com/nikoleta06/dese-kordonia/pull/43) (Worker για τα 404)
- **Σχέση:** συμπληρώνει το [ADR 0002](0002-politiki-asfaleias-headers-csp.md) (headers και CSP) και το [ADR 0005](0005-syndesi-me-google.md) (σύνδεση)

## Πλαίσιο

Ζητήθηκε ένας έλεγχος του site και του backend με βάση έναν αξιόπιστο οδηγό, για να γίνουν καλύτερα
το site, ο τρόπος που μιλά με το API και το σύνολο. Οδηγός επιλέχθηκε το **MDN Web Docs** της Mozilla.
Το MDN δεν έχει έναν οδηγό για όλα, οπότε χρησιμοποιήθηκαν οι σελίδες που ταιριάζουν σε όσα έχει ήδη το
project.

| Οδηγός του MDN | Τι αφορά εδώ |
|---|---|
| [Practical security implementation guides](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides) | Λίστα με σειρά προτεραιότητας (TLS, cookies, CSP, CORS, clickjacking). Η βάση όλου του ελέγχου |
| [HTTP Observatory](https://developer.mozilla.org/en-US/observatory) | Το εργαλείο του MDN που ελέγχει τα headers ενός site και στέλνει στον αντίστοιχο οδηγό |
| [Secure cookie configuration](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Cookies) και [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) | Το cookie της σύνδεσης |
| [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) | Cache στις απαντήσεις του API |
| [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) | Πώς το site καλεί το API |
| [HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) | Τι σημαίνει κάθε status (401, 403, 409, 422, 429) |
| [Progressive web apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) | Εγκατάσταση στο κινητό και λειτουργία χωρίς internet. Δεν έγινε ακόμα |

### Τι βρήκε ο έλεγχος

**Το site ήταν ήδη πολύ καλό.** Στο HTTP Observatory το `desekordonia.com` πήρε **A+ (125/100), 12 στα 12
τεστ** (10/12/2026). Πήρε bonus για την CSP με hashes, το `Referrer-Policy`, το `frame-ancestors` και το
`Cross-Origin-Opener-Policy`. Το μόνο υποτεστ που δεν πέρασε ήταν το προαιρετικό «`default-src 'none'`».

**Το API δεν μπορούσε να ελεγχθεί.** Το Observatory ελέγχει μόνο τη διεύθυνση `/`, και εκεί το backend
απαντούσε 404 (`scan-failed`). Με έλεγχο των headers του απευθείας βρέθηκαν τα εξής.

1. **Cookie σύνδεσης με `SameSite=None`.** Στο production το cookie `session` είχε `SameSite=None`. Το MDN
   προτείνει `Lax` ή `Strict`, για προστασία από επιθέσεις CSRF. Το `None` δεν χρειαζόταν. Το
   `desekordonia.com` και το `api.desekordonia.com` έχουν το ίδιο κύριο domain, άρα για τον browser
   είναι το ίδιο site και το `Lax` στέλνεται κανονικά στα `fetch` με `credentials: 'include'`.
2. **Το cookie σβηνόταν με άλλες ρυθμίσεις στη διαγραφή λογαριασμού.** Το `routes/profile.js` είχε δικό
   του αντίγραφο των ρυθμίσεων του cookie αντί για το κοινό `cookieOptions()`. Αν άλλαζε μόνο το
   `session.js`, ο browser δεν θα έσβηνε το cookie μετά τη διαγραφή λογαριασμού, γιατί ένα cookie
   σβήνεται μόνο με τις ίδιες ρυθμίσεις που το έβαλαν.
3. **Καμία οδηγία cache στις απαντήσεις του API.** Το `/api/auth/me`, το `/api/profile` και τα υπόλοιπα
   δεν έστελναν `Cache-Control`, ενώ περιέχουν προσωπικά δεδομένα.
4. **Τα `fetch` του site ήταν σκόρπια.** Περίπου 25 κλήσεις στο API, σε 16 αρχεία, πολλές διπλές στο
   ελληνικό και στο αγγλικό αρχείο της ίδιας σελίδας. Η διεύθυνση του API ήταν γραμμένη 16 φορές.
   Κάθε κλήση έλεγχε τα λάθη με δικό της τρόπο, καμία δεν σταματούσε αν ο server αργούσε, και το
   `.json()` καλούνταν χωρίς έλεγχο ότι η απάντηση είναι πράγματι JSON.

**Ένα πρόβλημα που φάνηκε στο deploy.** Μετά το deploy του `dkApi()` εμφανίστηκε ένα πρόβλημα στο
Cloudflare, που δεν το είχε πιάσει κανένας έλεγχος.

5. **Τα 404 έμεναν στην cache για έναν χρόνο.** Για 1 με 2 λεπτά μετά το deploy, το νέο `js/api.js`
   απαντούσε πότε 200 και πότε 404 (2 στα 30 αιτήματα). Μία φόρτωση της σελίδας σύνδεσης πήρε το παλιό
   HTML μαζί με το νέο `passkey.js` και έβγαλε `dkApi is not a function`, οπότε η σύνδεση με κωδικό ή
   Face ID δεν θα δούλευε. Το 404 έφευγε με `Cache-Control: public, max-age=31536000, immutable`, γιατί
   ο κανόνας `/js/*` του `_headers` ταιριάζει με τη διεύθυνση και μπαίνει και στις απαντήσεις 404.
   Ένας browser που έπαιρνε εκείνη τη στιγμή το 404 μπορούσε να το κρατήσει για έναν χρόνο, και η σύνδεση
   σε αυτόν να μένει χαλασμένη μέχρι να αλλάξει ξανά το `api.js`. Η τεκμηρίωση του Cloudflare
   ([version skew](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/))
   εξηγεί ότι μια νέα έκδοση δεν φτάνει παντού ταυτόχρονα, οπότε για λίγο το HTML και τα αρχεία μπορεί
   να έρχονται από διαφορετική έκδοση.

## Επιλογές που εξετάστηκαν

### Cookie σύνδεσης

| Επιλογή | Υπέρ | Κατά |
|---|---|---|
| Μένει `SameSite=None` | Καμία αλλαγή | Το cookie στέλνεται και από ξένα sites, άρα λιγότερη προστασία από CSRF |
| **`SameSite=Lax`** | Ό,τι προτείνει το MDN. Δουλεύει όπως πριν, γιατί site και API είναι το ίδιο site | Κανένα για τις σημερινές ροές σύνδεσης |
| `SameSite=Strict` | Η πιο αυστηρή | Το cookie δεν στέλνεται όταν ο χρήστης έρχεται στο site από σύνδεσμο άλλου site (π.χ. από email), και θα έβλεπε για μια στιγμή ότι δεν είναι συνδεδεμένος |
| Όνομα `__Host-session` | Ακόμα πιο δεμένο στο `api.desekordonia.com` | Με την αλλαγή ονόματος αποσυνδέονται όλοι μία φορά. Έμεινε για αργότερα |

### Cache στο API

| Επιλογή | Υπέρ | Κατά |
|---|---|---|
| **`no-cache, private`** | Η προεπιλογή που προτείνει το MDN για προσωπικό περιεχόμενο. Καμία κοινή cache δεν το κρατά, και ο browser ρωτά πάντα τον server πριν το ξαναχρησιμοποιήσει | Κανένα |
| `no-store` | Δεν αποθηκεύεται πουθενά | Το MDN το θεωρεί πιο βαρύ απ' όσο χρειάζεται, και χάνεται το γρήγορο «πίσω» του browser (bfcache) |
| Header ανά route | Πιο λεπτομερές | Εύκολο να ξεχαστεί σε ένα νέο route |

### Κλήσεις στο API από το site

| Επιλογή | Υπέρ | Κατά |
|---|---|---|
| Μένουν όπως είναι | Καμία δουλειά | 16 αντίγραφα της διεύθυνσης, διαφορετικός χειρισμός λαθών παντού, καμία προστασία αν αργεί ο server |
| **Μία κοινή συνάρτηση `dkApi()` σε δικό της αρχείο** | Ένα σημείο για διεύθυνση, cookie, χρόνο αναμονής και λάθη, όπως προτείνει το «Using the Fetch API» | Πρέπει να φορτώνει πριν από κάθε σελίδα. Η μεταφορά όλων των σελίδων γίνεται σταδιακά |
| Βιβλιοθήκη (π.χ. axios) | Έτοιμη | Νέα εξάρτηση και περισσότερα KB για κάτι που λύνεται με 50 γραμμές |

### 404 στην cache

| Επιλογή | Υπέρ | Κατά |
|---|---|---|
| Αλλαγή στο `_headers` | Χωρίς κώδικα | Δεν γίνεται. Το `_headers` ταιριάζει μόνο διευθύνσεις, όχι status |
| Αφαίρεση του `immutable` από τα `js/` και `css/` | Απλό | Ο browser θα ρωτά τον server για κάθε αρχείο σε κάθε σελίδα, δηλαδή πιο αργό site για όλους |
| **Μικρός Worker που τρέχει μόνο όταν λείπει το αρχείο** | Τα κανονικά αρχεία σερβίρονται όπως πριν, δωρεάν και με την ίδια cache. Μόνο το 404 αλλάζει | Ένα νέο κομμάτι στο deploy (`worker/index.mjs`) |
| Ονόματα αρχείων με hash (`api.3f2a1c.js`), κρατώντας και τα αρχεία της προηγούμενης έκδοσης | Λύνει και το «παλιό HTML με νέο JS», όπως προτείνει το Cloudflare | Μεγάλη αλλαγή στο build. Έμεινε για ξεχωριστό PR |

## Απόφαση

### Backend (`dese-kordonia-backend`, commit `b4a49a4`)

- **`src/session.js`.** Το `cookieOptions()` δίνει `sameSite: "lax"` σε production και development.
  Τα `httpOnly` και `secure` (στο production) μένουν ίδια.
- **`src/routes/profile.js`.** Η διαγραφή λογαριασμού σβήνει το cookie με το κοινό `cookieOptions()`.
  Πλέον όλα τα σημεία που βάζουν ή σβήνουν cookie (σύνδεση, αποσύνδεση, passkeys, διαγραφή) έχουν μία
  πηγή για τις ρυθμίσεις.
- **`src/index.js`.** Ένα middleware βάζει `Cache-Control: no-cache, private` σε κάθε απάντηση κάτω από
  το `/api`, και η διεύθυνση `/` απαντά `{"name":"dese-kordonia-backend","ok":true}`, ώστε να μπορεί να
  ελεγχθεί από το Observatory.
- Δεν χρειάστηκε migration. Ένα cookie που είχε μπει πριν μένει `SameSite=None` μέχρι την επόμενη
  σύνδεση, και η αποσύνδεση το σβήνει κανονικά.

### Site, κοινή κλήση `dkApi()` (commit `7aad481`)

- **Νέο `js/api.js`** με τη συνάρτηση `window.dkApi(path, { method, body, timeout })`. Η συνάρτηση
  - στέλνει πάντα το cookie (`credentials: 'include'`) και, όταν υπάρχει `body`, το στέλνει ως JSON
  - σταματά το αίτημα μετά από 15 δευτερόλεπτα (`AbortController`), για να μην κολλά ένα κουμπί
  - διαβάζει JSON μόνο όταν το `Content-Type` της απάντησης είναι JSON
  - σε λάθος πετά `Error` με `status` (το `0` σημαίνει ότι δεν ήρθε απάντηση), `code` (το `code` ή το
    `reason` του server, ή `network` και `timeout`) και `data`
- **Φορτώνει σε κάθε σελίδα** από το `base.njk`, αμέσως μετά το `</header>`, **χωρίς `defer`**. Τα scripts
  μέσα στις σελίδες τρέχουν πριν από το `main.js` (που έχει `defer`), οπότε το `dkApi` πρέπει να
  υπάρχει ήδη. Το αρχείο είναι μικρό και μένει στην cache για έναν χρόνο, και η CSP το επιτρέπει χωρίς
  αλλαγή γιατί έρχεται από το ίδιο site.
- **Το χρησιμοποιούν τα `js/password.js` και `js/passkey.js`.** Το `err.status` μένει ίδιο, οπότε τα
  μηνύματα λάθους στις σελίδες σύνδεσης, επαλήθευσης και λογαριασμού δεν άλλαξαν.
- **Τεστ** στο `tests/api.test.js` για επιτυχία, λάθος του server, «καμία απάντηση» και «άργησε πολύ».

### Site, 404 χωρίς cache ([PR #43](https://github.com/nikoleta06/dese-kordonia/pull/43))

- **Νέο `worker/index.mjs`.** Το Cloudflare σερβίρει κάθε αρχείο που υπάρχει κατευθείαν, όπως πριν. Ο
  Worker καλείται **μόνο όταν δεν υπάρχει αρχείο**. Περνά το αίτημα στο `env.ASSETS.fetch()`, ώστε να
  βγει η σελίδα `404.html` όπως πριν, και αλλάζει μόνο το `Cache-Control` σε `no-store`.
- **`wrangler.jsonc`.** `"main": "worker/index.mjs"` και `"assets.binding": "ASSETS"`.
- **Τεστ** στο `tests/worker-404.test.js`. Το 404 παίρνει `no-store` και κρατά τα άλλα headers, ενώ κάθε
  άλλη απάντηση περνά όπως είναι.
- Ελέγχθηκε πρώτα στη διεύθυνση δοκιμής του PR και μετά στο production. Ένα αρχείο ή μια σελίδα που λείπει
  δίνει 404 με `no-store`, και η σελίδα 404 κρατά όλα τα security headers του `_headers` (CSP, HSTS,
  `X-Frame-Options`, `X-Content-Type-Options`). Τα αρχεία που υπάρχουν δίνουν 200 με `immutable`, όπως
  πριν.

## Συνέπειες

- **Ασφάλεια.** Το cookie της σύνδεσης ακολουθεί πια τη σύσταση του MDN (`HttpOnly; Secure; SameSite=Lax`),
  και καμία cache εκτός από αυτή του browser του χρήστη δεν κρατά προσωπικά δεδομένα.
- **Το Observatory ελέγχει πλέον και το API.** Στις 15/12/2026 το `api.desekordonia.com` πήρε **B+
  (80/100)**. Η μόνη αφαίρεση (−20) είναι το `'unsafe-inline'` στην CSP του backend, που μπήκε για το
  `public/admin.html`. Το site έμεινε **A+ (125/100)**.
- **Ένα σημείο για τις κλήσεις στο API.** Μια αλλαγή στη διεύθυνση του API, στον χρόνο αναμονής ή στον
  χειρισμό λαθών γίνεται πλέον σε ένα αρχείο, για όσα σημεία έχουν περάσει στο `dkApi()`.
- **Ένα deploy δεν αφήνει πια μια σελίδα μόνιμα χαλασμένη.** Αν μια σελίδα πέσει πάνω σε αρχείο που
  δεν έχει φτάσει ακόμα, ένα reload τη φτιάχνει, γιατί το 404 δεν αποθηκεύεται.
- **Κόστος.** Τα αιτήματα για αρχεία μένουν δωρεάν και χωρίς όριο. Τον Worker τον τρέχουν μόνο τα 404,
  κυρίως από bots, πολύ κάτω από το δωρεάν όριο του Cloudflare Workers.
- **Τι προσέχουμε από εδώ και πέρα.**
  - Κάθε νέα κλήση στο API γίνεται με το `dkApi()`, όχι με `fetch`.
  - Κάθε νέο cookie στο backend παίρνει τις ρυθμίσεις του από το `cookieOptions()`.
  - Νέο route στο backend κάτω από το `/api` παίρνει αυτόματα το `Cache-Control`.
  - Ο Worker πρέπει να μένει μικρός. Δεν μπαίνει λογική για τα αρχεία που υπάρχουν, γιατί τότε θα
    χρεώνεται κάθε αίτημα.

## Έμειναν ανοιχτά

| Θέμα | Γιατί δεν έγινε τώρα |
|---|---|
| **Φάση 2 του `dkApi()`.** Τα `fetch` μέσα στις σελίδες (`login`, `account`, `newsletter`, `verify`, `unsubscribe`, `newsletter-confirm`, ελληνικά και αγγλικά) και στα `main.js` και `google-signin.js` | Γίνεται μία σελίδα τη φορά, με έλεγχο στη σύνδεση μετά από κάθε μία |
| **Ίδιο σχήμα λαθών στο backend** (σήμερα άλλα λάθη έχουν `code` και άλλα `reason`) | Το `dkApi()` διαβάζει και τα δύο, οπότε δεν πιέζει |
| **CSP του backend.** Το `'unsafe-inline'` να μείνει μόνο για το `admin.html` και τα JSON του API να έχουν αυστηρή CSP | Θα ανέβαζε το API από B+ σε A |
| **Ονόματα αρχείων με hash** για τα `js/` και `css/` | Λύνει το «παλιό HTML με νέο JS» στα πρώτα δευτερόλεπτα ενός deploy, αλλά είναι μεγάλη αλλαγή στο build |
| **HSTS για δύο χρόνια** (`max-age=63072000`), το MDN το προτείνει | Το preload στο hstspreload.org δύσκολα αναιρείται, θέλει ξεχωριστή απόφαση |
| **Αναφορές παραβιάσεων της CSP** (`report-to`) | Χρειάζεται ένα σημείο που να τις δέχεται |
| **PWA.** Εγκατάσταση στο κινητό, πρόγραμμα 5K και εργαλεία χωρίς internet | Μεγαλύτερη δουλειά, θέλει δικό της ADR |
| **Όνομα cookie `__Host-session`** | Αποσυνδέει όλους μία φορά |
