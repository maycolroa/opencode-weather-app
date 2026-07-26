export function mockFetch(body: unknown, ok = true) {
  globalThis.fetch = Object.assign(async () =>
    new Response(JSON.stringify(body), { status: ok ? 200 : 500 })
  , { preconnect: () => {} }) as typeof globalThis.fetch;
}
