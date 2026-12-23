function openGift() {
  const letter = document.getElementById("letter");

  letter.style.display = "block";

  document.querySelector(".gift small").innerText =
    "YOUR SURPRISE IS OPEN ♡";

  letter.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

// Music
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

async function toggleMusic() {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.innerText = "Ⅱ Pause Music";
    } catch (error) {
      alert("Please check the song file!");
    }
  } else {
    music.pause();
    musicBtn.innerText = "♫ Play Music";
  }
}

// Snow animation
const snow = document.getElementById("snow");

for (let i = 0; i < 70; i++) {
  const flake = document.createElement("span");

  flake.className = "flake";
  flake.innerText = "❄";

  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = Math.random() * 12 + 7 + "px";
  flake.style.animationDuration = Math.random() * 8 + 5 + "s";
  flake.style.animationDelay = Math.random() * -10 + "s";

  snow.appendChild(flake);
}