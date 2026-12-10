// Τεστ για τις σειρές ανάγνωσης (src/_data/readingPaths.js): κάθε βήμα πρέπει να δείχνει σε
// άρθρο ή σελίδα που υπάρχει, και ένα άρθρο να ανήκει σε μία μόνο σειρά (αλλιώς το «Επόμενο»
// στο τέλος του άρθρου δεν ξέρει ποια σειρά να ακολουθήσει).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const paths = require(path.join(ROOT, 'src', '_data', 'readingPaths.js'));
const postsData = require(path.join(ROOT, 'src', '_data', 'postsData.js'));
const posts = (typeof postsData === 'function' ? postsData() : postsData).posts;

test('κάθε σειρά έχει ερώτηση στις δύο γλώσσες και τουλάχιστον δύο βήματα', () => {
  for (const p of paths) {
    assert.ok(p.id && p.q.el && p.q.en, `σειρά χωρίς id ή ερώτηση: ${JSON.stringify(p.q)}`);
    assert.ok(p.steps.length >= 2, `${p.id}: λίγα βήματα`);
  }
});

test('κάθε άρθρο σε σειρά υπάρχει, σε ελληνικά και αγγλικά', () => {
  for (const p of paths) {
    for (const s of p.steps.filter((x) => x.post)) {
      assert.ok(posts.some((x) => x.slug === s.post), `${p.id}: δεν υπάρχει άρθρο ${s.post}`);
      for (const f of [`${s.post}.md`, `${s.post}-en.md`]) {
        assert.ok(fs.existsSync(path.join(ROOT, 'src', 'posts', f)), `${p.id}: λείπει το ${f}`);
      }
    }
  }
});

test('κάθε εργαλείο σε σειρά έχει σελίδα και κείμενο στις δύο γλώσσες', () => {
  for (const p of paths) {
    for (const s of p.steps.filter((x) => x.tool)) {
      assert.ok(s.el && s.en, `${p.id}: εργαλείο ${s.tool} χωρίς κείμενο`);
      for (const f of [`${s.tool}.njk`, `${s.tool}-en.njk`]) {
        assert.ok(fs.existsSync(path.join(ROOT, 'src', f)), `${p.id}: λείπει το src/${f}`);
      }
    }
  }
});

test('ένα άρθρο ανήκει σε μία μόνο σειρά', () => {
  const seen = new Map();
  for (const p of paths) {
    for (const s of p.steps.filter((x) => x.post)) {
      assert.ok(!seen.has(s.post), `το ${s.post} είναι και στη ${seen.get(s.post)} και στη ${p.id}`);
      seen.set(s.post, p.id);
    }
  }
});
