const btn = document.getElementById("playBtn");
const audio = document.getElementById("audio");

let playing = false;

btn.addEventListener("click", () => {
  if (!playing) {
    audio.play();
    btn.innerText = "⏸ Pause Música";
    playing = true;
  } else {
    audio.pause();
    btn.innerText = "▶ Play Música";
    playing = false;
  }
});
