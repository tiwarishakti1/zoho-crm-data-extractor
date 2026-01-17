
export function extract() {
  const rows = document.querySelectorAll('[data-testid="table-row"]');
  const data = Array.from(rows).map((r, i) => ({
    id: 'lead-' + i,
    name: r.innerText.split('\n')[0]
  }));

  chrome.runtime.sendMessage({
    type: 'SAVE_DATA',
    module: 'leads',
    payload: data
  });
}
