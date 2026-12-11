import { summarize } from './summarize';

console.table(summarize().map(({ errors, ...row }) => row));
