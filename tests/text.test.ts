/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { normalizeWord, splitSentences, textToParagraphs, tokenize } from '../src/lib/text';

test('splitSentences splits on . ! ? and keeps abbreviations together', () => {
  assert.deepEqual(splitSentences('Hello there. How are you? I am fine!'), ['Hello there.', 'How are you?', 'I am fine!']);
  assert.deepEqual(splitSentences('Mr. Smith arrived at 5 p.m. today. He was late.'), [
    'Mr. Smith arrived at 5 p.m. today.',
    'He was late.',
  ]);
  assert.deepEqual(splitSentences('No final period'), ['No final period']);
  assert.deepEqual(splitSentences('"Stop!" she said. Then she left.'), ['"Stop!" she said.', 'Then she left.']);
});

test('tokenize separates punctuation from words', () => {
  const tokens = tokenize('"Hello," she said.');
  const words = tokens.filter((t) => t.kind === 'word');
  assert.deepEqual(
    words.map((t) => (t.kind === 'word' ? [t.before, t.word, t.after] : null)),
    [['"', 'Hello', ',"'], ['', 'she', ''], ['', 'said', '.']],
  );
  assert.equal(tokens.map((t) => t.text).join(''), '"Hello," she said.');
});

test('tokenize keeps contractions and hyphenated words whole', () => {
  const words = tokenize("I'm a well-known co-worker's friend.").filter((t) => t.kind === 'word');
  assert.deepEqual(words.map((t) => (t.kind === 'word' ? t.word : '')), ["I'm", 'a', 'well-known', "co-worker's", 'friend']);
});

test('normalizeWord lowercases and unifies apostrophes', () => {
  assert.equal(normalizeWord('Don’t'), "don't");
});

test('textToParagraphs splits on newlines', () => {
  assert.deepEqual(textToParagraphs('One. Two.\n\nThree.'), [['One.', 'Two.'], ['Three.']]);
});
