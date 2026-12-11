// Reads results.json and counts passes and failures per test. No AI here.
import { readFileSync } from 'node:fs';
import { stripVTControlCharacters } from 'node:util';

export type Summary = {
  id: string; passed: number; failed: number;
  errors: string[]; verdict: 'stable' | 'flaky' | 'broken';
};

export function summarize(path = 'results.json'): Summary[] {
  const report = JSON.parse(readFileSync(path, 'utf8'));
  const all = new Map<string, Summary>();

  function walk(suite: any) {
    for (const spec of suite.specs ?? []) {
      const id = `${spec.file} > ${spec.title}`;
      const s: Summary = all.get(id) ??
        { id, passed: 0, failed: 0, errors: [], verdict: 'stable' };
      for (const t of spec.tests)
        for (const r of t.results) {
          if (r.status === 'passed') s.passed++;
          else if (r.status === 'failed' || r.status === 'timedOut') {
            s.failed++;
            // Remove terminal colour codes and keep the message short
            s.errors.push(stripVTControlCharacters(r.error?.message ?? '').slice(0, 800));
          }
        }
      all.set(id, s);
    }
    for (const child of suite.suites ?? []) walk(child);
  }
  for (const suite of report.suites) walk(suite);

  for (const s of all.values())
    s.verdict = s.failed === 0 ? 'stable' : s.passed === 0 ? 'broken' : 'flaky';
  return [...all.values()];
}
