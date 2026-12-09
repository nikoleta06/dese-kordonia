// Δεδομένα της σελίδας αγώνων (agones / agones-en).
// Κάθε αγώνας: type = road|mountain|ultra, region = gr|eu, month = 1-12,
// lat/lng ως strings (διατηρούν τα δεκαδικά ψηφία όπως γράφτηκαν),
// url ανά γλώσσα (κάποια sites έχουν ξεχωριστό EN path).
// Το προαιρετικό note εμφανίζεται ως πορτοκαλί σημείωση στην κάρτα.
//
// date / dateEnd (προαιρετικά, "ΕΕΕΕ-ΜΜ-ΗΗ"): η τελευταία ΓΝΩΣΤΗ διοργάνωση. Αν δεν έχει
// περάσει, η αρχική και η σελίδα αγώνων δείχνουν τη μέρα και αντίστροφη μέτρηση· αν πέρασε,
// ο αγώνας πάει στον ίδιο μήνα του επόμενου έτους και δείχνει μόνο τον μήνα (δες js/race-dates.js).
// Μπαίνει μόνο ημερομηνία από το επίσημο site ή από πηγές που συμφωνούν μεταξύ τους· όταν
// ανακοινωθεί η επόμενη διοργάνωση, αλλάζεις εδώ την ημερομηνία. Έλεγχος: 01/12/2026.
//
// start (προαιρετικό, "ΩΩ:ΛΛ"): η ώρα εκκίνησης της κύριας απόστασης, τοπική ώρα, μόνο από το
// επίσημο site. Με αυτήν η σελίδα του αγώνα μετρά αντίστροφα μέχρι το λεπτό, δείχνει τον καιρό
// εκείνης της ώρας και το .ics έχει ώρα· χωρίς αυτήν όλα είναι ανά μέρα. tz (προαιρετικό): η
// ζώνη ώρας, π.χ. "Europe/Rome"· χωρίς αυτήν, ώρα Ελλάδας (χρειάζεται μόνο μαζί με start).
// Όταν αλλάζει η ημερομηνία, ξαναελέγχεις και την ώρα (ή τη σβήνεις).
//
// area (μόνο για region "gr"): η περιοχή της Ελλάδας για το φίλτρο «Περιοχή» της σελίδας αγώνων,
// ένα από τα κλειδιά του areaLabels. Για αγώνα από πόλη σε πόλη, η περιοχή του σημείου στον χάρτη (lat/lng).
// Οι ομάδες απόστασης του φίλτρου «Απόσταση» βγαίνουν μόνες τους από το specs.en (scripts/race-utils.js).
//
// seoName (προαιρετικό): συντομότερο όνομα για τον <title> της σελίδας του αγώνα, όταν το
// name είναι μεγάλο και η Google θα το έκοβε (ο τίτλος θέλει έως ~60 χαρακτήρες).

