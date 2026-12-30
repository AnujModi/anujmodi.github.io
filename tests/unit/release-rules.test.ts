import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JavaScript module
import { findProblems } from '../../scripts/release-rules.mjs';

describe('release rules', () => {
  it('accepts a normal page', () => {
    expect(findProblems('<p>Built in 2024 for 100,000 databases</p>')).toEqual([]);
  });
  it('reports facts that are not confirmed', () => {
    expect(findProblems('<span data-gap="Email">Email to confirm</span>')).toEqual(['missing fact: Email']);
  });
  it.each(['212-867-4321', '(212) 867-4321', '212.867.4321'])('blocks the phone number %s', (n) => {
    expect(findProblems(`<p>${n}</p>`)).toHaveLength(1);
  });
  it('allows numbers reserved for fiction', () => {
    expect(findProblems('<p>416-555-0142</p>')).toEqual([]);
  });
  it('blocks a Canadian postal code', () => {
    expect(findProblems('<p>K1A 0B1</p>')).toHaveLength(1);
  });
  it('ignores drawing coordinates', () => {
    expect(findProblems('<svg><path d="M212 867 4321"/></svg>')).toEqual([]);
  });
});
