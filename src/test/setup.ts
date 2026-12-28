import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

// After every test, remove what the test put on the screen.
afterEach(() => {
    cleanup();
});