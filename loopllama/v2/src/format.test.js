// format.test.js -- unit tests for string helpers in format.js.

import { describe, it, expect } from 'vitest';
import { normalizeSpace, matchesAllWords } from './format.js';

describe('normalizeSpace', () => {
  it('trims ends', () => {
    expect(normalizeSpace('  Dune — Bob Evans  ')).toBe('Dune — Bob Evans');
  });

  it('collapses internal runs of whitespace', () => {
    expect(normalizeSpace('Tenafly By Night •  Week Two')).toBe('Tenafly By Night • Week Two');
  });

  it('converts non-breaking spaces to normal spaces', () => {
    expect(normalizeSpace('Exactly Like You •\u00a0Week Three')).toBe('Exactly Like You • Week Three');
  });

  it('handles empty and null input', () => {
    expect(normalizeSpace('')).toBe('');
    expect(normalizeSpace('   ')).toBe('');
    expect(normalizeSpace(null)).toBe('');
  });
});

describe('matchesAllWords', () => {
  const title = 'STUDY IN E MINOR - Op. 48, No. 5 - Mauro Giuliani';

  it('matches all words in any order, ignoring case', () => {
    expect(matchesAllWords(title, 'giuliani 48 5')).toBe(true);
    expect(matchesAllWords(title, 'MAURO study')).toBe(true);
  });

  it('matches partial words', () => {
    expect(matchesAllWords(title, 'giu stu')).toBe(true);
  });

  it('fails if any word is missing', () => {
    expect(matchesAllWords(title, 'giuliani etude')).toBe(false);
  });

  it('treats non-breaking spaces and extra spaces as word breaks', () => {
    expect(matchesAllWords(title, '  giuliani\u00a0study ')).toBe(true);
    expect(matchesAllWords('Exactly Like You •\u00a0Week Three', 'you • week')).toBe(true);
  });

  it('matches everything on an empty or blank query', () => {
    expect(matchesAllWords(title, '')).toBe(true);
    expect(matchesAllWords(title, '   ')).toBe(true);
  });
});
