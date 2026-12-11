// Asks the model WHY a test fails.
import { ChatGoogle } from '@langchain/google';
import { z } from 'zod';
import type { Summary } from './summarize';

const Finding = z.object({
  cause: z.enum(['timing', 'test-data', 'locator', 'environment', 'real-bug', 'unknown']),
  evidence: z.string(),
  suggestion: z.string(),
});

export async function classify(test: Summary) {
  const model = new ChatGoogle({
    model: process.env.GEMINI_MODEL!,
    temperature: 0,
  }).withStructuredOutput(Finding);

  const finding = await model.invoke(
    'Classify why this Playwright test fails. ' +
    'Intermittent failures can still be real bugs. ' +
    'If the evidence is weak, answer unknown.\n' +
    JSON.stringify({ ...test, errors: test.errors.slice(0, 3) }));
  return { id: test.id, ...finding };
}
