// JavaScript (copy by retyping and run in browser console if you like)
const canvas = document.getElementById('space');
const ctx = canvas.getContext('2d');

let w, h, dpr, stars = [];
const STAR_COUNT = 500;
const FOCAL = 128; // tweak to change perspective

function setSize() {
  w = window.innerWidth;
  h = window.innerHeight;
  dpr = window.devicePixelRatio || 1;

  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  canvas.width  = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);

  // Set transform so 1 unit in drawing == 1 CSS pixel
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initStars() {
  stars = [];
  const maxZ = Math.max(w, h);
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * maxZ + 1,
      size: Math.random() * 1.5 + 0.5,
      speed: Math.random() * 0.6 + 0.2
    });
  }
}

function drawFrame() {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2;
  const maxZ = Math.max(w, h);

  for (let s of stars) {
    s.z -= s.speed;              // move star toward camera
    if (s.z <= 0) {              // recycle star
      s.z = maxZ;
      s.x = Math.random() * w;
      s.y = Math.random() * h;
    }

    const k = FOCAL / s.z;
    const x = (s.x - cx) * k + cx;
    const y = (s.y - cy) * k + cy;

    // If projected point is on screen, draw it
    if (x >= -50 && x <= w + 50 && y >= -50 && y <= h + 50) {
      const radius = s.size * (1 - s.z / maxZ) * 1.6;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(0.2, radius), 0, Math.PI * 2);
      const alpha = 0.25 + Math.random() * 0.6; // twinkle
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    }
  }
}

function animate() {
  drawFrame();
  requestAnimationFrame(animate);
}

/* Init */
setSize();
initStars();
animate();
window.addEventListener('resize', () => { setSize(); initStars(); });


//Navbar

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('toggle');
});
