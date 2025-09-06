// Vanilla JS for interactions: memory reveal modal, cursor, section reveals, and simple parallax


(() => {
// Custom cursor that follows pointer with a gentle lag
const cursor = document.getElementById('cursor');
let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
let tx = cx, ty = cy;


const onMove = (e) => {
cx = e.clientX;
cy = e.clientY;
};
window.addEventListener('mousemove', onMove);


const loop = () => {
// simple smoothing
tx += (cx - tx) * 0.15;
ty += (cy - ty) * 0.15;
cursor.style.left = tx + 'px';
cursor.style.top = ty + 'px';
requestAnimationFrame(loop);
};
loop();


// Hover interactions to slightly scale cursor on interactive elements
const interactives = Array.from(document.querySelectorAll('a, button', '#story'));
interactives.forEach(el => {
el.addEventListener('mouseenter', () => {
cursor.style.width = '28px';
cursor.style.height = '28px';
cursor.style.borderColor = 'rgba(255,255,255,.95)';
});
el.addEventListener('mouseleave', () => {
cursor.style.width = '18px';
cursor.style.height = '18px';
cursor.style.borderColor = 'rgba(255,255,255,.75)';
});
});


// Memory modal logic
const modal = document.getElementById('memory-modal');
const modalTitle = document.getElementById('memory-title');
const modalBody = document.getElementById('memory-body');
const modalMedia = document.getElementById('memory-media');
const closeBtn = modal.querySelector('.close-btn');


const openMemory = (memory) => {
const data = memory?.dataset?.memory ? JSON.parse(memory.dataset.memory) : null;
if (!data) return;
modalTitle.textContent = data.title || '';
modalBody.textContent = data.content || '';


// Clear previous media
modalMedia.innerHTML = '';

if (data.media) {
  if (data.media.type === 'image') {
    const img = document.createElement('img');
    img.src = data.media.src;
    img.alt = data.media.alt || '';
    img.style.maxWidth = '100%';
    img.style.borderRadius = '8px';
    modalMedia.appendChild(img);
  } else if (data.media.type === 'video') {
    const vid = document.createElement('video');
    vid.src = data.media.src;
    vid.controls = true;
    vid.style.maxWidth = '100%';
    vid.autoplay = true;
    vid.loop = true;
    modalMedia.appendChild(vid);
  }
}

modal.hidden = false;
modal.setAttribute('aria-hidden', 'false');
modal.style.display = 'grid';

};


// delegate click for memory cards
document.addEventListener('click', (e) => {
const target = e.target.closest('.mem-card');
if (target) {
openMemory(target);
// tiny celebratory spark (simple DOM sparkles)
spawnSparkle(e.clientX, e.clientY);
} else if (e.target === modal || e.target.closest('.close-btn')) {
// close
closeModal();
}
});


const closeModal = () => {
if (modal) {
modal.hidden = true;
modal.setAttribute('aria-hidden', 'true');
modal.style.display = 'none';
// stop video playback if any
const vid = modal.querySelector('video');
if (vid) vid.pause();
}
};
closeBtn.addEventListener('click', closeModal);
window.addEventListener('keydown', (e) => {
if (e.key === 'Escape') closeModal();
});


// small "sparkle" surprise
function spawnSparkle(x, y) {
const el = document.createElement('div');
el.style.position = 'fixed';
el.style.left = x + 'px';
el.style.top = y + 'px';
el.style.width = '8px';
el.style.height = '8px';
el.style.background = 'radial-gradient(circle at 30% 30%, #fff, rgba(255,0,128,.0) 60%)';
el.style.borderRadius = '50%';
el.style.pointerEvents = 'none';
el.style.zIndex = '99999';
el.style.transform = 'translate(-50%, -50%)';
el.style.opacity = '1';
el.style.mixBlendMode = 'screen';
document.body.appendChild(el);
// animate
const dx = (Math.random() - 0.5) * 120;
const dy = -50 - Math.random() * 80;
el.style.transition = 'transform 0.9s ease-out, opacity 0.9s ease-out';
requestAnimationFrame(() => {
el.style.transform = translate(${dx}px, ${dy}px);
el.style.opacity = '0';
});
setTimeout(() => el.remove(), 1000);
}


// Section reveal (cinematic feel)
const sections = Array.from(document.querySelectorAll('.phase'));
const obs = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
} else {
entry.target.style.opacity = '0.9';
entry.target.style.transform = 'translateY(16px)';
}
});
}, { threshold: 0.5 });


sections.forEach((s) => {
s.style.opacity = '0.95';
s.style.transform = 'translateY(16px)';
obs.observe(s);
});


// Light parallax on scroll for media blocks
const parallaxItems = Array.from(document.querySelectorAll('.media-item'));
window.addEventListener('scroll', () => {
const t = window.scrollY;
parallaxItems.forEach((el, idx) => {
const factor = (idx + 1) * 0.04;
el.style.transform = translateY(${t * factor * -1}px);
});
}, { passive: true });


// Initialize first video playback (muted, autoplay where possible)
document.querySelectorAll('video[autoplay]').forEach(v => {
// ensure muted autoplay policy
v.muted = true;
v.play().catch(() => {});
});


// Add quick keyboard nav (optional)
document.addEventListener('keydown', (e) => {
if (e.key === 'ArrowDown') {
const current = document.querySelector('.phase:not([style*="display: none"])');
if (current && current.nextElementSibling) {
current.nextElementSibling.scrollIntoView({ behavior: 'smooth' });
}
} else if (e.key === 'ArrowUp') {
const current = document.querySelector('.phase:not([style*="display: none"])');
if (current && current.previousElementSibling) {
current.previousElementSibling.scrollIntoView({ behavior: 'smooth' });
}
}
});
})();
