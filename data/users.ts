// Demo accounts only. Never put real passwords in test data.
export const validUser = { name: 'demo', password: 'demo123' };

export const badLogins = [
  { title: 'wrong password', name: 'demo', password: 'nope' },
  { title: 'unknown user', name: 'ghost', password: 'demo123' },
  { title: 'empty form', name: '', password: '' },
];
