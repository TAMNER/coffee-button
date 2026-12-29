(() => {
  const { commitLatest, createDemoState, retryWaiting, saveCoffee, setOnline, undoLatest } = globalThis.CoffeeButtonDemoState;
  const saveButton = document.querySelector('#save');
  const offlineToggle = document.querySelector('#offline');
  const undoButton = document.querySelector('#undo');
  const finishButton = document.querySelector('#finish-window');
  const retryButton = document.querySelector('#retry');
  const resetButton = document.querySelector('#reset');
  const connection = document.querySelector('#connection');
  const countdown = document.querySelector('#undo-countdown');
  const total = document.querySelector('#total');
  const entries = document.querySelector('#entries');
  const queueNote = document.querySelector('#queue-note');

  let state = createDemoState();
  let undoEndsAt = 0;
  let timer;

  function money(pence) {
    return `£${(pence / 100).toFixed(2)}`;
  }

  function stopTimer() {
    if (timer !== undefined) window.clearInterval(timer);
    timer = undefined;
    undoEndsAt = 0;
  }

  function render() {
    const undoable = state.entries.some((entry) => entry.status === 'undoable');
    const waiting = state.entries.filter((entry) => entry.status === 'waiting').length;
    const recorded = state.entries.reduce((sum, entry) => sum + entry.amountPence, 0);
    connection.textContent = state.online ? 'Online' : 'Offline';
    connection.dataset.offline = String(!state.online);
    offlineToggle.checked = !state.online;
    saveButton.disabled = undoable;
    undoButton.disabled = !undoable;
    finishButton.disabled = !undoable;
    retryButton.disabled = !state.online || waiting === 0;
    total.textContent = money(recorded);
    queueNote.textContent = waiting === 0
      ? 'No transfers waiting.'
      : `${waiting} transfer${waiting === 1 ? '' : 's'} waiting.`;

    entries.replaceChildren(...state.entries.map((entry) => {
      const row = document.createElement('li');
      const amount = document.createElement('strong');
      const status = document.createElement('span');
      amount.textContent = `Coffee ${money(entry.amountPence)}`;
      status.className = 'demo-entry-status';
      status.textContent = entry.status === 'undoable'
        ? 'Undo available'
        : entry.status === 'waiting' ? 'Waiting' : 'Transferred';
      row.append(amount, status);
      return row;
    }));
  }

  function finishUndoWindow() {
    stopTimer();
    state = commitLatest(state);
    countdown.textContent = '';
    render();
  }

  function tick() {
    const seconds = Math.max(0, Math.ceil((undoEndsAt - Date.now()) / 1000));
    countdown.textContent = seconds > 0 ? `Undo available for ${seconds}s` : '';
    if (seconds === 0) finishUndoWindow();
  }

  saveButton.addEventListener('click', () => {
    state = saveCoffee(state);
    undoEndsAt = Date.now() + 5_000;
    render();
    tick();
    timer = window.setInterval(tick, 200);
  });

  undoButton.addEventListener('click', () => {
    stopTimer();
    state = undoLatest(state);
    countdown.textContent = 'Undone';
    render();
  });

  finishButton.addEventListener('click', finishUndoWindow);
  offlineToggle.addEventListener('change', () => {
    state = setOnline(state, !offlineToggle.checked);
    render();
  });
  retryButton.addEventListener('click', () => {
    state = retryWaiting(state);
    render();
  });
  resetButton.addEventListener('click', () => {
    stopTimer();
    state = createDemoState();
    countdown.textContent = '';
    render();
  });

  render();
})();
