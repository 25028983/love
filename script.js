function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createLove() {
  const text = document.createElement('div');
  text.className = 'text';
  text.textContent = 'i love you';
  text.style.left = random(5, 80) + 'vw';
  text.style.top = random(5, 80) + 'vh';
  document.body.appendChild(text);

  setTimeout(() => text.remove(), 2000);
}

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '❤️';
  heart.style.left = random(0, 95) + 'vw';
  heart.style.top = random(0, 95) + 'vh';
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 2000);
}

setInterval(createLove, 600);
setInterval(createHeart, 350);
