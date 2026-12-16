/**
 * Comportamiento común de todas las páginas.
 * 1) Desplazamiento suave (Lenis) sincronizado con GSAP ScrollTrigger.
 * 2) Cabecera que se esconde al bajar y vuelve al subir; menú móvil (con el fondo inerte mientras está abierto).
 * 3) Apariciones, pegatinas y obturadores (una sola vez; sin JS todo se ve).
 * 4) Botones magnéticos y la transición en círculo desde el punto del clic.
 * 5) Vídeos: se cargan cuando ya se ven y la página está tranquila; se pausan fuera de pantalla.
 * 6) Paralaje suave en las fotos marcadas con [data-paralaje].
 * 7) Botón «Pausar animaciones» (vídeo y marquesinas), que se recuerda entre páginas.
 * Todo lo que se mueve solo se apaga con «reducir movimiento».
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// señal para el script en línea de Base.astro: si esto no llega a ejecutarse, se quita la clase «js» y todo se ve
(window as Window & { __salseo?: boolean }).__salseo = true;

gsap.registerPlugin(ScrollTrigger);

export const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finoPuntero = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const raiz = document.documentElement;

// anchors: true → Lenis respeta el scroll-padding-top del html (la altura de la cabecera)
export const lenis = calma ? null : new Lenis({ lerp: 0.11, anchors: true, stopInertiaOnNavigate: true });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const pausado = () => raiz.classList.contains('pausa');

function cabecera() {
  const el = document.querySelector<HTMLElement>('[data-cabecera]');
  if (!el) return;
  let ultimo = window.scrollY;
  const alMover = () => {
    const y = window.scrollY;
    const menuAbierto = raiz.classList.contains('menu-abierto');
    el.classList.toggle('is-oculta', !menuAbierto && y > 240 && y > ultimo + 2);
    if (y < ultimo - 2 || y < 240) el.classList.remove('is-oculta');
    ultimo = y;
  };
  window.addEventListener('scroll', alMover, { passive: true });
}

function menu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = document.getElementById('menu-movil');
  if (!btn || !panel) return;
  const txt = btn.querySelector('.cabecera__menu-txt');
  // mientras el menú ocupa la pantalla, lo de detrás no se puede alcanzar con el teclado ni con lector de pantalla
  const fondo = [document.getElementById('contenido'), document.querySelector<HTMLElement>('footer.pie')].filter(Boolean) as HTMLElement[];
  const cerrar = () => {
    btn.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    if (txt) txt.textContent = 'Menú';
    raiz.classList.remove('menu-abierto');
    fondo.forEach((el) => (el.inert = false));
    lenis?.start();
  };
  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-expanded') === 'true') return cerrar();
    btn.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    if (txt) txt.textContent = 'Cerrar';
    raiz.classList.add('menu-abierto');
    fondo.forEach((el) => (el.inert = true));
    lenis?.stop();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      cerrar();
      btn.focus();
    }
  });
  window.matchMedia('(min-width: 72rem)').addEventListener('change', (e) => e.matches && cerrar());
  // al volver con Atrás (bfcache), la página no debe reaparecer con el menú abierto
  window.addEventListener('pagehide', () => btn.getAttribute('aria-expanded') === 'true' && cerrar());
}

function apariciones() {
  const items = document.querySelectorAll<HTMLElement>('[data-aparece], [data-pop], [data-obturador], [data-letras-entran]');
  if (!items.length) return;
  if (calma) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  items.forEach((el) => {
    // lo que ya se ve al cargar no se esconde
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9 && r.bottom > 0) el.classList.add('is-visible');
    else io.observe(el);
  });
}

function magneticos() {
  if (calma || !finoPuntero) return;
  document.querySelectorAll<HTMLElement>('.btn, [data-magnetico]').forEach((el) => {
    // con «translate» (no «transform»), para no pisar el :active que encoge el botón
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      el.style.translate = `${x}px ${y}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  });
}

function puntoDeClic() {
  // se guarda dónde se hizo clic para que la página siguiente se abra desde ahí
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target === '_blank' || a.origin !== location.origin) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      let x = e.clientX;
      let y = e.clientY;
      // con Enter no hay coordenadas: el círculo sale del centro del enlace
      if (e.detail === 0) {
        const r = a.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      try {
        sessionStorage.setItem('salseo-clic', JSON.stringify({ x: Math.round(x), y: Math.round(y), to: a.pathname, t: Date.now() }));
      } catch {}
    },
    { capture: true },
  );
}

function videos() {
  const lista = document.querySelectorAll<HTMLVideoElement>('video[data-cine]');
  if (!lista.length || calma) return;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '')) return;
  const preparar = (v: HTMLVideoElement) => {
    v.querySelectorAll<HTMLSourceElement>('source[data-src]').forEach((s) => {
      const m = s.dataset.media;
      if (m && !window.matchMedia(m).matches) return s.remove();
      s.src = s.dataset.src!;
    });
    v.load();
    v.addEventListener('playing', () => v.classList.add('is-rodando'), { once: true });
  };
  const empezar = () =>
    lista.forEach((v) => {
      // solo se descarga cuando se ve; fuera de pantalla (o con las animaciones en pausa) se detiene
      let listo = false;
      new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return v.pause();
        if (!listo) {
          preparar(v);
          listo = true;
        }
        if (!pausado()) v.play().catch(() => {});
      }).observe(v);
    });
  // el vídeo pesa: se pide cuando la página ya está pintada y tranquila, para no competir con lo importante
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  const luego = () => setTimeout(() => (idle ? idle(empezar, { timeout: 2000 }) : empezar()), 1200);
  if (document.readyState === 'complete') luego();
  else window.addEventListener('load', luego, { once: true });
}

function paralaje() {
  if (calma) return;
  document.querySelectorAll<HTMLElement>('[data-paralaje]').forEach((el) => {
    const cuanto = Number(el.dataset.paralaje || 12);
    gsap.fromTo(
      el,
      { yPercent: -cuanto / 2, scale: 1.12 },
      {
        yPercent: cuanto / 2,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

function marquesinas() {
  // las marquesinas aceleran con la velocidad del scroll (solo se toca la animación cuando el ritmo cambia de verdad)
  const lista = document.querySelectorAll<HTMLElement>('[data-marquee-veloz]');
  if (!lista.length || calma || !lenis) return;
  const anims = Array.from(lista).flatMap((m) => Array.from(m.querySelectorAll<HTMLElement>('.marquee__pista')).flatMap((p) => p.getAnimations()));
  let actual = 1;
  let aplicado = 1;
  gsap.ticker.add(() => {
    actual += (1 + Math.min(Math.abs(lenis.velocity) / 6, 5) - actual) * 0.08;
    if (Math.abs(actual - aplicado) < 0.02) return;
    aplicado = actual;
    anims.forEach((a) => (a.playbackRate = aplicado));
  });
}

function pausa() {
  // WCAG 2.2.2: todo lo que se mueve solo más de 5 s tiene que poder pararse
  const botones = document.querySelectorAll<HTMLButtonElement>('[data-pausa]');
  const aplicar = (on: boolean) => {
    raiz.classList.toggle('pausa', on);
    botones.forEach((b) => b.setAttribute('aria-pressed', String(on)));
    document.querySelectorAll<HTMLVideoElement>('video[data-cine]').forEach((v) => (on ? v.pause() : v.currentSrc && v.play().catch(() => {})));
    try {
      localStorage.setItem('salseo-pausa', on ? '1' : '0');
    } catch {}
  };
  let guardado = false;
  try {
    guardado = localStorage.getItem('salseo-pausa') === '1';
  } catch {}
  if (guardado) aplicar(true);
  botones.forEach((b) => b.addEventListener('click', () => aplicar(!pausado())));
}

cabecera();
menu();
apariciones();
magneticos();
puntoDeClic();
pausa();
videos();
paralaje();
marquesinas();
