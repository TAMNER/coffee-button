# Coffee Button

I made my first phone app during a mock hackathon. Each time I walk past
a coffee shop without buying a drink, I tap the cup. At the end of the
month I can see how much I've set aside.

<p>
  <img src="docs/screens/cup.png" width="260" alt="A coffee cup with the amount saved this month">
  <img src="docs/screens/shelf.png" width="260" alt="Savings targets and a graph comparing the amount saved with the amount invested">
</p>

## Try a missed connection

[Download the project](https://github.com/TAMNER/coffee-button/archive/refs/heads/main.zip),
unzip it and open [docs/demo.html](docs/demo.html). Tap the cup and try
**Undo press**. Then choose **Simulate offline**, tap again and wait five
seconds. Clear the checkbox and retry. The ledger should show one transfer
for £3.50.

The [demo](docs/demo-state.js) uses the app's artwork and a small simulated
ledger. No account or installation is needed. Nothing goes to a bank.
Reloading clears the example.

## How the app works

The Home Screen app records a press locally. There is a five-second window
to undo it before the optional transfer can start. I can record a saving
while the phone is offline. The ledger tracks each saving and the status
of its transfer separately.

The [savings graph](src/domain/savings-series.ts) makes a second distinction.
The line for money saved moves with each press. The line for money invested
only moves when I settle the ledger. You can see the earlier designs in the
[interactive mockups](mockups/pictures-and-graph.html).

## Run the app and tests

Use Node.js 22. The last command starts the development server.

```sh
npm ci
npm test
npm run build
npm run dev
```

The [domain tests](src/domain) exercise the ledger and the rules around
transfers. The [relay tests](src/relay) run against a fake bank service.
GitHub Actions tests and builds the app. The [device checklist](docs/DEVICE-CHECKLIST.md)
covers the parts that need a phone, including installation and haptics.

## Where a bank token goes

The optional Starling integration stores a personal access token in the
browser's IndexedDB. During a bank action, the browser sends it over HTTPS
to the configured relay. The relay forwards it to Starling. A relay operator
can see that credential, so only use a deployment you control and trust.
The export omits the token and the investment link. Import ignores both.

I built this with Claude Code and other coding assistants. The
[design record](docs/DESIGN.md), [tickets](.scratch/coffee-button/issues)
and [development notes](docs/HANDOFF.md) show how the app changed as I
tried it on my phone.
