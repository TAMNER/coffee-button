(() => {
  function createDemoState() {
    return { online: true, nextId: 1, entries: [] };
  }

  function setOnline(state, online) {
    return { ...state, online };
  }

  function saveCoffee(state) {
    return {
      ...state,
      nextId: state.nextId + 1,
      entries: [...state.entries, { id: state.nextId, amountPence: 350, status: 'undoable' }],
    };
  }

  function latestUndoableIndex(entries) {
    for (let index = entries.length - 1; index >= 0; index -= 1) {
      if (entries[index].status === 'undoable') return index;
    }
    return -1;
  }

  function undoLatest(state) {
    const index = latestUndoableIndex(state.entries);
    if (index < 0) return state;
    return { ...state, entries: state.entries.filter((_, entryIndex) => entryIndex !== index) };
  }

  function commitLatest(state) {
    const index = latestUndoableIndex(state.entries);
    if (index < 0) return state;
    const entries = [...state.entries];
    entries[index] = { ...entries[index], status: state.online ? 'transferred' : 'waiting' };
    return { ...state, entries };
  }

  function retryWaiting(state) {
    if (!state.online || !state.entries.some((entry) => entry.status === 'waiting')) return state;
    return {
      ...state,
      entries: state.entries.map((entry) => entry.status === 'waiting' ? { ...entry, status: 'transferred' } : entry),
    };
  }

  globalThis.CoffeeButtonDemoState = Object.freeze({
    createDemoState,
    setOnline,
    saveCoffee,
    undoLatest,
    commitLatest,
    retryWaiting,
  });
})();
