document.getElementById('toggleBtn').onclick = () => {
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, {action: 'toggleSTT'});
  });
};
chrome.runtime.onMessage.addListener((msg) => {
  document.getElementById('status').textContent = msg.status;
});
