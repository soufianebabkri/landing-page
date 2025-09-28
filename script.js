
(() => {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let w = canvas.width = innerWidth;
  let h = canvas.height = innerHeight;
  const particles = [];
  const NUM = Math.round((w * h) / 60000 * 18) + 18; 
  let mouse = { x: w / 2, y: h / 2, mx: 0, my: 0, moved: false };

  window.addEventListener('resize', () => {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.moved = true;
  });

  function rand(min, max) { return Math.random() * (max - min) + min; }
  const colors = ['rgba(124,58,237,0.12)','rgba(6,182,212,0.10)','rgba(99,102,241,0.09)'];

  for (let i = 0; i < NUM; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: rand(12, 90),
      vx: rand(-0.2, 0.2),
      vy: rand(-0.2, 0.2),
      color: colors[i % colors.length],
      depth: rand(0.08, 0.98)
    });
  }

  function drawBgGradient() {
   
    const g = ctx.createLinearGradient(0, 0, w, h);
    const t = performance.now() * 0.00012;
    g.addColorStop(0, `rgba(${22 + Math.sin(t*1.3)*10}, ${28 + Math.sin(t*1.7)*10}, ${42 + Math.cos(t)*8}, 0.9)`);
    g.addColorStop(1, `rgba(${7 + Math.cos(t)*8}, ${12 + Math.sin(t*1.6)*10}, ${22 + Math.cos(t*1.2)*6}, 0.95)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function render() {
    requestAnimationFrame(render);
    drawBgGradient();

    for (let p of particles) {
      
      p.x += p.vx * (1 + (p.depth * 2));
      p.y += p.vy * (1 + (p.depth * 2));

      
      if (p.x - p.r > w) p.x = -p.r;
      if (p.x + p.r < 0) p.x = w + p.r;
      if (p.y - p.r > h) p.y = -p.r;
      if (p.y + p.r < 0) p.y = h + p.r;

     
      if (mouse.moved) {
        const dx = (mouse.x - p.x) * (0.0008 + 0.0006 * p.depth);
        const dy = (mouse.y - p.y) * (0.0008 + 0.0006 * p.depth);
        p.x += dx;
        p.y += dy;
      }

    
      ctx.beginPath();
      const grad = ctx.createRadialGradient(p.x, p.y, p.r * 0.05, p.x, p.y, p.r);
      grad.addColorStop(0, p.color.replace('0.','0.26').replace('0.1','0.24'));
      grad.addColorStop(1, p.color.replace('0.','0.01').replace('0.1','0.02'));
      ctx.fillStyle = grad;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const vignette = ctx.createRadialGradient(w/2, h/2, Math.min(w,h)/3, w/2, h/2, Math.max(w,h));
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0,0,w,h);
  }

  render();
})();

(function scrollReveal() {
  const reveals = () => document.querySelectorAll('.reveal');
  function check() {
    const nodes = reveals();
    const h = innerHeight;
    nodes.forEach(n => {
      const r = n.getBoundingClientRect();
      if (r.top < h - 90) n.classList.add('active');
    });
  }
  addEventListener('scroll', throttle(check, 120));
  addEventListener('load', check);
  addEventListener('resize', throttle(check, 220));

  function throttle(fn, wait){
    let t = 0;
    return function(...a){
      const now = Date.now();
      if (now - t > wait){ t = now; fn.apply(this,a); }
    };
  }
})();

(() => {
  const form = document.getElementById('signupForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      
      form.reset();
      const btn = document.createElement('div');
      btn.className = 'toast';
      btn.textContent = `Thanks ${name || 'there'} — check ${email || 'your inbox'}`;
      document.body.appendChild(btn);
      setTimeout(()=> btn.classList.add('show'), 10);
      setTimeout(()=> btn.classList.remove('show'), 3500);
      setTimeout(()=> btn.remove(), 4200);
    });
  }

  
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();


(function injectToastStyle(){
  const css = `
    .toast {
      position: fixed;
      left: 50%;
      transform: translateX(-50%) translateY(8px);
      bottom: 28px;
      padding: 12px 18px;
      background: rgba(7,11,22,0.92);
      color: #e6eef8;
      border-radius: 12px;
      box-shadow: 0 8px 30px rgba(2,6,23,0.6);
      opacity: 0;
      transition: opacity 300ms ease, transform 300ms ease;
      z-index: 9999;
      font-weight: 600;
    }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  `;
  const s = document.createElement('style');
  s.appendChild(document.createTextNode(css));
  document.head.appendChild(s);
})();





