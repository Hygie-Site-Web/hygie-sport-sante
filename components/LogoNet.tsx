import type { CSSProperties } from 'react';

/* Logo Hygie fixe, pour la barre du haut et le pied de page. Même dessin que LogoTrace (le logo tracé de l'écran d'entrée),
   mais chaque lettre est un seul tracé : là où les traits se croisent (barre du H, jonction du Y, tirets), il n'y a ni raccord
   ni liseré. Couleur des lettres : currentColor ; les trois points gardent leurs couleurs. */
export function LogoNet({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 1037 554"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M26.5 279.2V527.8M221.5 279.2V527.8M26.5 401.5H221.5" strokeWidth={41.5} />
      <path d="M196.9 89.2L301.2 238.3L405.7 89.2M301.2 238.3V362.1" strokeWidth={39} />
      <path d="M622 241.7A128 128 0 1 0 529.6 433.7C594.7 424.5 620.8 420.2 620.8 382V309.5H552.5" strokeWidth={39.1} />
      <path d="M705 211.5V460.2" strokeWidth={40.8} />
      <path d="M780.5 374.8V529.2H1011.5V360.2M891.5 529.2V417.5" strokeWidth={37.8} />
      <path d="M263.5 17.8H333M485 510.2H554.2" strokeWidth={23} />
      <circle className="p p--bleu" cx="705.2" cy="129.2" r="26" fill="var(--bleu, #1B5E8C)" stroke="none" />
      <circle className="p p--jaune" cx="891.6" cy="343.2" r="26" fill="var(--jaune, #F4C646)" stroke="none" />
      <circle className="p p--gris" cx="123.9" cy="481.3" r="26" fill="var(--gris-logo, #A8A8A8)" stroke="none" />
    </svg>
  );
}
