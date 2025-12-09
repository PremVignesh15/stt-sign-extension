let recognition;
let overlay;
let isActive = false;

overlay = document.createElement('div');

overlay.id = 'stt-sign-overlay';
overlay.innerHTML = `
  <div class="caption-box"></div>
  <div class="sign-video-container"></div>
`;
document.body.appendChild(overlay);

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === 'toggleSTT') toggleSTT();
});

function toggleSTT() {
  isActive = !isActive;
  if (isActive) startSTT(); else stopSTT();
}

function startSTT() {
  recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = document.getElementById('hiToggle')?.checked ? 'hi-IN' : 'en-US';
  recognition.onresult = (e) => {
    const text = Array.from(e.results).map(r => r[0].transcript).join('');
    updateCaption(text);
    textToSign(text);
  };
  recognition.start();
}

function textToSign(text) {
  fetch(chrome.runtime.getURL('signs.json')).then(r => r.json()).then(mappings => {
    const words = text.toLowerCase().split(/\s+/);
    const videoContainer = overlay.querySelector('.sign-video-container');
    videoContainer.innerHTML = '';
    words.forEach(word => {
      if (mappings[word]) {
        const video = document.createElement('video');
        video.src = mappings[word]; // Your .webm paths [memory:9]
        video.autoplay = true;
        video.muted = true;
        videoContainer.appendChild(video);
      }
    });
  });
}

function updateCaption(text) {
  overlay.querySelector('.caption-box').textContent = text;
}

// Google Meet positioning
if (window.location.hostname.includes('meet.google.com')) {
  positionForMeet();
}
