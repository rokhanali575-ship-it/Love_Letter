// Current Date Set Karein
document.getElementById('currentDate').innerText = new Date().toLocaleDateString('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric'
});

// Background Floating Hearts Generator
const bgHearts = document.getElementById('bgHearts');
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('floating-heart');
  heart.innerHTML = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = Math.random() * 3 + 4 + 's';
  heart.style.fontSize = Math.random() * 15 + 15 + 'px';
  bgHearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}
setInterval(createHeart, 400);

// Navigation Functions
function openEnvelopeScene() {
  switchScene('scene1', 'scene2');
}

function switchScene(fromId, toId) {
  document.getElementById(fromId).classList.remove('active');
  document.getElementById(toId).classList.add('active');
}

// Letter Typewriter Text Content
const message = `Some people spend their entire lives searching for happiness.

I found mine the moment you entered my life.

Every smile of yours makes my world brighter. Thank you for being the most beautiful part of my story. ❤`;

let index = 0;

function breakSeal() {
  switchScene('scene2', 'scene3');
  typeWriter();
}

function typeWriter() {
  const container = document.getElementById('typewriterText');
  if (index < message.length) {
    container.innerHTML += message.charAt(index);
    index++;
    setTimeout(typeWriter, 40); // Typing speed
  } else {
    document.getElementById('letterFooter').classList.remove('hidden');
  }
}

function restart() {
  index = 0;
  document.getElementById('typewriterText').innerHTML = '';
  document.getElementById('letterFooter').classList.add('hidden');
  switchScene('scene3', 'scene1');
}