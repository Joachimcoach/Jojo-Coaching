import { site } from '@/lib/site';

// Icônes Instagram et Strava, réutilisées dans « Qui je suis » et le pied de page.
// Elles prennent la couleur du texte autour, et la couleur officielle de la
// marque au survol.

function IconeInstagram({ taille }) {
  return (
    <svg viewBox="0 0 24 24" width={taille} height={taille} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconeStrava({ taille }) {
  return (
    <svg viewBox="0 0 24 24" width={taille} height={taille} fill="currentColor" aria-hidden="true">
      <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
    </svg>
  );
}

export const reseaux = [
  { nom: 'Instagram', url: site.instagram, Icone: IconeInstagram, survol: 'hover:text-[#E1306C]' },
  { nom: 'Strava', url: site.strava, Icone: IconeStrava, survol: 'hover:text-[#FC4C02]' },
].filter((r) => r.url);

// Pied de page : icônes seules.
export function IconesReseaux({ className = '' }) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      {reseaux.map(({ nom, url, Icone, survol }) => (
        <a key={nom} href={url} target="_blank" rel="noopener" aria-label={`${site.nom} sur ${nom}`} className={`text-white transition-colors ${survol}`}>
          <Icone taille={26} />
        </a>
      ))}
    </div>
  );
}

// « Qui je suis » : icône + nom dans une pastille.
export function LiensReseaux() {
  return (
    <div className="flex flex-wrap gap-3">
      {reseaux.map(({ nom, url, Icone, survol }) => (
        <a
          key={nom}
          href={url}
          target="_blank"
          rel="noopener"
          className={`inline-flex items-center gap-2 rounded-full border-2 border-[var(--encre)] px-4 py-2 font-semibold text-[var(--encre)] transition-colors ${survol}`}
        >
          <Icone taille={20} />
          {nom}
        </a>
      ))}
    </div>
  );
}
