/* ════════════════════════════════════════════════════════
   CERT DATA
   → Replace `img` with your actual image paths
     e.g.  img: "./images/certs/aws.jpg"
   → Replace `link` with your credential verify URL
════════════════════════════════════════════════════════ */
const certs = [
  {
    name: "Claude 101",
    issuer: "Anthropic Courses",
    date: "March 2026",
    tags: ["HTML", "CSS", "JavaScript"],
    img: "Anthropic 1.png",
    link: "#"
  },
  {
    name: "AI Fluency:Framework and Foundation",
    issuer: "Anthropic Courses",
    date: "March 2026",
    tags: ["Python", "AI", "APIs"],
    img: "Anthropic 2.png",
    link: "#"
  },
  {
    name: "AI Fluency: For Students",
    issuer: "Anthropic Courses",
    date: "March 2026",
    tags: ["ML", "AI", "NumPy"],
    img: "Anthropic 3.png",
    link: "#"
  },
  {
    name: "AI Fluency: For Non-Profits",
    issuer: "Anthropic Courses",
    date: "March 2026",
    tags: ["AWS", "Cloud", "AI"],
    img: "Anthropic 4.png",
    link: "#"
  },
  {
    name: "Python Essential- 1",
    issuer: "Cisco Networking Academy",
    date: "March 2026",
    tags: ["Python",'AI'],
    img: "Python 1.jpeg",
    link: "#"
  },
  {
    name: "Python Essential- 2",
    issuer: "Cisco Networking Academy",
    date: "March 2026",
    tags: ["Python",'AI'],
    img: "Python 2.jpeg",
    link: "#"
  },
    {
    name: "Career Management Essentials",
    issuer: "IBM Skills Build",
    date: "Feb 2024",
    tags: ["Python", "AI", "Fundamentals"],
    img: "CME 1.png",
    link: "#"
  },
    {
    name: "Artificial Intellingence Fundamentals",
    issuer: "IBM Skills Build",
    date: "Feb 2024",
    tags: ["Fundamentals", "Cluade", "Chatgpt"],
    img: "CME 2.png",
    link: "#"
  },
    {
    name: "Learn Javascript",
    issuer: "Codecademy",
    date: "Feb 2024",
    tags: ["Javascript"],
    img: "Javascript.png",
    link: "#"
  }
];

/* ════════════════════════════════════════
   BUILD CARDS
════════════════════════════════════════ */
const grid = document.getElementById('certGrid');

certs.forEach((c, i) => {
  const card = document.createElement('div');
  card.className = 'cert-card';
  card.dataset.index = i;

  card.innerHTML = `
    <div class="cert-img">
      <img src="${c.img}" alt="${c.name}" loading="lazy"/>
      <div class="cert-view-overlay">
        <span class="view-btn">VIEW CERT</span>
      </div>
      <div class="cert-status">COMPLETED</div>
    </div>
    <div class="cert-body">
      <div class="cert-id">// CERT-${String(i + 1).padStart(3, '0')}</div>
      <div class="cert-name">${c.name}</div>
      <div class="cert-issuer">◈ ${c.issuer}</div>
      <div class="cert-tags">
        ${c.tags.map(t => `<span class="cert-tag">${t}</span>`).join('')}
      </div>
      <div class="cert-footer">
        <div class="cert-date">ISSUED <span>${c.date}</span></div>
        <div class="cert-actions">
          <button class="cert-btn primary view-trigger">VIEW</button>
          <a class="cert-btn" href="${c.link}" target="_blank" rel="noopener">VERIFY</a>
        </div>
      </div>
    </div>
  `;

  grid.appendChild(card);
});

/* ════════════════════════════════════════
   SCROLL REVEAL (staggered)
════════════════════════════════════════ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.cert-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.09}s`;
  revealObserver.observe(card);
});

/* ════════════════════════════════════════
   LIGHTBOX
════════════════════════════════════════ */
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbMeta   = document.getElementById('lbMeta');

lbImg.style.transition = 'opacity 0.18s';

let currentIndex = 0;

function openLightbox(idx) {
  currentIndex = idx;
  lbImg.src = certs[idx].img;
  lbMeta.textContent = certs[idx].name + '  ·  ' + certs[idx].issuer;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  currentIndex = (currentIndex + direction + certs.length) % certs.length;
  lbImg.style.opacity = 0;
  setTimeout(() => {
    lbImg.src = certs[currentIndex].img;
    lbMeta.textContent = certs[currentIndex].name + '  ·  ' + certs[currentIndex].issuer;
    lbImg.style.opacity = 1;
  }, 180);
}

/* Attach click events to each card */
document.querySelectorAll('.cert-card').forEach(card => {
  // Click on image area
  card.querySelector('.cert-img').addEventListener('click', () => {
    openLightbox(+card.dataset.index);
  });

  // Click on VIEW button (prevent bubbling to .cert-img)
  card.querySelector('.view-trigger').addEventListener('click', e => {
    e.stopPropagation();
    openLightbox(+card.dataset.index);
  });
});

/* Lightbox controls */
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => navigateLightbox(-1));
document.getElementById('lbNext').addEventListener('click', () => navigateLightbox(1));

/* Click outside image to close */
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

/* Keyboard navigation */
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   navigateLightbox(-1);
  if (e.key === 'ArrowRight')  navigateLightbox(1);
});