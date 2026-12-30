// Last gate before publishing: no unconfirmed facts, phone numbers or postal codes.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { findProblems } from './release-rules.mjs';

const files = globSync('dist/**/*.html');
const problems = files.flatMap((f) => [...new Set(findProblems(readFileSync(f, 'utf8')))].map((p) => `${f}: ${p}`));
if (!files.length) problems.push('dist is empty; run the build first');
if (!existsSync('dist/resume.pdf')) problems.push('dist/resume.pdf is missing');
if (problems.length) {
  console.error(`Not ready to publish:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`Ready to publish: ${files.length} pages checked.`);
