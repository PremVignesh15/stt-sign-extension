chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({isActive: false});
});
