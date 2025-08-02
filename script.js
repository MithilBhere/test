const revealBtn = document.getElementById("revealBtn");
const startScreen = document.querySelector(".start-screen");
const messageContainer = document.querySelector(".message-container");

// Background music setup
let audio = new Audio("Navsachi Gauri Mazi _.mp3");
audio.loop = true;

revealBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  messageContainer.classList.add("show");

  // Play music
  audio.play();

  // Start hearts
  setInterval(createHeart, 300);
});

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = `${Math.random() * 10 + 20}px`;
  heart.style.animationDuration = Math.random() * 2 + 4 + "s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}
