# Development record

I started Coffee Button on 3 November 2026. The [design notes](DESIGN.md)
record the decisions behind the app. Each [ticket](../.scratch/coffee-button/issues)
lists its own acceptance checks. A tick in the test suite doesn't establish
how a phone behaves when the app goes into the background.

## Local checks

```sh
npm ci
npm test
npm run build
npm run dev
```

Use Node.js 22. The [standalone demo](demo.html) also runs directly from
disk. It simulates the undo window and a delayed transfer using invented
amounts and clears its state on reload.

## Where to look

- [Domain](../src/domain) contains the rules and their unit tests.
- [Adapters](../src/adapters) and [storage](../src/storage) connect the
  rules to the browser and IndexedDB.
- [UI](../src/ui) handles taps, animation and settings. Use the
  [phone checklist](DEVICE-CHECKLIST.md) for behaviour specific to iOS.
- [Relay tests](../src/relay) exercise the Node server and Cloudflare Worker
  with a fake upstream. They need local ports. They never transfer real money.

The optional Starling token stays in IndexedDB between uses. A requested
bank operation sends it through the configured relay to Starling over HTTPS.
The demo includes no Starling code.

The public repository runs tests and a production build on GitHub. Deployment
and the settings of any personal installation are separate from that workflow.
[CLAUDE.md](../CLAUDE.md) records the development conventions.
