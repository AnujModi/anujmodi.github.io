/** Problems that must stop a page from being published. */
export function findProblems(html) {
  const problems = [];
  for (const [, label] of html.matchAll(/data-gap="([^"]+)"/g)) problems.push(`missing fact: ${label}`);
  const text = html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
  for (const [number] of text.matchAll(/\(?\b[2-9]\d{2}\)?[-. ]\d{3}[-. ]\d{4}\b/g)) {
    if (!/555[-. ]01\d\d$/.test(number)) problems.push(`phone number: ${number}`); // 555-01xx is reserved for fiction
  }
  for (const [code] of text.matchAll(/\b[ABCEGHJ-NPRSTVXY]\d[A-Z] ?\d[A-Z]\d\b/g)) problems.push(`postal code: ${code}`);
  return problems;
}
