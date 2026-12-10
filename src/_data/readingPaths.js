// Σειρές ανάγνωσης στην Επιστήμη: ξεκινούν από μια ερώτηση, περνούν από άρθρα με τη σειρά και
// τελειώνουν σε εργαλείο. Φαίνονται ψηλά στη σελίδα «Η Επιστήμη του Τρεξίματος»
// (src/_includes/reading-paths.njk). Μέσα σε κάθε άρθρο μιας σειράς, στο τέλος, φαίνεται σε ποιο
// βήμα είσαι και ποιο είναι το επόμενο (src/_includes/path-next.njk).
// Αξιολόγηση επισκέπτη 8/12/2026 (Π2), docs/adr/0018.
//
// Κάθε βήμα είναι είτε άρθρο ({ post: "<slug>" }, ο τίτλος έρχεται από το postsData.js)
// είτε εργαλείο ({ tool: "<σελίδα>", el, en }). Ένα άρθρο καλό είναι να ανήκει σε μία μόνο σειρά.
module.exports = [
  {
    id: "palmoi",
    q: {
      el: "Γιατί ανεβαίνουν οι παλμοί μου ενώ τρέχω χαλαρά;",
      en: "Why does my heart rate climb on an easy run?",
    },
    steps: [
      { post: "post-easy-running" },
      { post: "post-zones-palmon" },
      { post: "post-cardiac-drift" },
      { tool: "zones-palmon", el: "Υπολόγισε τις δικές σου ζώνες", en: "Work out your own zones" },
    ],
  },
  {
    id: "antoxi",
    q: {
      el: "Τι κάνει έναν δρομέα πιο γρήγορο σε απόσταση;",
      en: "What makes a runner faster over distance?",
    },
    steps: [
      { post: "post-vo2max" },
      { post: "post-lactate-threshold" },
      { post: "post-running-economy" },
      { tool: "provlepsi-agona", el: "Πρόβλεψε τον χρόνο σου σε αγώνα", en: "Predict your race time" },
    ],
  },
];
