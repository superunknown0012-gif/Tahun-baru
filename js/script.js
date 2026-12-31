/* =================================
   ANIMASI KEMBANG API
================================= */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;

  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createBurst() {
  const x = Math.random() * window.innerWidth;
  const y = 70 + Math.random() * window.innerHeight * 0.55;

  const hue = [42, 185, 320, 260][Math.floor(Math.random() * 4)];

  for (let i = 0; i < 55; i++) {
    const angle = (Math.PI * 2 * i) / 55;
    const speed = 1 + Math.random() * 3;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 70,
      hue,
    });
  }
}

let frame = 0;

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  if (frame++ % 48 === 0) {
    createBurst();
  }

  particles = particles.filter((p) => p.life > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.018;
    p.vx *= 0.99;
    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / 75);
    ctx.fillStyle = `hsl(${p.hue},95%,70%)`;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

/* =================================
   SLIDESHOW FOTO KENANGAN
================================= */

// Daftar foto kenangan
const daftarMomen = [
  {
    foto: "../momen/momen (1).JPG",
    caption: "",
  },
  {
    foto: "../momen/momen (2).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (3).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (4).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (5).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (6).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (7).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (8).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (9).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (10).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (11).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (12).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (13).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (14).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (15).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (16).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (17).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (18).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (19).jpg",
    caption: "",
  },

  {
    foto: "../momen/momen (20).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (21).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (22).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (23).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (24).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (25).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (26).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (27).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (28).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (29).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (30).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (31).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (32).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (33).jpg",
    caption: "",
  },

  {
    foto: "../momen/momen (35).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (36).jpg",
    caption: "",
  },
  {
    foto: "../momen/momen (37).jpg",
    caption: "",
  },
];

const momentStage = document.getElementById("momentStage");
const sliderDots = document.getElementById("sliderDots");
const momentCaption = document.getElementById("momentCaption");

let indexMomen = 0;
let intervalMomen;

/* Membuat slideshow */

function tampilkanMomen() {
  momentStage.innerHTML = "";
  sliderDots.innerHTML = "";

  daftarMomen.forEach((momen, index) => {
    const slide = document.createElement("figure");

    slide.className = "moment-slide";

    if (index === indexMomen) {
      slide.classList.add("active");
    }

    const img = document.createElement("img");

    img.src = momen.foto;
    img.alt = momen.caption;

    // Periksa foto jika gagal dimuat
    img.onerror = function () {
      console.error("Foto tidak ditemukan:", momen.foto);

      slide.innerHTML = `
                <figcaption>
                    Foto tidak ditemukan: ${momen.foto}
                </figcaption>
            `;
    };

    const caption = document.createElement("figcaption");

    caption.textContent = momen.caption;

    slide.appendChild(img);
    slide.appendChild(caption);

    momentStage.appendChild(slide);

    // Indikator foto
    const dot = document.createElement("button");

    dot.className = "slider-dot";

    dot.classList.toggle("active", index === indexMomen);

    dot.addEventListener("click", () => {
      indexMomen = index;
      tampilkanMomen();
      mulaiOtomatis();
    });

    sliderDots.appendChild(dot);
  });

  momentCaption.textContent = `${indexMomen + 1} / ${daftarMomen.length}`;
}

/* Foto berikutnya */

function fotoBerikutnya() {
  indexMomen++;

  if (indexMomen >= daftarMomen.length) {
    indexMomen = 0;
  }

  tampilkanMomen();
}

/* Foto sebelumnya */

function fotoSebelumnya() {
  indexMomen--;

  if (indexMomen < 0) {
    indexMomen = daftarMomen.length - 1;
  }

  tampilkanMomen();
}

/* Slideshow otomatis */

function mulaiOtomatis() {
  clearInterval(intervalMomen);

  intervalMomen = setInterval(() => {
    fotoBerikutnya();
  }, 3500);
}

/* Tombol navigasi */

document.getElementById("nextMoment").addEventListener("click", () => {
  fotoBerikutnya();
  mulaiOtomatis();
});

document.getElementById("previousMoment").addEventListener("click", () => {
  fotoSebelumnya();
  mulaiOtomatis();
});

/* Jalankan slideshow */

tampilkanMomen();
mulaiOtomatis();
