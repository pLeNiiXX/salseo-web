/**
 * Portada: el tardeo de 17:00 al cierre.
 * 1) Cartel: la capa magenta escala desde dentro de la E hasta que el vídeo llena la pantalla.
 * 2) Reloj: cuenta la hora del tardeo según el capítulo (el cielo lo pintan los fundidos en CSS).
 * 3) Manifiesto: las palabras se encienden al bajar.
 * 4) Feria: recorrido horizontal fijado, con paralaje dentro de cada foto.
 * 5) Todo encaja: las cartas se apilan y la de debajo se hunde un poco.
 * 6) Puertas: la foto sigue al puntero en escritorio.
 * Con «reducir movimiento» no se ata nada al scroll: se ve todo quieto y en orden.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { calma, lenis } from './site';

gsap.registerPlugin(ScrollTrigger);
const mm = gsap.matchMedia();

function cartel() {
  const sec = document.querySelector<HTMLElement>('[data-cartel]');
  if (!sec) return;
  const capas = sec.querySelectorAll<SVGElement>('[data-cartel-capa]');
  const video = sec.querySelector<HTMLElement>('[data-cartel-video]');
  const baja = sec.querySelector<HTMLElement>('.cartel__baja');
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
  });
  tl.fromTo(capas, { scale: 1 }, { scale: 30, ease: 'power3.in', duration: 1, immediateRender: false }, 0)
    .to(capas, { autoAlpha: 0, duration: 0.12 }, 0.88)
    .fromTo(video, { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
    .to(baja, { autoAlpha: 0, duration: 0.15 }, 0);
  // al cargar, las letras entran con un pequeño brinco (en el trazado, para no pelear con la escala del scroll)
  gsap.from(sec.querySelectorAll('[data-cartel-capa] path'), {
    scale: 0.86,
    rotate: -3,
    transformOrigin: '50% 50%',
    duration: 1.3,
    ease: 'elastic.out(1, 0.55)',
    delay: 0.15,
  });
}

function reloj() {
  const hora = document.querySelector<HTMLElement>('[data-reloj-hora]');
  const momento = document.querySelector<HTMLElement>('[data-reloj-momento]');
  const caps = Array.from(document.querySelectorAll<HTMLElement>('[data-capitulo][data-hora]'));
  if (!hora || !momento || !caps.length) return;
  const min = (h: string) => {
    const [a, b] = h.split(':').map(Number);
    return (a < 12 ? a + 24 : a) * 60 + b; // 00:00 = medianoche del mismo tardeo
  };
  let anclas: { y: number; m: number; txt: string }[] = [];
  const medir = () => {
    anclas = caps.map((c) => ({ y: c.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.5, m: min(c.dataset.hora!), txt: c.dataset.momento ?? '' }));
  };
  const pintar = () => {
    const y = window.scrollY;
    let m = anclas[0].m;
    let txt = anclas[0].txt;
    for (let i = 0; i < anclas.length; i++) {
      const a = anclas[i];
      const b = anclas[i + 1];
      if (y >= a.y) {
        txt = a.txt;
        m = b ? a.m + ((b.m - a.m) * Math.min(1, (y - a.y) / Math.max(1, b.y - a.y))) : a.m;
      }
    }
    const t = Math.round(m) % (24 * 60);
    const s = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
    if (hora.textContent !== s) hora.textContent = s;
    if (momento.textContent !== txt) momento.textContent = txt;
  };
  // al llegar al pie, el reloj se retira para no tapar nada
  const reloj = document.querySelector<HTMLElement>('[data-reloj]');
  const pie = document.querySelector('.pie');
  if (reloj && pie) new IntersectionObserver(([e]) => reloj.classList.toggle('is-fuera', e.isIntersecting)).observe(pie);
  medir();
  pintar();
  ScrollTrigger.addEventListener('refresh', () => {
    medir();
    pintar();
  });
  // el reloj aparece mientras se baja y se aparta al leer, para no tapar texto
  let reposo = 0;
  const alMover = () => {
    pintar();
    reloj?.classList.add('is-activo');
    clearTimeout(reposo);
    reposo = window.setTimeout(() => reloj?.classList.remove('is-activo'), 1600);
  };
  if (lenis) lenis.on('scroll', alMover);
  else window.addEventListener('scroll', alMover, { passive: true });
  alMover();
}

function manifiesto() {
  const frase = document.querySelector<HTMLElement>('[data-palabras]');
  if (!frase) return;
  // de un tono apagado (que ya cumple contraste AA para texto grande) a tinta
  gsap.fromTo(
    frase.querySelectorAll('.palabra'),
    { color: '#7a5520' },
    { color: '#1a0f14', stagger: 0.12, ease: 'none', scrollTrigger: { trigger: frase, start: 'top 85%', end: 'bottom 50%', scrub: true } },
  );
}

function feria() {
  const pin = document.querySelector<HTMLElement>('[data-feria]');
  const pista = document.querySelector<HTMLElement>('[data-feria-pista]');
  if (!pin || !pista) return;
  mm.add('(min-width: 40rem)', () => {
    document.documentElement.classList.add('feria-fijada');
    const recorrido = () => Math.max(0, pista.scrollWidth - document.documentElement.clientWidth);
    const mov = gsap.to(pista, {
      x: () => -recorrido(),
      ease: 'none',
      scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${recorrido()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1 },
    });
    pista.querySelectorAll<HTMLElement>('[data-puesto-img]').forEach((img) => {
      gsap.fromTo(img, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: mov, start: 'left right', end: 'right left', scrub: true } });
    });
    pista.querySelectorAll<HTMLElement>('.puesto__peg').forEach((peg) => {
      gsap.from(peg, { scale: 0.3, rotate: -30, opacity: 0, duration: 0.7, ease: 'back.out(2.5)', scrollTrigger: { trigger: peg, containerAnimation: mov, start: 'left 85%' } });
    });
    return () => document.documentElement.classList.remove('feria-fijada');
  });
}

function cartas() {
  const lista = Array.from(document.querySelectorAll<HTMLElement>('[data-carta]'));
  lista.forEach((c, i) => {
    const sig = lista[i + 1];
    if (!sig) return;
    gsap.to(c, {
      scale: 0.9,
      rotate: i % 2 ? 1.2 : -1.2,
      ease: 'none',
      scrollTrigger: { trigger: sig, start: 'top bottom', end: 'top 30%', scrub: true },
    });
  });
}

function puertas() {
  const flot = document.querySelector<HTMLElement>('[data-puertas-flotante]');
  const lista = document.querySelector<HTMLElement>('[data-puertas]');
  if (!flot || !lista || calma || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const imgs = Array.from(flot.querySelectorAll('img'));
  const x = gsap.quickTo(flot, 'x', { duration: 0.55, ease: 'power3' });
  const y = gsap.quickTo(flot, 'y', { duration: 0.55, ease: 'power3' });
  const r = gsap.quickTo(flot, 'rotate', { duration: 0.8, ease: 'power3' });
  let ultX = 0;
  lista.addEventListener('pointermove', (e) => {
    x(e.clientX + 24);
    y(e.clientY - flot.offsetHeight / 2);
    r(gsap.utils.clamp(-10, 10, (e.clientX - ultX) * 0.6));
    ultX = e.clientX;
  });
  lista.querySelectorAll<HTMLElement>('[data-puerta]').forEach((a) => {
    const i = Number(a.dataset.puerta);
    a.addEventListener('pointerenter', () => {
      flot.classList.add('is-activo');
      imgs.forEach((im, k) => im.classList.toggle('is-activa', k === i));
    });
  });
  lista.addEventListener('pointerleave', () => flot.classList.remove('is-activo'));
}

reloj();
puertas();
if (!calma) {
  cartel();
  manifiesto();
  feria();
  cartas();
  // las fuentes y las imágenes cambian las medidas: se recalcula al terminar de cargar
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
