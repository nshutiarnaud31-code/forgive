const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const title = document.getElementById("title");
const message = document.getElementById("message");

const noMessages = [
  "Please? 🥺",
  "Pretty please? 💔",
  "Don't do this 😭",
  "I’ll keep asking 😭",
  "You matter a lot 💖",
  "Come onnn 😢",
  "I promise I'll improve 🥹",
  "Please forgive me ❤️"
];

let count = 0;

// NO button behavior
noBtn.addEventListener("click", () => {
  count++;

  noBtn.innerText = noMessages[count % noMessages.length];

  // grow YES button
  let size = parseFloat(window.getComputedStyle(yesBtn).fontSize);
  yesBtn.style.fontSize = (size + 4) + "px";

  // move NO button randomly
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// YES button behavior
yesBtn.addEventListener("click", () => {
  title.innerText = "Awesome! 💖";
  message.innerText = "Thank you for forgiving me. I really appreciate it ❤️";

  document.querySelector(".buttons").style.display = "none";

  createHearts();
});

// floating hearts
function createHearts(){
  for(let i = 0; i < 40; i++){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }
}