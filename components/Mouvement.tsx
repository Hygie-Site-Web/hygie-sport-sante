'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { RIDEAU_LEVE } from './Entree';

const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* Palier : la pile de cartes reste posée sur un élément, puis passe franchement au suivant */
const palier = (x: number, dernier: number) => {
  const k = Math.min(dernier - 1, Math.max(0, Math.floor(x)));
  const f = borne((x - k - 0.22) / 0.56);
  return dernier <= 0 ? 0 : k + f * f * (3 - 2 * f);
};

type Pile = { el: HTMLElement; noms: HTMLElement[]; bandes: HTMLElement[]; cartes: HTMLElement[]; fiches: HTMLElement[]; actif: number; cc: number };
type Rail = {
  el: HTMLElement;
  rail: HTMLElement;
  cartes: HTMLElement[];
  avance: HTMLElement | null;
  numero: HTMLElement | null;
  prec: HTMLButtonElement | null;
  suiv: HTMLButtonElement | null;
};

/* Mouvements du site, volontairement peu nombreux : en dehors du rideau d'entrée, une seule scène pilotée par le défilement,
   la pile des trois pôles de l'accueil (.a-poles), sur ordinateur. Les défilés horizontaux (.a-bilans) se font au doigt,
   à la molette ou avec leurs deux boutons ; le fond suit la ligne survolée (.a-liste). Le contenu est visible d'emblée :
   pas d'apparition au défilement, pas de compteur, pas de parallaxe. Sans script, les pages restent lisibles. */
