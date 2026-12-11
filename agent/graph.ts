// The agent: collect -> classify -> ask you -> report
import { writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { StateGraph, Annotation, START, END, MemorySaver, interrupt, Command }
  from '@langchain/langgraph';
import { summarize, type Summary } from './summarize';
import { classify } from './classify';

type Finding = Awaited<ReturnType<typeof classify>>;

const State = Annotation.Root({
  tests: Annotation<Summary[]>(),
  findings: Annotation<Finding[]>(),
  approved: Annotation<boolean>(),
});

const graph = new StateGraph(State)
  .addNode('collect', () => ({
    tests: summarize().filter((t) => t.verdict !== 'stable'),
  }))
  .addNode('classifyAll', async (s) => {
    const findings: Finding[] = [];
    for (const t of s.tests) findings.push(await classify(t));
    return { findings };
  })
  // Pauses here until a human answers
  .addNode('approve', (s) => ({ approved: interrupt(s.findings) === 'yes' }))
  .addNode('report', (s) => {
    writeFileSync('flaky-report.json',
      JSON.stringify({ approved: s.approved, findings: s.findings }, null, 2));
    return {};
  })
  .addEdge(START, 'collect')
  .addEdge('collect', 'classifyAll')
  .addEdge('classifyAll', 'approve')
  .addEdge('approve', 'report')
  .addEdge('report', END)
  .compile({ checkpointer: new MemorySaver() });

async function main() {
  const config = { configurable: { thread_id: 'run-1' } };
  const paused = await graph.invoke({}, config);
  console.log(paused.findings);

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question('Approve these findings? (yes/no) ');
  rl.close();

  await graph.invoke(new Command({ resume: answer.trim().toLowerCase() }), config);
  console.log('Saved flaky-report.json');
}
main();
