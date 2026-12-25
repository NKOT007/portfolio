const $$ = s => [...document.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

// apparition au défilement et compteurs
function compter(el) {
  const fin = +el.dataset.n; let n = 0;
  el.textContent = 0;
  const t = setInterval(() => { el.textContent = ++n; if (n >= fin) clearInterval(t); }, 140);
}
if ('IntersectionObserver' in window && !calme) {
  document.documentElement.classList.add('js');
  const vue = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('vu');
    e.target.querySelectorAll('[data-n]').forEach(compter);
    vue.unobserve(e.target);
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => vue.observe(el));
}

// texte tapé
const mots = ['Développeur web', 'Créateur audiovisuel', 'Designer graphique', 'Étudiant en Master 1'];
const tape = document.getElementById('tape');
let m = 0, i = mots[0].length, efface = true;
function ecrire() {
  i += efface ? -1 : 1;
  tape.textContent = mots[m].slice(0, i);
  let delai = efface ? 45 : 95;
  if (!efface && i === mots[m].length) { efface = true; delai = 1500; }
  else if (efface && i === 0) { efface = false; m = (m + 1) % mots.length; delai = 300; }
  setTimeout(ecrire, delai);
}
if (!calme) setTimeout(ecrire, 1500);

// barre de progression et menu actif
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('barre').style.width = (scrollY / max * 100) + '%';
  let ici = '';
  $$('h2[id]').forEach(h => { if (h.getBoundingClientRect().top < 200) ici = h.id; });
  $$('nav a').forEach(a => a.classList.toggle('ici', a.hash === '#' + ici));
}, { passive: true });

// filtres des projets
$$('.filtres button').forEach(b => b.onclick = () => {
  $$('.filtres button').forEach(x => x.classList.toggle('actif', x === b));
  $$('[data-cat]').forEach(c => { c.classList.toggle('cache', b.dataset.f !== 'tous' && c.dataset.cat !== b.dataset.f); c.classList.add('vu'); });
});

// cartes qui suivent la souris
if (!calme && matchMedia('(hover: hover)').matches) $$('.tilt').forEach(c => {
  c.onmousemove = e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  };
  c.onmouseleave = () => c.style.transform = '';
});

// bulles animées de la bannière
const cv = document.getElementById('bulles'), ctx = cv.getContext('2d');
let bulles = [];
function taille() {
  cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  bulles = Array.from({ length: 28 }, (_, k) => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 3 + Math.random() * 12, v: 0.2 + Math.random() * 0.7, c: k % 2 ? '#0f7a5533' : '#ffb02055' }));
}
function dessiner() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  bulles.forEach(b => {
    b.y -= b.v; if (b.y < -b.r) b.y = cv.height + b.r;
    ctx.fillStyle = b.c; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
  });
  if (!calme) requestAnimationFrame(dessiner);
}
addEventListener('resize', taille); taille(); dessiner();

// formulaire : prépare le message WhatsApp
document.getElementById('msg').onsubmit = e => {
  e.preventDefault();
  const f = e.target;
  const texte = `Bonjour Emma, je suis ${f.nom.value}. ${f.texte.value}`;
  window.open('https://wa.me/237640942912?text=' + encodeURIComponent(texte), '_blank', 'noopener');
};
