import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// RTL's own auto-cleanup only registers when `test.globals` is on; we keep
// globals off for explicit imports, so unmount components after every test.
afterEach(() => {
  cleanup();
});
