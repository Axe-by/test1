// Countdown
const targetDate = new Date("2026-06-14T18:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;
  if (diff <= 0) return;

  days.innerText = Math.floor(diff / 86400000);
  hours.innerText = Math.floor(diff / 3600000) % 24;
  minutes.innerText = Math.floor(diff / 60000) % 60;
  seconds.innerText = Math.floor(diff / 1000) % 60;
}, 1000);

// Music
const music = document.getElementById("bgMusic");
let playing = false;

function toggleMusic() {
  playing ? music.pause() : music.play();
  playing = !playing;
}

// Scroll reveal
const reveals = document.querySelectorAll(".reveal, .reveal-line, .reveal-separator");

function revealOnScroll() {
  const h = window.innerHeight;
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < h - 120) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// WhatsApp RSVP
function sendWhatsApp(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const status = document.getElementById("status").value;
  const text = `Тойға жауап:%0AАты: ${name}%0AЖауап: ${status}`;
  window.open(`https://wa.me/77076212009?text=${text}`, "_blank");
}
