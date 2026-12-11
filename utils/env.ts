// Change the target without editing tests: API_URL=... npm test
export const env = {
  apiURL: process.env.API_URL ?? 'http://localhost:3000',
};
