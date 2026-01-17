
chrome.runtime.onMessage.addListener(async (msg) => {
  if (msg.type === 'SAVE_DATA') {
    const store = await chrome.storage.local.get('zoho_data');
    const data = store.zoho_data || {};
    const list = data[msg.module] || [];

    const map = new Map(list.map(i => [i.id, i]));
    msg.payload.forEach(i => map.set(i.id, i));

    data[msg.module] = Array.from(map.values());
    data.lastSync = { ...(data.lastSync || {}), [msg.module]: Date.now() };

    await chrome.storage.local.set({ zoho_data: data });
  }
});
