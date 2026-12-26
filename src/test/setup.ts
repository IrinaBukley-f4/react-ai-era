import { enableMapSet } from 'immer';
enableMapSet();

import '@testing-library/jest-dom/vitest';

afterEach(() => {
  localStorage.clear();
});
