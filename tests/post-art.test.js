// Τεστ για το πού μπαίνει το γραφικό μέσα στο άρθρο (scripts/post-art.js, artAfterIntro)
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { artAfterIntro } = require('../scripts/post-art.js');

const ART = '<div class="post-art"></div>';

test('το γραφικό μπαίνει μετά την πρώτη παράγραφο', () => {
  const out = artAfterIntro('<p>Εισαγωγή.</p>\n<p>Δεύτερη.</p>\n<h3>Τίτλος</h3>', ART);
  assert.equal(out, '<p>Εισαγωγή.</p>\n' + ART + '\n<p>Δεύτερη.</p>\n<h3>Τίτλος</h3>');
});

test('η πρώτη παράγραφος μπορεί να έχει μορφοποίηση και να σπάει σε γραμμές', () => {
  const out = artAfterIntro('<p>Ο <strong>Kipchoge</strong>\nτρέχει.</p><p>Μετά.</p>', ART);
  assert.ok(out.startsWith('<p>Ο <strong>Kipchoge</strong>\nτρέχει.</p>\n' + ART));
});

test('αν το άρθρο δεν ξεκινά με παράγραφο, το γραφικό μένει πάνω πάνω', () => {
  const tldr = '<div class="tldr"><p>Περίληψη.</p></div>\n<p>Κείμενο.</p>';
  assert.equal(artAfterIntro(tldr, ART), ART + tldr);
});

test('κενό περιεχόμενο δεν σπάει', () => {
  assert.equal(artAfterIntro('', ART), ART);
  assert.equal(artAfterIntro(undefined, ART), ART);
});
