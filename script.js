
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const heartsContainer = document.getElementById("hearts");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
  message.classList.remove("hidden");
  message.innerHTML = "YAY!! 💕 I knew you'd say yes 😍<br>Happy Valentine's Day, Ella!<br>From Jonathan 💖";
  yesBtn.disabled = true;
  noBtn.disabled = true;
  startHearts();
});

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
  heart.innerText = '💖';
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 4000);
}

function startHearts() {
  setInterval(createHeart, 300);
}
