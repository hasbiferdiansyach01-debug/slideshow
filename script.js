const images = [
  "images/img1.jpg",
  "images/img2.jpg",
  "images/img3.jpg",
  "images/img4.jpg",
  "images/img5.jpg"
];

const captions = [
  "Hai,Wanita Terindah 💖",
  "Aku Bahagia Bersamamu 🌸",
  "Dimana Hari Kita Bersama ✨",
  "Cerita Kita 💕",
  "Akan Abadi Selama nya 🥰"
];

let index = 0;

const slide = document.getElementById("slide");
const caption = document.getElementById("caption");

// 👉 SET SLIDE PERTAMA (BIAR TIDAK LONCAT)
window.onload = () => {
  slide.src = images[0];
  caption.textContent = captions[0];
};

// fungsi ganti slide
function changeSlide() {
  index++;

  if (index >= images.length) {
    index = 0;
  }

  slide.style.opacity = 0;

  setTimeout(() => {
    slide.src = images[index];
    caption.textContent = captions[index];
    slide.style.opacity = 0.9;
  }, 500);
}

// interval lebih smooth
setTimeout(() => {
  setInterval(changeSlide, 6000);
}, 1000);

// tombol musik
function playMusic() {
  document.getElementById("Music");
   music.play().catch((error) => {
    console.log("Gagal play:", error);
  });
}