function enterSite() {
  window.location.href = "ourstory.html";
}

function goDashboard() {
  window.location.href = "dashboard.html";
}

// OUR STORY SECTION
const stories = [
  "The day we met, i never thought you will become so important in my life! By time, you became my favourite person 💖",
  "When I think about our first trip, i often think why i trusted a man whom i met just a day ago and decided to go over for a ride with him. But trust me, i dont regret a bit. I believe that as destiny 😄",
  "Best trip has always been Munnar. Those starry nights, bike ride, hilly landscapes, you.. the moment when i wanted time to stop💗",
  "Today, even with distance, I still feel close to you. Always. I love you 🫂"
];

function showStory(index) {
  document.getElementById("storyText").innerText = stories[index];
}

// DASHBOARD SECTION
function missYou() {
  document.getElementById("output").innerText =
    "Missing you level: ██████████ 100% 💖";
}

function countdown() {
  const targetDate = new Date("2026-03-01"); 
  const today = new Date();
  const diff = targetDate - today;
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  document.getElementById("output").innerText =
    days + " days until we’re together again 💞";
}

function comfort() {
  const messages = [
    "I’m always here for you 💖",
    "You’re stronger than you think 💪",
    "I believe in you 💗",
    "You’re never alone 🫂",
    "I love you more than words 💘",
    "We will overcome this distance one day"
  ];

  const randomIndex = Math.floor(Math.random() * messages.length);
  document.getElementById("output").innerText = messages[randomIndex];
}

function randomLove() {
  const loveMessages = [
    "You are my favorite notification 💌",
    "I fall for you a little more every day 😘",
    "You make distance feel smaller 🫶",
    "You feel like home to me 🏡",
    "The distance makes our bond stronger"
  ];

  const randomIndex = Math.floor(Math.random() * loveMessages.length);
  document.getElementById("output").innerText = loveMessages[randomIndex];
}

// SECRET PAGE UNLOCK
function unlock() {
  window.location.href = "secret.html";
}
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.innerText = ["💖", "💗", "💘", "💞"][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 700);
document.addEventListener("mousemove", (e) => {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.left = e.pageX + "px";
  sparkle.style.top = e.pageY + "px";

  document.body.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 1500);
});
function quiz() {
  const answer = prompt("Where did we first meet? 💭");

  if (!answer) return;

  if (answer.toLowerCase().includes("Kizhakkambalam")) {
    document.getElementById("output").innerText =
      "Correct 😌💖 I knew you'd remember.";
  } else {
    document.getElementById("output").innerText =
      "Wrong 😏 But I still love you.";
  }
}
function dateGame() {
  const choice = prompt(
    "Choose our date:\n1. Movie night 🎬\n2. Late-night calls 🌙\n3. Cuddles IRL 🫂"
  );

  const output = document.getElementById("output");

  if (choice === "3") {
    output.innerText = "Correct answer 😌💘 Soon.";
  } else {
    output.innerText = "Cute choice… but cuddles win every time 🫂";
  }
}
const noBtn = document.getElementById("noBtn");

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });
}

function yesAnswer() {
  document.body.innerHTML = `
    <div class="center">
      <h1>I knew it 😭💖</h1>
      <p>You’re stuck with me now.</p>
      <p>Happy Valentine’s Day 💘</p>
    </div>
  `;
}

