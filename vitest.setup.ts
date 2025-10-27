import "@testing-library/jest-dom/vitest";
import { afterEach, beforeAll, afterAll } from "vitest";
import { server } from "./src/mock";

import fetch, { Headers, Request, Response } from 'cross-fetch';

(global).fetch = fetch;
(global).Headers = Headers;
(global).Request = Request;
(global).Response = Response;

// Provide AbortController only if missing
(global).AbortController = globalThis.AbortController



beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
