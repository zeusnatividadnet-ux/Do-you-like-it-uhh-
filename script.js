const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const message = document.getElementById("message");
const card = document.getElementById("card");
const catGif = document.getElementById("catGif");

let trollCount = 0;
let disappeared = false;

noBtn.addEventListener("mouseover", () => {
  if (disappeared) return;

  trollCount++;
  const randomX = Math.random() * (window.innerWidth - 100);
  const randomY = Math.random() * (window.innerHeight - 100);
  noBtn.style.position = "absolute";
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
  message.textContent = randomReaction(trollCount);

  // After a few times, remove the "No" button completely
  if (trollCount >= 6) {
    noBtn.style.opacity = "0";
    noBtn.style.transform = "scale(0)";
    disappeared = true;
    message.textContent = "😹 He ran away!";
  }
});

yesBtn.addEventListener("click", () => {
  card.innerHTML = `
    <img src="https://media.giphy.com/media/v6aOjy0Qo1fIA/giphy.gif" alt="happy cat" />
    <h1>Yay I knew it! You like the gift! 😻</h1>
    <p>You passed the test!</p>
    <button onclick="location.reload()">Play Again</button>
  `;
});

function randomReaction(count) {
  const reactions = [
    "Hehe, not so fast 😼",
    "Can't catch me!",
    "Try harder 😹",
    "Oops! Missed again!",
    "Still chasing me?",
    "Bye bye 😾",
  ];
  return reactions[Math.min(count - 1, reactions.length - 1)];
}