// El scroll de la página es el descenso: 0 arriba, 1 en la sala (el final de la página, 1.6 pantallas más abajo). Lenis
// suaviza la rueda en desktop, con tope de velocidad (el objetivo nunca queda más de AVANCO pantallas delante de la
// página); en el táctil, el scroll es el nativo. El progreso que usa la cámara pasa además por un resorte con tope
// propio, para que un gesto fuerte no teletransporte. El progreso es la fracción del scroll posible, así que la barra
// del navegador del celular, que cambia la altura de la pantalla, no deja el final fuera de alcance.
import Lenis from 'lenis';

const AVANCO = 0.24;             // holgura máxima entre el objetivo de la rueda y la página (pantallas)
const VEL_MAX = 0.85;            // progreso por segundo, como máximo

export function criaRolagem({ celular }) {
  const lenis = celular ? null : new Lenis({ lerp: 0.075, wheelMultiplier: 0.95, smoothWheel: true });

  if (lenis) {
    lenis.options.virtualScroll = (data) => {
      const { deltaY, event } = data;
      if (event.ctrlKey || !deltaY || event.type.includes('touch')) return true;
      const alvo = lenis.targetScroll;
      const dir = Math.sign(deltaY);
      const lim = lenis.animatedScroll + dir * AVANCO * innerHeight;
      const novo = dir > 0 ? Math.max(alvo, Math.min(alvo + deltaY, lim)) : Math.min(alvo, Math.max(alvo + deltaY, lim));
      data.deltaY = novo - alvo;
      if (Math.abs(data.deltaY) < 0.5) { if (event.cancelable) event.preventDefault(); return false; }
      return true;
    };
  }

  // en el táctil, el scroll y la altura de la página se guardan cuando cambian: leer scrollHeight en cada cuadro
  // obligaba al navegador a recalcular el layout 60 veces por segundo
  let yToque = window.scrollY;
  let limToque = 1;
  if (!lenis) {
    const medeLimite = () => { limToque = Math.max(1, document.documentElement.scrollHeight - innerHeight); };
    medeLimite();
    window.addEventListener('resize', medeLimite);
    new ResizeObserver(medeLimite).observe(document.body);
    window.addEventListener('scroll', () => { yToque = window.scrollY; }, { passive: true });
  }

  let p = 0;
  const limite = () => (lenis ? Math.max(1, lenis.limit) : limToque);
  const alvo = () => {
    const y = lenis ? lenis.animatedScroll : yToque;
    return Math.min(1, Math.max(0, y / limite()));
  };

  function passo(dt, agora) {
    if (lenis) lenis.raf(agora);
    const a = alvo();
    // resorte: llega despacio al final; tope de velocidad para los saltos (teclado, link, barra)
    let dp = (a - p) * (1 - Math.exp(-dt * 4.2));
    const max = VEL_MAX * dt;
    dp = Math.max(-max, Math.min(max, dp));
    p += dp;
    if (Math.abs(a - p) < 0.0004) p = a;
    return p;
  }

  function vai(destino) {
    const y = destino === 'sala' ? limite() : 0;
    if (lenis) lenis.scrollTo(y, { duration: destino === 'sala' ? 2.6 : 2.2, easing: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  }

  const para = () => lenis?.stop();
  const volta = () => lenis?.start();
  return { lenis, passo, vai, para, volta, get p() { return p; } };
}
