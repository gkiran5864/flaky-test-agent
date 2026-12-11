type Run = { test: string; passed: boolean };

function passRate(runs: Run[]): number {
  if (runs.length === 0) return 0;
  return (runs.filter((r) => r.passed).length / runs.length) * 100;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const runs: Run[] = [
    { test: 'login', passed: true },
    { test: 'login', passed: false },
  ];
  console.log(`Pass rate: ${passRate(runs)}%`);
  await wait(1000); // try removing "await" and run again
  console.log('Done after 1 second');
}
main();
