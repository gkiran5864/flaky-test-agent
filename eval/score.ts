// Compares the agent's answers with the true causes in labels.json
import { readFileSync } from 'node:fs';
import { summarize } from '../agent/summarize';
import { classify } from '../agent/classify';

async function main() {
  const labels: Record<string, string> =
    JSON.parse(readFileSync('eval/labels.json', 'utf8'));
  let total = 0, correct = 0, bugs = 0, bugsMissed = 0;

  for (const test of summarize()) {
    const truth = labels[test.id];
    if (!truth || test.verdict === 'stable') continue;
    const { cause } = await classify(test);
    total++;
    if (cause === truth) correct++;
    if (truth === 'real-bug') {
      bugs++;
      if (!['real-bug', 'unknown'].includes(cause)) bugsMissed++;
    }
    console.log(test.id, '| truth:', truth, '| agent:', cause);
  }
  console.log(`Accuracy: ${correct}/${total}`);
  console.log(`Real bugs called something else: ${bugsMissed}/${bugs}`);
}
main();
