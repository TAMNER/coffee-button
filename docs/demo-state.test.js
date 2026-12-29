import { describe, expect, it } from 'vitest';
import './demo-state.js';

const { commitLatest, createDemoState, retryWaiting, saveCoffee, setOnline, undoLatest } = globalThis.CoffeeButtonDemoState;

describe('offline demo state', () => {
  it('records a fictional coffee press and lets the user undo it before it is committed', () => {
    const saved = saveCoffee(createDemoState());
    expect(saved.entries).toHaveLength(1);
    expect(saved.entries[0]).toMatchObject({ amountPence: 350, status: 'undoable' });

    const undone = undoLatest(saved);
    expect(undone.entries).toHaveLength(0);
  });

  it('keeps a committed offline transfer waiting, then retries it when online', () => {
    const offline = setOnline(createDemoState(), false);
    const waiting = commitLatest(saveCoffee(offline));
    expect(waiting.entries[0].status).toBe('waiting');
    expect(retryWaiting(waiting).entries[0].status).toBe('waiting');

    const online = setOnline(waiting, true);
    expect(retryWaiting(online).entries[0].status).toBe('transferred');
  });

  it('does not retry while disconnected', () => {
    const state = commitLatest(saveCoffee(setOnline(createDemoState(), false)));
    expect(retryWaiting(state).entries[0].status).toBe('waiting');
  });
});
