import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { jobs } from '../../src/data/profile';
import { demos, projects } from '../../src/data/projects';

describe('content', () => {
  it('lists exactly one current job, first', () => {
    expect(jobs.map((j) => j.end === 'Present')).toEqual([true, ...jobs.slice(1).map(() => false)]);
  });
  it.each(projects)('$name does not claim planned work as finished', (p) => {
    expect(p.built.filter((x) => p.planned.includes(x))).toEqual([]);
    if (p.status === 'Built') expect(p.planned).toEqual([]);
    else expect(p.planned.length).toBeGreaterThan(0);
  });
  it.each(projects)('$name has a case study', (p) => {
    expect(existsSync(`src/pages/work/${p.slug}.astro`)).toBe(true);
  });
  it.each(demos)('$name exists', (d) => {
    expect(existsSync(`src/pages${d.url.slice(0, -1)}.astro`)).toBe(true);
  });
});
