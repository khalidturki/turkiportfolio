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
  const photo = document.querySelector('.portrait-slide > img');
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
    { x: 296, y: 397, left: 260, right: 330, data: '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' },
    { x: 445, y: 397, left: 411, right: 478, data: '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' }
  ];
  for (const eye of eyes) {
    eye.patch = new Image();
    eye.patch.src = 'data:image/png;base64,' + eye.data;
  }
  let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0, active = false;

  function makeIris(eye) {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 34;
    const brush = sprite.getContext('2d');
    brush.drawImage(photo, eye.x - 17, eye.y - 17, 34, 34, 0, 0, 34, 34);
    brush.globalCompositeOperation = 'destination-in';
    brush.save();
    brush.translate(17, 16);
    brush.scale(13, 13);
    const mask = brush.createRadialGradient(0, 0, 0, 0, 0, 1);
    mask.addColorStop(0, 'white');
    mask.addColorStop(0.88, 'white');
    mask.addColorStop(1, 'transparent');
    brush.fillStyle = mask;
    brush.fillRect(-2, -2, 4, 4);
    brush.restore();
    return sprite;
  }

  function draw() {
    ctx.clearRect(0, 0, 719, 960);
    ctx.drawImage(photo, 0, 0, 719, 960);
    if (Math.abs(x) + Math.abs(y) < 0.05) return;
    for (const eye of eyes) {
      const { x: cx, y: cy, left, right } = eye;
      // The clean plate uses nearby whites from this same photograph.
      ctx.drawImage(eye.patch, cx - 23, cy - 19, 47, 41);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(left, cy + 7);
      ctx.quadraticCurveTo(cx - 17, cy - 10, cx, cy - 9);
      ctx.quadraticCurveTo(cx + 18, cy - 10, right, cy + 7);
      ctx.quadraticCurveTo(cx + 17, cy + 21, cx, cy + 20);
      ctx.quadraticCurveTo(cx - 19, cy + 20, left, cy + 7);
      ctx.clip();
      ctx.drawImage(eye.iris, cx - 17 + x, cy - 17 + y);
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
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + 397 * scale - cropY);
    const distance = Math.max(120, Math.hypot(dx, dy));
    targetX = 4 * dx / distance;
    targetY = 3 * dy / distance;
    schedule();
  }
  function configure() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    active = !motion.matches && photo.complete && photo.naturalWidth > 0 &&
      eyes.every(eye => eye.patch.complete && eye.patch.naturalWidth > 0);
    if (!active) {
      canvas.remove();
      photo.style.opacity = '';
      x = y = targetX = targetY = 0;
      return;
    }
    for (const eye of eyes) eye.iris = makeIris(eye);
    draw();
    photo.after(canvas);
    photo.style.opacity = '0';
  }
  for (const eye of eyes) eye.patch.addEventListener('load', configure);
  photo.addEventListener('load', configure);
  motion.addEventListener('change', configure);
  window.addEventListener('pointermove', follow, { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  configure();
})();


// Keep the navigation in sync with the section currently in view.
(() => {
  const nav = document.querySelector('.nav');
  const sections = ['home', 'services', 'about', 'contact'].map(id => document.getElementById(id));
  if (!nav || sections.some(section => !section)) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  let pending = false;
  function update() {
    pending = false;
    let current = 'home';
    const threshold = (document.querySelector('.site-header')?.offsetHeight || 82) + 32;
    for (const section of sections.slice(1)) {
      if (section.getBoundingClientRect().top <= threshold) current = section.id;
    }
    for (const link of links) {
      const selected = link.getAttribute('href') === '#' + current;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
    }
  });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  update();
})();


// Start the entrance once the portrait has loaded.
(() => {
  const frame = document.querySelector('.hero-portrait');
  const photo = frame?.querySelector('.portrait-slide > img');
  if (!frame || !photo) return;
  function reveal() {
    if (photo.naturalWidth > 0) frame.classList.add('portrait-ready');
  }
  if (photo.complete) reveal();
  else photo.addEventListener('load', reveal, { once: true });
})();