module.exports = {
  typeLabels: {
    road: { el: "Δρόμου", en: "Road" },
    mountain: { el: "Ορεινός", en: "Mountain" },
    ultra: { el: "Υπερμαραθώνιος", en: "Ultra" },
  },

  // Περιοχές της Ελλάδας για το φίλτρο της σελίδας αγώνων (με τη σειρά που φαίνονται)
  areaLabels: {
    attica: { el: "Αττική", en: "Attica" },
    peloponnese: { el: "Πελοπόννησος", en: "Peloponnese" },
    central: { el: "Στερεά Ελλάδα & Θεσσαλία", en: "Central Greece & Thessaly" },
    epirus: { el: "Ήπειρος", en: "Epirus" },
    north: { el: "Μακεδονία & Θράκη", en: "Macedonia & Thrace" },
    crete: { el: "Κρήτη", en: "Crete" },
    islands: { el: "Νησιά", en: "Islands" },
  },

  // Ομάδες απόστασης για το φίλτρο της σελίδας αγώνων (δες distanceGroups στο scripts/race-utils.js)
  distanceLabels: {
    short: { el: "Έως 7 χλμ (π.χ. 5 χλμ)", en: "Up to 7 km (e.g. 5K)" },
    ten: { el: "8–15 χλμ (π.χ. 10 χλμ)", en: "8–15 km (e.g. 10K)" },
    half: { el: "16–30 χλμ (π.χ. ημιμαραθώνιος)", en: "16–30 km (e.g. half marathon)" },
    marathon: { el: "31–45 χλμ (μαραθώνιος)", en: "31–45 km (marathon)" },
    ultra: { el: "Πάνω από 45 χλμ", en: "Over 45 km" },
  },

  monthNames: {
    el: ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος",
         "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"],
    en: ["January", "February", "March", "April", "May", "June",
         "July", "August", "September", "October", "November", "December"],
  },

  list: [
    // ── Ελλάδα ──────────────────────────────────────────────────────────
    {
      id: "athens-authentic-marathon",
      type: "road", region: "gr", area: "attica", month: 11, date: "2026-11-08", start: "08:30",
      lat: "38.155", lng: "23.965",
      name: { el: "Αυθεντικός Μαραθώνιος Αθήνας", en: "Athens Authentic Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Ο ιστορικός μαραθώνιος, από τον Μαραθώνα στο Καλλιμάρμαρο, η διαδρομή που γέννησε τον θεσμό.",
        en: "The historic marathon, from Marathon to the Panathenaic Stadium, the route that started it all.",
      },
      url: { el: "https://www.athensauthenticmarathon.gr/", en: "https://www.athensauthenticmarathon.gr/" },
      // Τα τμήματα της διαδρομής για τον ρυθμό ανά τμήμα (js/race-course.js). effect, πόσο % πιο
      // αργά (ή πιο γρήγορα, αρνητικό) βγαίνει ο ίδιος κόπος σε σχέση με το επίπεδο. Χοντρική
      // εκτίμηση από την κλίση (~1% στην ανηφόρα, ~2% στην κατηφόρα), όχι ακριβές υψομετρικό.
      course: {
        km: 42.195,
        segments: [
          {
            to: 10, effect: 0,
            name: { el: "Μαραθώνας – Νέα Μάκρη", en: "Marathon – Nea Makri" },
            tip: {
              el: "Σχεδόν επίπεδο. Κράτα τον ρυθμό συγκρατημένο, ο αγώνας αρχίζει στην ανηφόρα.",
              en: "Almost flat. Hold back, the real race starts on the climb.",
            },
          },
          {
            to: 31, effect: 3,
            name: { el: "Η μεγάλη ανηφόρα, ως τον Σταυρό", en: "The long climb, up to Stavros" },
            tip: {
              el: "21 χλμ. συνεχούς ανηφόρας. Τρέξε με τον κόπο και όχι με το ρολόι, είναι φυσικό να χάνεις δευτερόλεπτα.",
              en: "21 km of steady climbing. Run by effort, not by the watch, losing a few seconds is normal.",
            },
          },
          {
            to: 41, effect: -3,
            name: { el: "Κατηφόρα προς το κέντρο", en: "Downhill into the city" },
            tip: {
              el: "Η κατηφόρα βοηθά, αλλά κουράζει τους τετρακέφαλους. Άνοιξε τον ρυθμό σιγά σιγά, όχι απότομα.",
              en: "The descent helps but tires the quads. Pick up the pace gradually, not all at once.",
            },
          },
          {
            to: 42.195, effect: 0,
            name: { el: "Τερματισμός στο Καλλιμάρμαρο", en: "Finish at the Panathenaic Stadium" },
            tip: {
              el: "Επίπεδο ως το στάδιο. Ό,τι σου έχει μείνει.",
              en: "Flat to the stadium. Whatever you have left.",
            },
          },
        ],
      },
    },
    {
      id: "athens-half-marathon",
      type: "road", region: "gr", area: "attica", month: 3, date: "2026-03-08",
      lat: "37.9755", lng: "23.7348",
      name: { el: "Ημιμαραθώνιος Αθήνας", en: "Athens Half Marathon" },
      specs: { el: "21,1 & 5 χλμ · Άσφαλτος", en: "21.1 & 5 km · Road" },
      desc: {
        el: "Διαδρομή μέσα στο ιστορικό κέντρο της Αθήνας, δίπλα από δεκάδες μνημεία, ιδανικό πρώτο μεγάλο βήμα πριν τον μαραθώνιο.",
        en: "A route through the historic centre of Athens, past dozens of monuments, an ideal first big step before the marathon.",
      },
      url: { el: "https://www.athinahalfmarathon.gr/", en: "https://www.athinahalfmarathon.gr/en" },
    },
    {
      id: "spartathlon",
      type: "ultra", region: "gr", area: "peloponnese", month: 9, date: "2027-09-25", dateEnd: "2027-09-26",
      lat: "37.075", lng: "22.43",
      name: { el: "Σπάρταθλον", en: "Spartathlon" },
      specs: { el: "246 χλμ · Υπερμαραθώνιος", en: "246 km · Ultramarathon" },
      desc: {
        el: "Θρυλικός υπερμαραθώνιος, Αθήνα → Σπάρτη, στα χνάρια του Φειδιππίδη. Ένας από τους πιο σκληρούς αγώνες στον κόσμο.",
        en: "Legendary ultramarathon, Athens → Sparta, following the footsteps of Pheidippides. One of the toughest races in the world.",
      },
      url: { el: "https://www.spartathlon.gr/", en: "https://www.spartathlon.gr/" },
    },
    {
      id: "rodopi-ultra-trail",
      type: "ultra", region: "gr", area: "north", month: 10, date: "2027-10-15", dateEnd: "2027-10-17",
      lat: "41.30", lng: "24.65",
      name: { el: "Rodopi Ultra Trail (ROUT)", en: "Rodopi Ultra Trail (ROUT)" },
      specs: { el: "182 χλμ (100 μίλια) · Ορεινός υπερμαραθώνιος", en: "182 km (100 miles) · Mountain ultra" },
      desc: {
        el: "Ο παλαιότερος αγώνας 100 μιλίων στην Ελλάδα, σε συνθήκες ημι-αυτονομίας μέσα στο Εθνικό Πάρκο της Οροσειράς Ροδόπης.",
        en: "The oldest 100-mile race in Greece, run in semi-autonomy conditions through the Rodopi Mountains National Park.",
      },
      url: { el: "https://new.rout.gr/", en: "https://new.rout.gr/" },
    },
    {
      id: "olympus-marathon",
      type: "mountain", region: "gr", area: "north", month: 6,
      lat: "40.088", lng: "22.50",
      name: { el: "Olympus Marathon", en: "Olympus Marathon" },
      specs: { el: "44 χλμ · Ορεινός", en: "44 km · Mountain" },
      desc: {
        el: "Απαιτητικός ορεινός αγώνας στον μυθικό Όλυμπο, με τερματισμό στους Πρίονια.",
        en: "A demanding mountain race on mythical Mount Olympus, finishing at Prionia.",
      },
      url: { el: "https://olympus-marathon.com/", en: "https://olympus-marathon.com/" },
    },
    {
      id: "zagori-mountain-running",
      type: "mountain", region: "gr", area: "epirus", month: 7, date: "2027-07-16", dateEnd: "2027-07-18",
      lat: "39.88", lng: "20.75",
      name: { el: "Zagori Mountain Running", en: "Zagori Mountain Running" },
      specs: { el: "5–80 χλμ · Ορεινός", en: "5–80 km · Mountain" },
      desc: {
        el: "Ορεινό τρέξιμο στα μαγευτικά Ζαγοροχώρια, με διαδρομές για κάθε επίπεδο.",
        en: "Trail running in the stunning Zagori villages, with routes for every level.",
      },
      url: { el: "https://www.zagorirace.gr/", en: "https://www.zagorirace.gr/en/" },
    },
    {
      id: "metsovo-ursa-trail",
      type: "mountain", region: "gr", area: "epirus", month: 5, date: "2027-05-28", dateEnd: "2027-05-30",
      lat: "39.770", lng: "21.183",
      name: { el: "Metsovo Ursa Trail", en: "Metsovo Ursa Trail" },
      specs: { el: "4,6–100 χλμ · Ορεινός", en: "4.6–100 km · Mountain" },
      desc: {
        el: "«Στα χνάρια της αρκούδας», ορεινό τρέξιμο γύρω από το Μέτσοβο, από κάθετο αγώνα 4,6 χλμ μέχρι υπερμαραθώνιο 100 χλμ.",
        en: "\"On the tracks of the bear\", mountain running around Metsovo, from a 4.6 km vertical race to a 100 km ultramarathon.",
      },
      url: { el: "https://www.ursatrail.gr/", en: "https://www.ursatrail.gr/" },
    },
    {
      id: "thessaloniki-marathon",
      type: "road", region: "gr", area: "north", month: 4, date: "2026-04-26",
      lat: "40.626", lng: "22.948",
      name: { el: "Μαραθώνιος Θεσσαλονίκης «Μέγας Αλέξανδρος»", en: "Thessaloniki Marathon \"Alexander the Great\"" },
      seoName: { el: "Μαραθώνιος Θεσσαλονίκης", en: "Thessaloniki Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Μαραθώνιος στη συμπρωτεύουσα, αφιερωμένος στον Μέγα Αλέξανδρο, από την Πέλλα στην παραλία της Θεσσαλονίκης.",
        en: "A marathon in Thessaloniki, dedicated to Alexander the Great, from Pella to the city's waterfront.",
      },
      url: { el: "https://atgm.gr/", en: "https://atgm.gr/?lang=en" },
    },
    {
      id: "thessaloniki-night-half-marathon",
      type: "road", region: "gr", area: "north", month: 10, date: "2026-10-17",
      lat: "40.6326", lng: "22.9409",
      name: { el: "Διεθνής Νυχτερινός Ημιμαραθώνιος Θεσσαλονίκης", en: "Thessaloniki International Night Half Marathon" },
      seoName: { el: "Νυχτερινός Ημιμαραθώνιος Θεσσαλονίκης", en: "Thessaloniki Night Half Marathon" },
      specs: { el: "21,1 / 10 / 5 χλμ · Άσφαλτος", en: "21.1 / 10 / 5 km · Road" },
      desc: {
        el: "Νυχτερινή γιορτή δρόμου με εκκίνηση από την πλατεία Αριστοτέλους, ένας από τους πιο πολυπληθείς αγώνες της χώρας.",
        en: "A night running festival starting from Aristotelous Square, one of the biggest races in the country.",
      },
      url: { el: "https://thesshalfmarathon.org/", en: "https://thesshalfmarathon.org/?lang=en" },
    },
    {
      id: "ioannina-lake-run",
      type: "road", region: "gr", area: "epirus", month: 9, date: "2027-09-18", dateEnd: "2027-09-19",
      lat: "39.667", lng: "20.85",
      name: { el: "Γύρος Λίμνης Ιωαννίνων (Ioannina Lake Run)", en: "Ioannina Lake Run" },
      seoName: { el: "Γύρος Λίμνης Ιωαννίνων", en: "Ioannina Lake Run" },
      specs: { el: "30 / 10 / 5 χλμ · Άσφαλτος", en: "30 / 10 / 5 km · Road" },
      desc: {
        el: "Δημοφιλής αγώνας γύρω από τη λίμνη Παμβώτιδα, με υπέροχη θέα.",
        en: "A popular race around Lake Pamvotida, with beautiful views.",
      },
      url: { el: "https://www.ioanninalakerun.gr/", en: "https://www.ioanninalakerun.gr/en" },
    },
    {
      id: "rhodes-marathon",
      type: "road", region: "gr", area: "islands", month: 4, date: "2027-04-18",
      lat: "36.43", lng: "28.22",
      name: { el: "Διεθνής Μαραθώνιος Ρόδου", en: "Rhodes International Marathon" },
      seoName: { el: "Μαραθώνιος Ρόδου", en: "Rhodes Marathon" },
      specs: { el: "42,2 χλμ & μικρότερες · Άσφαλτος", en: "42.2 km & shorter · Road" },
      desc: {
        el: "Μαραθώνιος με φόντο τη μεσαιωνική πόλη της Ρόδου και τη θάλασσα.",
        en: "A marathon against the backdrop of Rhodes' medieval old town and the sea.",
      },
      url: { el: "https://rhodesmarathon.gr/", en: "https://rhodesmarathon.gr/en/" },
    },
    {
      id: "messinia-challenge",
      type: "road", region: "gr", area: "peloponnese", month: 5, date: "2027-05-14", dateEnd: "2027-05-16",
      lat: "36.92", lng: "21.70",
      name: { el: "Messinia Challenge (πρώην Navarino Challenge)", en: "Messinia Challenge (formerly Navarino Challenge)" },
      seoName: { el: "Messinia Challenge", en: "Messinia Challenge" },
      specs: { el: "21,1 / 10 / 5 χλμ · Άσφαλτος / Παραλία", en: "21.1 / 10 / 5 km · Road / Beach" },
      desc: {
        el: "Αθλητικό event ευεξίας στη Μεσσηνία (Costa Navarino & Πύλος), με δράσεις για όλη την οικογένεια.",
        en: "A sports & wellness event in Messinia (Costa Navarino & Pylos), with activities for the whole family.",
      },
      url: { el: "https://messiniachallenge.com/", en: "https://messiniachallenge.com/" },
    },
    {
      id: "crete-marathon",
      type: "road", region: "gr", area: "crete", month: 4, date: "2027-04-11",
      lat: "35.514", lng: "24.018",
      name: { el: "Crete Marathon (Χανιά)", en: "Crete Marathon (Chania)" },
      specs: { el: "42,2 / 10 / 5 χλμ · Άσφαλτος", en: "42.2 / 10 / 5 km · Road" },
      desc: {
        el: "Μαραθώνιος στα Χανιά, με φόντο την κρητική φύση και τη θάλασσα.",
        en: "A marathon in Chania, against the backdrop of Cretan nature and the sea.",
      },
      url: { el: "https://crete-marathon.gr/", en: "https://crete-marathon.gr/en/home/" },
    },
    {
      id: "spetses-mini-marathon",
      type: "road", region: "gr", area: "islands", month: 10, date: "2026-10-02", dateEnd: "2026-10-04",
      lat: "37.2635", lng: "23.159",
      name: { el: "Spetses Mini Marathon", en: "Spetses Mini Marathon" },
      specs: { el: "25 / 10 / 5 χλμ · Άσφαλτος", en: "25 / 10 / 5 km · Road" },
      desc: {
        el: "Αγωνιστικό τριήμερο στις Σπέτσες, ο κλασικός γύρος του νησιού στα 25 χλμ, μικρότερες αποστάσεις και κολυμβητικοί αγώνες.",
        en: "A racing weekend on Spetses, the classic 25 km loop of the island, shorter distances and swimming races.",
      },
      url: { el: "https://spetsesmarathon.com/", en: "https://spetsesmarathon.com/en/homepage-en/" },
    },
    {
      id: "byzantine-race-megara",
      type: "road", region: "gr", area: "attica", month: 1, date: "2027-01-24",
      lat: "38.000", lng: "23.340",
      name: { el: "Βυζαντινός Αγώνας Δρόμου", en: "Byzantine Race" },
      specs: { el: "49,6 χλμ · Άσφαλτος", en: "49.6 km · Road" },
      desc: {
        el: "Αγώνας δρόμου 49,6 χλμ στα Μέγαρα, μέσα από φυστικεώνες, ελαιώνες και την ακτή Αλεποχωρίου.",
        en: "A 49.6 km road race in Megara, running through pistachio and olive groves along the Alepochori coast.",
      },
      url: { el: "http://vyzantinosagwnas50km.gr/", en: "http://vyzantinosagwnas50km.gr/" },
    },
    {
      id: "nafplio-marathon",
      type: "road", region: "gr", area: "peloponnese", month: 3, date: "2026-03-29",
      lat: "37.567", lng: "22.807",
      name: { el: "Μαραθώνιος Ναυπλίου", en: "Nafplio Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Μαραθώνιος γύρος στο Ναύπλιο, με τη διαδρομή να διανύει δύο φορές το κύκλωμα του ημιμαραθωνίου.",
        en: "A marathon loop through Nafplio, covering the half-marathon circuit twice.",
      },
      url: { el: "https://www.nafplio-marathon.gr/marathonios-dromos/", en: "https://www.nafplio-marathon.gr/marathonios-dromos/" },
    },
    {
      id: "dolichos-delphi-olympia",
      type: "ultra", region: "gr", area: "central", month: 4, date: "2027-04-16", dateEnd: "2027-04-18",
      lat: "38.482", lng: "22.501",
      name: { el: "Δόλιχος Δρόμος «Δελφοί–Ολυμπία»", en: "Dolichos Delphi–Olympia Ultra Race" },
      seoName: { el: "Δόλιχος Δελφοί–Ολυμπία", en: "Dolichos Delphi–Olympia" },
      specs: { el: "255 χλμ · Υπερμαραθώνιος", en: "255 km · Ultramarathon" },
      desc: {
        el: "Υπεραπόσταση 255 χλμ που ενώνει τους Δελφούς με την Αρχαία Ολυμπία μέσα σε 48 ώρες, διασχίζοντας τη Στερεά Ελλάδα και την Πελοπόννησο.",
        en: "A 255 km ultra race linking Delphi to Ancient Olympia within a 48-hour limit, crossing Central Greece into the Peloponnese.",
      },
      url: { el: "https://www.doliho.gr/", en: "https://www.doliho.gr/en/home-english/" },
    },
    {
      id: "corfu-mountain-trail",
      type: "mountain", region: "gr", area: "islands", month: 5, date: "2027-05-08", dateEnd: "2027-05-09",
      lat: "39.624", lng: "19.922",
      name: { el: "Corfu Mountain Trail", en: "Corfu Mountain Trail" },
      specs: { el: "12–103 χλμ · Ορεινός", en: "12–103 km · Mountain" },
      desc: {
        el: "Ορεινό τρέξιμο στην Κέρκυρα με τέσσερις διαδρομές, από τα 12 έως τα 103 χλμ, μέσα από ελαιώνες και ορεινά μονοπάτια του νησιού.",
        en: "Mountain trail running on Corfu with four distances from 12 to 103 km, through olive groves and mountain paths across the island.",
      },
      url: { el: "https://corfumountaintrail.com/", en: "https://corfumountaintrail.com/" },
    },
    {
      id: "olympia-marathon",
      type: "road", region: "gr", area: "peloponnese", month: 11, date: "2026-11-28", dateEnd: "2026-11-29",
      lat: "37.6383", lng: "21.6303",
      name: { el: "Μαραθώνιος Ολυμπίας", en: "Olympia Marathon" },
      specs: { el: "42,2 / 21 / 10 / 3 χλμ · Άσφαλτος", en: "42.2 / 21 / 10 / 3 km · Road" },
      desc: {
        el: "Διεθνής αγώνας δρόμου στην Αρχαία Ολυμπία, γενέτειρα των Ολυμπιακών Αγώνων, οι δρομείς διασχίζουν τα ίδια χώματα όπου αγωνίζονταν οι αρχαίοι Ολυμπιονίκες.",
        en: "An international road race in Ancient Olympia, birthplace of the Olympic Games, runners cross the very grounds where ancient Olympians once competed.",
      },
      url: { el: "https://www.olympiamarathon.gr/", en: "https://www.olympiamarathon.gr/en/" },
    },
    {
      id: "faethon-skyrace",
      type: "mountain", region: "gr", area: "central", month: 7, date: "2026-07-12",
      lat: "40.094", lng: "22.251",
      name: { el: "Faethon Skyrace «Απόστολος Τσουρέκας»", en: "Faethon Skyrace" },
      seoName: { el: "Faethon Skyrace", en: "Faethon Skyrace" },
      specs: { el: "14–23 χλμ · Ορεινός (έως +1.800μ)", en: "14–23 km · Mountain (up to +1,800m)" },
      desc: {
        el: "Ορεινός αγώνας (Skyrunning) με εκκίνηση από τον Κοκκινοπηλό Ελασσόνας, στις δυτικές πλαγιές του Ολύμπου, με υψηλότερο σημείο διαδρομής στα 2.520μ, μέλος του Πανελλήνιου Πρωταθλήματος ITRA.",
        en: "A Skyrunning mountain race starting from Kokkinopilos, Elassona, on the western slopes of Mount Olympus, reaching 2,520m altitude, part of the Greek ITRA Championship.",
      },
      url: { el: "https://faethonrace.gr/", en: "https://faethonrace.gr/" },
    },

    // ── Ευρωπαϊκοί μαραθώνιοι & ημιμαραθώνιοι ───────────────────────────
    {
      id: "rome-marathon",
      type: "road", region: "eu", month: 3, date: "2027-03-14",
      lat: "41.9028", lng: "12.4964",
      country: { el: "Ιταλία", en: "Italy" },
      name: { el: "Μαραθώνιος Ρώμης", en: "Rome Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Διαδρομή-μουσείο, εκκίνηση και τερματισμός στο Κολοσσαίο, περνώντας από Βατικανό, Πιάτσα Ναβόνα και όλη την αιώνια πόλη.",
        en: "A museum of a course, start and finish at the Colosseum, passing the Vatican, Piazza Navona and the whole Eternal City.",
      },
      url: { el: "https://www.runromethemarathon.com/", en: "https://www.runromethemarathon.com/" },
    },
    {
      id: "lisbon-half-marathon",
      type: "road", region: "eu", month: 3, date: "2027-03-07",
      lat: "38.7223", lng: "-9.1393",
      country: { el: "Πορτογαλία", en: "Portugal" },
      name: { el: "Ημιμαραθώνιος Λισαβόνας", en: "Lisbon Half Marathon" },
      specs: { el: "21,1 χλμ · Άσφαλτος", en: "21.1 km · Road" },
      desc: {
        el: "Μοναδική εκκίνηση πάνω στη γέφυρα «25ης Απριλίου» με θέα τον Τάγο, από τους πιο γρήγορους ημιμαραθώνιους στον κόσμο.",
        en: "A unique start on the 25 de Abril Bridge overlooking the Tagus, one of the fastest half marathons in the world.",
      },
      url: { el: "https://www.maratonaclubedeportugal.com/", en: "https://www.maratonaclubedeportugal.com/" },
    },
    {
      id: "london-marathon",
      type: "road", region: "eu", month: 4, date: "2027-04-24", dateEnd: "2027-04-25",
      lat: "51.5074", lng: "-0.1278",
      country: { el: "Ηνωμένο Βασίλειο", en: "United Kingdom" },
      name: { el: "Μαραθώνιος Λονδίνου", en: "London Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος · World Marathon Major", en: "42.2 km · Road · World Marathon Major" },
      desc: {
        el: "Ένας από τους έξι World Marathon Majors, Greenwich → Tower Bridge → Buckingham Palace, με ασύγκριτη ατμόσφαιρα και κλήρωση για θέση.",
        en: "One of the six World Marathon Majors, Greenwich → Tower Bridge → Buckingham Palace, with an unmatched atmosphere and a ballot for entry.",
      },
      url: { el: "https://www.londonmarathonevents.co.uk/london-marathon", en: "https://www.londonmarathonevents.co.uk/london-marathon" },
    },
    {
      id: "paris-marathon",
      type: "road", region: "eu", month: 4, date: "2027-04-04",
      lat: "48.8566", lng: "2.3522",
      country: { el: "Γαλλία", en: "France" },
      name: { el: "Μαραθώνιος Παρισιού", en: "Paris Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Εκκίνηση στα Ηλύσια Πεδία και διαδρομή δίπλα από Λούβρο, Σηκουάνα και Πύργο του Άιφελ, από τους μεγαλύτερους μαραθώνιους της Ευρώπης.",
        en: "Start on the Champs-Élysées, running past the Louvre, the Seine and the Eiffel Tower, one of Europe's biggest marathons.",
      },
      url: { el: "https://www.schneiderelectricparismarathon.com/", en: "https://www.schneiderelectricparismarathon.com/" },
    },
    {
      id: "vienna-city-marathon",
      type: "road", region: "eu", month: 4, date: "2027-04-18",
      lat: "48.2082", lng: "16.3738",
      country: { el: "Αυστρία", en: "Austria" },
      name: { el: "Μαραθώνιος Βιέννης", en: "Vienna City Marathon" },
      specs: { el: "42,2 / 21,1 χλμ · Άσφαλτος", en: "42.2 / 21.1 km · Road" },
      desc: {
        el: "Ο Vienna City Marathon περνά από Σένμπρουν, Πράτερ και Ρινγκ, μαραθώνιος και ημιμαραθώνιος με μουσική σε όλη τη διαδρομή.",
        en: "Past Schönbrunn, the Prater and the Ring, marathon and half marathon with music all along the course.",
      },
      url: { el: "https://www.vienna-marathon.com/", en: "https://www.vienna-marathon.com/" },
    },
    {
      id: "prague-marathon",
      type: "road", region: "eu", month: 5, date: "2027-05-02",
      lat: "50.0755", lng: "14.4378",
      country: { el: "Τσεχία", en: "Czechia" },
      name: { el: "Μαραθώνιος Πράγας", en: "Prague Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Εκκίνηση στην Πλατεία της Παλιάς Πόλης και πέρασμα από τη Γέφυρα του Καρόλου, μια από τις ομορφότερες διαδρομές της Ευρώπης.",
        en: "Start in the Old Town Square and a crossing of Charles Bridge, one of the most beautiful courses in Europe.",
      },
      url: { el: "https://www.runczech.com/", en: "https://www.runczech.com/" },
    },
    {
      id: "berlin-marathon",
      type: "road", region: "eu", month: 9, date: "2027-09-26",
      lat: "52.5200", lng: "13.4050",
      country: { el: "Γερμανία", en: "Germany" },
      name: { el: "Μαραθώνιος Βερολίνου", en: "Berlin Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος · World Marathon Major", en: "42.2 km · Road · World Marathon Major" },
      desc: {
        el: "Η πιο γρήγορη διαδρομή στον κόσμο, εδώ έχουν πέσει τα περισσότερα παγκόσμια ρεκόρ. Τερματισμός κάτω από την Πύλη του Βρανδεμβούργου.",
        en: "The fastest course in the world, more world records have fallen here than anywhere else. Finish under the Brandenburg Gate.",
      },
      url: { el: "https://www.bmw-berlin-marathon.com/", en: "https://www.bmw-berlin-marathon.com/" },
    },
    {
      id: "copenhagen-half-marathon",
      type: "road", region: "eu", month: 9, date: "2027-09-19",
      lat: "55.6761", lng: "12.5683",
      country: { el: "Δανία", en: "Denmark" },
      name: { el: "Ημιμαραθώνιος Κοπεγχάγης", en: "Copenhagen Half Marathon" },
      specs: { el: "21,1 χλμ · Άσφαλτος", en: "21.1 km · Road" },
      desc: {
        el: "Επίπεδη, γρήγορη διαδρομή στο κέντρο της Κοπεγχάγης με τεράστια συμμετοχή, ιδανικός για ατομικό ρεκόρ στον ημιμαραθώνιο.",
        en: "A flat, fast course through central Copenhagen with a huge field, ideal for a half marathon personal best.",
      },
      note: {
        el: "Το 2026 δεν θα διεξαχθεί. Η Κοπεγχάγη φιλοξενεί το Παγκόσμιο Πρωτάθλημα Δρόμου της World Athletics. Επιστρέφει τον Σεπτέμβριο του 2027.",
        en: "Not held in 2026. Copenhagen hosts the World Athletics Road Running Championships instead. Back in September 2027.",
      },
      url: { el: "https://cphhalf.dk/", en: "https://cphhalf.dk/" },
    },
    {
      id: "amsterdam-marathon",
      type: "road", region: "eu", month: 10, date: "2027-10-31",
      lat: "52.3676", lng: "4.9041",
      country: { el: "Ολλανδία", en: "Netherlands" },
      name: { el: "Μαραθώνιος Άμστερνταμ", en: "Amsterdam Marathon" },
      specs: { el: "42,2 / 21,1 χλμ · Άσφαλτος", en: "42.2 / 21.1 km · Road" },
      desc: {
        el: "Εκκίνηση και τερματισμός στο Ολυμπιακό Στάδιο του 1928, με διαδρομή δίπλα στον ποταμό Άμστελ, γρήγορος και γραφικός.",
        en: "Start and finish in the 1928 Olympic Stadium, with a course along the Amstel river, fast and scenic.",
      },
      url: { el: "https://www.tcsamsterdammarathon.nl/", en: "https://www.tcsamsterdammarathon.nl/" },
    },
    {
      id: "valencia-marathon",
      type: "road", region: "eu", month: 12, date: "2026-12-06",
      lat: "39.4699", lng: "-0.3763",
      country: { el: "Ισπανία", en: "Spain" },
      name: { el: "Μαραθώνιος Βαλένθιας", en: "Valencia Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Η «πόλη του τρεξίματος», πανγρήγορη, επίπεδη διαδρομή με εντυπωσιακό τερματισμό πάνω στο νερό, στην Πόλη των Τεχνών και των Επιστημών.",
        en: "The \"city of running\", a lightning-fast, flat course with a spectacular finish over the water at the City of Arts and Sciences.",
      },
      url: { el: "https://www.valenciaciudaddelrunning.com/", en: "https://www.valenciaciudaddelrunning.com/" },
    },
    {
      id: "barcelona-marathon",
      type: "road", region: "eu", month: 3, date: "2027-03-14",
      lat: "41.3851", lng: "2.1734",
      country: { el: "Ισπανία", en: "Spain" },
      name: { el: "Μαραθώνιος Βαρκελώνης", en: "Barcelona Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Διαδρομή μέσα από εμβληματικά σημεία της Βαρκελώνης, από τη Sagrada Família μέχρι το Camp Nou.",
        en: "A course through Barcelona's landmarks, from the Sagrada Família to Camp Nou.",
      },
      url: { el: "https://zurichmaratobarcelona.es/en/", en: "https://zurichmaratobarcelona.es/en/" },
    },
    {
      id: "rotterdam-marathon",
      type: "road", region: "eu", month: 4, date: "2027-04-11",
      lat: "51.9244", lng: "4.4777",
      country: { el: "Ολλανδία", en: "Netherlands" },
      name: { el: "Μαραθώνιος Ρότερνταμ", en: "Rotterdam Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Ένας από τους ταχύτερους μαραθωνίους της Ευρώπης, γνωστός για τα πολλά ρεκόρ που έχουν σημειωθεί στους επίπεδους δρόμους του.",
        en: "One of Europe's fastest marathon courses, known for the many records set on its flat streets.",
      },
      url: { el: "https://nnmarathonrotterdam.nl/en/homepage/", en: "https://nnmarathonrotterdam.nl/en/homepage/" },
    },
    {
      id: "florence-marathon",
      type: "road", region: "eu", month: 11, date: "2026-11-29",
      lat: "43.7696", lng: "11.2558",
      country: { el: "Ιταλία", en: "Italy" },
      name: { el: "Μαραθώνιος Φλωρεντίας", en: "Florence Marathon" },
      specs: { el: "42,2 χλμ · Άσφαλτος", en: "42.2 km · Road" },
      desc: {
        el: "Αφετηρία και τερματισμός στην Piazza del Duomo, με διαδρομή μέσα από το αναγεννησιακό κέντρο της Φλωρεντίας.",
        en: "Start and finish at Piazza del Duomo, running through Florence's Renaissance city centre.",
      },
      url: { el: "https://www.firenzemarathon.it/", en: "https://www.firenzemarathon.it/en/marathon/" },
    },
    {
      id: "venice-marathon",
      type: "road", region: "eu", month: 10, date: "2027-10-24",
      lat: "45.4408", lng: "12.3155",
      country: { el: "Ιταλία", en: "Italy" },
      name: { el: "Μαραθώνιος Βενετίας", en: "Venice Marathon" },
      specs: { el: "42,2 / 21,1 / 10 χλμ · Άσφαλτος", en: "42.2 / 21.1 / 10 km · Road" },
      desc: {
        el: "Εκκίνηση από τη Villa Pisani και διαδρομή μέσα από την ενδοχώρα του Βένετο, με πέρασμα πάνω σε πλωτή γέφυρα μέχρι τον τερματισμό κοντά στην Πλατεία του Αγίου Μάρκου.",
        en: "Starting at Villa Pisani, the course crosses the Veneto mainland and a floating pontoon bridge before finishing near St Mark's Square.",
      },
      url: { el: "https://www.venicemarathon.it/", en: "https://www.venicemarathon.it/en/" },
    },
  ],
};