export function Mouvement() {
  const pathname = usePathname();

  useEffect(() => {
    const racine = document.querySelector<HTMLElement>('main');
    if (!racine) return;
    const anime = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    const large = window.matchMedia('(min-width: 1024px)');
    const $$ = <T extends HTMLElement>(s: string, dans: ParentNode = document) => Array.from(dans.querySelectorAll<T>(s));
    const fins: Array<() => void> = [];
    const delais: number[] = [];

    /* 1. Haut de page : après le rideau d'entrée s'il est là */
    const hero = racine.querySelector<HTMLElement>('.a-hero, .e-hero, .e-contact, .rdv4__titre');
    const lancer = () => {
      if (!hero) return;
      hero.classList.add('pret', 'libre');
    };
    if (document.getElementById('entree') && document.documentElement.dataset.rideau !== 'leve') {
      window.addEventListener(RIDEAU_LEVE, lancer, { once: true });
      delais.push(window.setTimeout(lancer, 4400));
      fins.push(() => window.removeEventListener(RIDEAU_LEVE, lancer));
    } else {
      delais.push(window.setTimeout(lancer, 120));
    }

    /* 2. Scènes */
    const piles: Pile[] = $$('.a-poles', racine).map((el) => ({
      el,
      noms: $$('.a-noms > *', el),
      bandes: $$('.a-soins > div', el),
      cartes: $$('.a-pile > .a-carte', el),
      fiches: $$('.a-fiche > *', el),
      actif: -1,
      cc: 0,
    }));
    const rails: Rail[] = $$('.a-bilans', racine).flatMap((el) => {
      const rail = el.querySelector<HTMLElement>('.a-rail');
      return rail
        ? [
            {
              el,
              rail,
              cartes: $$('.a-bilan', el),
              avance: el.querySelector<HTMLElement>('.a-avance'),
              numero: el.querySelector<HTMLElement>('.a-avance__n'),
              prec: el.querySelector<HTMLButtonElement>('.a-fleches__prec'),
              suiv: el.querySelector<HTMLButtonElement>('.a-fleches__suiv'),
            },
          ]
        : [];
    });
    let image = 0;

    const activer = (p: Pile, i: number) => {
      if (i === p.actif) return;
      p.actif = i;
      p.noms.forEach((b, n) => {
        b.classList.toggle('actif', n === i);
        if (b.tagName === 'BUTTON') b.setAttribute('aria-current', n === i ? 'true' : 'false');
      });
      p.bandes.forEach((b, n) => b.classList.toggle('la', n === i));
      p.fiches.forEach((b, n) => b.classList.toggle('la', n === i));
    };

    piles.forEach((p) => {
      activer(p, 0);
      const dernier = p.cartes.length - 1;
      p.noms.forEach((b, i) => {
        const aller = () => {
          if (!large.matches) return;
          const r = p.el.getBoundingClientRect();
          const f = dernier <= 0 ? 0 : borne(i / dernier, 0.03, 0.97);
          window.scrollTo({ top: window.scrollY + r.top + f * (r.height - window.innerHeight), behavior: anime ? 'smooth' : 'auto' });
        };
        if (b.tagName === 'BUTTON') {
          b.addEventListener('click', aller);
          fins.push(() => b.removeEventListener('click', aller));
        }
      });
    });

    const scene = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return borne(-r.top / Math.max(1, r.height - window.innerHeight));
    };

    const boucle = () => {
      image = requestAnimationFrame(boucle);
      if (!large.matches) return;
      const h = window.innerHeight;
      const v = window.innerWidth / 1440;

      for (const p of piles) {
        const r = p.el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= h) continue;
        const dernier = p.cartes.length - 1;
        const brut = scene(p.el);
        p.cc += (palier(brut * dernier, dernier) - p.cc) * (anime ? 0.14 : 1);
        activer(p, Math.round(p.cc));
        const demi = dernier > 0 ? 0.6 / dernier : 1;
        p.bandes.forEach((d, i) => {
          const centre = dernier > 0 ? i / dernier : 0;
          const a = Math.max(0, centre - demi);
          const b = Math.min(1, centre + demi);
          const l = borne((brut - a) / (b - a));
          const max = Math.max(0, d.scrollWidth - window.innerWidth + 150 * v);
          d.style.setProperty('--x', (70 * v - l * max).toFixed(1));
          d.style.setProperty('--o', borne(1 - Math.abs(i - p.cc) * 2.4).toFixed(3));
        });
        p.cartes.forEach((c, i) => {
          const d = i - p.cc;
          const st = c.style;
          if (d >= 0) {
            st.setProperty('--ty', (d * 190).toFixed(2)); // la carte suivante attend hors de l'écran : elle ne couvre pas les noms des soins
            st.setProperty('--rot', (8 + d * 16).toFixed(2));
            st.setProperty('--sc', '1');
            st.setProperty('--op', '1');
          } else {
            st.setProperty('--ty', (d * 12).toFixed(2));
            st.setProperty('--rot', (8 + d * 11).toFixed(2));
            st.setProperty('--sc', (1 + d * 0.1).toFixed(3));
            st.setProperty('--op', borne(1 + d * 1.3).toFixed(3));
          }
          st.setProperty('--par', (d * -5).toFixed(2));
          st.pointerEvents = Math.abs(d) < 0.5 ? 'auto' : 'none';
        });
      }
    };
    image = requestAnimationFrame(boucle);

    /* Défilés horizontaux : défilement natif ; la jauge et le numéro suivent, les deux boutons avancent d'une carte */
    rails.forEach((s) => {
      const pas = () => {
        const [a, b] = s.cartes;
        return a && b ? b.offsetLeft - a.offsetLeft : s.rail.clientWidth * 0.8;
      };
      const suivre = () => {
        const max = s.rail.scrollWidth - s.rail.clientWidth;
        const x = s.rail.scrollLeft;
        s.avance?.style.setProperty('--p', (max > 0 ? borne(x / max) : 0).toFixed(4));
        const n = s.cartes.length;
        if (s.numero) s.numero.textContent = String(x >= max - 2 ? n : Math.min(n, 1 + Math.round(x / pas())));
        if (s.prec) s.prec.disabled = x <= 2;
        if (s.suiv) s.suiv.disabled = x >= max - 2;
      };
      const avancer = (sens: number) => () => s.rail.scrollBy({ left: sens * pas(), behavior: anime ? 'smooth' : 'auto' });
      const prec = avancer(-1);
      const suiv = avancer(1);
      suivre();
      s.rail.addEventListener('scroll', suivre, { passive: true });
      s.prec?.addEventListener('click', prec);
      s.suiv?.addEventListener('click', suiv);
      fins.push(() => {
        s.rail.removeEventListener('scroll', suivre);
        s.prec?.removeEventListener('click', prec);
        s.suiv?.removeEventListener('click', suiv);
      });
    });

    /* Clavier : une carte de la pile qui reçoit le focus fait défiler la page jusqu'à elle */
    const focusScene = (e: FocusEvent) => {
      if (!large.matches) return;
      const cible = e.target as HTMLElement;
      const pile = piles.find((p) => p.el.contains(cible));
      if (!pile) return;
      const scene = pile.el;
      const liste = pile.cartes;
      const i = liste.findIndex((c) => c === cible || c.contains(cible));
      if (i < 0) return;
      const r = scene.getBoundingClientRect();
      const f = liste.length > 1 ? i / (liste.length - 1) : 0;
      window.scrollTo({ top: window.scrollY + r.top + borne(f, 0.03, 0.97) * (r.height - window.innerHeight), behavior: 'auto' });
    };
    racine.addEventListener('focusin', focusScene);
    fins.push(() => racine.removeEventListener('focusin', focusScene));

    /* 3. Listes : le fond suit la ligne survolée */
    $$('.a-liste', racine).forEach((liste) => {
      $$('.a-article', liste).forEach((a, i) => {
        const dessus = () => {
          liste.style.setProperty('--i', String(i));
          liste.style.setProperty('--y', `${a.offsetTop}px`);
          liste.style.setProperty('--h', `${a.offsetHeight}px`);
        };
        if (i === 0) dessus();
        a.addEventListener('mouseenter', dessus);
        a.addEventListener('focusin', dessus);
        fins.push(() => {
          a.removeEventListener('mouseenter', dessus);
          a.removeEventListener('focusin', dessus);
        });
      });
    });

    return () => {
      cancelAnimationFrame(image);
      delais.forEach((d) => window.clearTimeout(d));
      fins.forEach((f) => f());
    };
  }, [pathname]);

  return null;
}
