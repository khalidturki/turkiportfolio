const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
}

const messageForm = document.querySelector('#quick-message');

if (messageForm) {
  messageForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!messageForm.reportValidity()) return;

    const formData = new FormData(messageForm);
    const recipient = 'khalidturkimukhtar@gmail.com';
    const subject = `Software project enquiry from ${formData.get('name')}`;
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Service: ${formData.get('service') || 'Not specified'}`,
      '',
      String(formData.get('message'))
    ].join('\n');

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}


// Move the pupils within the portrait toward the pointer.
(() => {
  const photo = document.querySelector('.hero-portrait > img');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!photo || !window.PointerEvent) return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.width = 719;
  canvas.height = 960;
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'absolute', inset: '0', width: '100%', height: '100%',
    objectFit: 'cover', objectPosition: 'center 21%',
    mixBlendMode: 'multiply', filter: 'contrast(1.04)', pointerEvents: 'none'
  });

  const eyes = [
    { x: 295, y: 400, left: 260, right: 330 },
    { x: 444, y: 399, left: 411, right: 478 }
  ];
  let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0, active = false;

  function draw() {
    ctx.clearRect(0, 0, 719, 960);
    ctx.drawImage(photo, 0, 0, 719, 960);
    for (const eye of eyes) {
      const { x: cx, y: cy, left, right } = eye;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(left, cy + 3);
      ctx.quadraticCurveTo(cx - 15, cy - 17, cx + 3, cy - 13);
      ctx.quadraticCurveTo(cx + 19, cy - 12, right, cy + 2);
      ctx.quadraticCurveTo(cx + 17, cy + 19, cx, cy + 17);
      ctx.quadraticCurveTo(cx - 20, cy + 16, left, cy + 3);
      ctx.clip();

      // Cover the original iris and fill the exposed area with a soft white.
      ctx.beginPath();
      ctx.ellipse(cx, cy, 15, 14, 0, 0, Math.PI * 2);
      ctx.clip();
      const white = ctx.createLinearGradient(0, cy - 14, 0, cy + 17);
      white.addColorStop(0, '#b8a79e');
      white.addColorStop(0.45, '#e0d8d1');
      white.addColorStop(1, '#e8dcd3');
      ctx.fillStyle = white;
      ctx.fillRect(cx - 16, cy - 15, 32, 31);
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(left, cy + 3);
      ctx.quadraticCurveTo(cx - 15, cy - 17, cx + 3, cy - 13);
      ctx.quadraticCurveTo(cx + 19, cy - 12, right, cy + 2);
      ctx.quadraticCurveTo(cx + 17, cy + 19, cx, cy + 17);
      ctx.quadraticCurveTo(cx - 20, cy + 16, left, cy + 3);
      ctx.clip();
      ctx.beginPath();
      ctx.ellipse(cx + x, cy + y, 11.5, 12.5, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(photo, 0, 0, photo.naturalWidth, photo.naturalHeight,
        x, y, 719, 960);
      ctx.restore();
    }
  }

  function animate() {
    frame = 0;
    if (!active) return;
    x += (targetX - x) * 0.22;
    y += (targetY - y) * 0.22;
    if (Math.abs(targetX - x) < 0.04) x = targetX;
    if (Math.abs(targetY - y) < 0.04) y = targetY;
    draw();
    if (x !== targetX || y !== targetY) frame = requestAnimationFrame(animate);
  }

  function schedule() {
    if (active && !frame) frame = requestAnimationFrame(animate);
  }

  function reset() {
    targetX = targetY = 0;
    schedule();
  }

  function follow(event) {
    if (!active || event.pointerType === 'touch') return;
    const rect = photo.getBoundingClientRect();
    const scale = Math.max(rect.width / 719, rect.height / 960);
    const cropY = (960 * scale - rect.height) * 0.21;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + 400 * scale - cropY;
    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;
    const distance = Math.max(120, Math.hypot(dx, dy));
    targetX = 5 * dx / distance;
    targetY = 4 * dy / distance;
    schedule();
  }

  function configure() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    active = !motion.matches && photo.complete && photo.naturalWidth > 0;
    if (!active) {
      canvas.remove();
      photo.style.opacity = '';
      x = y = targetX = targetY = 0;
      return;
    }
    draw();
    photo.after(canvas);
    photo.style.opacity = '0';
  }

  photo.addEventListener('load', configure);
  motion.addEventListener('change', configure);
  window.addEventListener('pointermove', follow, { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  configure();
})();
