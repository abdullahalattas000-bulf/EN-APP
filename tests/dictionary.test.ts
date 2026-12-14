/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { baseForms, dictionarySize, isArabic, lookupWord, pickArabic } from '../src/lib/dictionary';
import { isBlockedPage } from '../src/lib/voa';

test('offline dictionary has the Oxford words and finds inflected forms', () => {
  assert.ok(dictionarySize() > 5000);
  for (const w of ['drink', 'drinks', 'Drank', 'went', 'studied', 'running', 'children', 'bigger', 'making', "doctor's"]) {
    assert.ok(isArabic(lookupWord(w)), `${w} -> ${lookupWord(w)}`);
  }
  assert.equal(lookupWord('went'), lookupWord('go'));
  assert.equal(lookupWord('studied'), lookupWord('study'));
  assert.equal(lookupWord('xyzzy'), undefined);
  assert.ok(baseForms('stopped').includes('stop'));
  assert.ok(baseForms('cities').includes('city'));
});

test('online translations without Arabic are rejected, alternatives are used', () => {
  assert.equal(isArabic('drink'), false);
  assert.equal(isArabic('يشرب'), true);
  assert.equal(pickArabic({ responseData: { translatedText: 'يشرب' } }), 'يشرب');
  assert.equal(
    pickArabic({
      responseData: { translatedText: 'drink' },
      matches: [
        { translation: 'drink', match: 1 },
        { translation: 'مشروب', match: 0.7 },
        { translation: 'يشرب', match: 0.9 },
      ],
    }),
    'يشرب',
  );
  assert.equal(pickArabic({ responseData: { translatedText: 'drink' }, matches: [] }), null);
});

test('VOA error pages are detected and real articles are not', () => {
  assert.equal(
    isBlockedPage('<HTML><HEAD><TITLE>Access Denied</TITLE></HEAD><BODY>You don\'t have permission to access "http://learningenglish.voanews.com/a/x.html" on this server.<P>Reference #18.abc</BODY></HTML>'),
    true,
  );
  assert.equal(isBlockedPage('<html><head><title>Just a moment...</title></head></html>'), true);
  assert.equal(
    isBlockedPage('<html><head><title>Scientists Find New Species - VOA Learning English</title></head><body><div class="wsw"><p>Scientists have found a new kind of frog in the forest.</p></div></body></html>'),
    false,
  );
});
