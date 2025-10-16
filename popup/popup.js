function showStatus(message, isError = false) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = message;
  statusEl.className = 'status ' + (isError ? 'error' : 'success');
  
  setTimeout(() => {
    statusEl.className = 'status';
  }, 3000);
}

document.addEventListener('DOMContentLoaded', async () => {
  const apiKeyInput = document.getElementById('apiKey');
  const modelInput = document.getElementById('model');
  const saveBtn = document.getElementById('saveBtn');
  const runBtn = document.getElementById('runBtn');
  const data = await chrome.storage.sync.get(['openai_api_key','model']);
  if (data.openai_api_key) apiKeyInput.value = data.openai_api_key;
  if (data.model) modelInput.value = data.model;

  saveBtn.addEventListener('click', async () => {
    const val = apiKeyInput.value.trim();
    const modelVal = modelInput.value.trim() || 'gpt-4o-mini';
    
    if (!val) {
      showStatus('Please enter an API key', true);
      return;
    }
    
    await chrome.storage.sync.set({ openai_api_key: val, model: modelVal });
    showStatus('Settings saved');
  });

  runBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) {
      showStatus('No active tab found', true);
      return;
    }
    
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
      });
      showStatus('Extension activated');
      setTimeout(() => window.close(), 1000);
    } catch (err) {
      showStatus('Error: ' + err.message, true);
    }
  });
});
