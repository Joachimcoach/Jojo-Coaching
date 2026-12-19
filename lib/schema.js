// ---------------------------------------------------------------------------
// Données structurées (JSON-LD) : elles disent à Google qui tu es et ce que
// tu proposes. Elles sont construites à partir de lib/site.js : si tu changes
// un prix ou ton titre là-bas, Google verra la même chose que tes visiteurs.
// ---------------------------------------------------------------------------

import { site, histoire, sports } from '@/lib/site';

const URL_SITE = 'https://www.joachimcoaching.be';
const ID_JOACHIM = `${URL_SITE}/#joachim`;

// Ajoute ici les liens de tes profils quand ils existent (Strava, Instagram,
// LinkedIn, fiche Google), par exemple 'https://www.strava.com/athletes/...'.
const profils = ['https://www.instagram.com/joachimcoaching_bxl/', 'https://www.strava.com/athletes/20136437'];

export const personne = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': ID_JOACHIM,
  name: site.nom,
  url: `${URL_SITE}/`,
  email: site.email,
  image: `${URL_SITE}${histoire.photo.src}`,
  jobTitle: histoire.role,
  description:
    "Coach course à pied et vélo à Bruxelles, master en sciences de la motricité (ULB), spécialisé en physiologie de l'effort.",
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Université libre de Bruxelles (ULB)' },
  knowsAbout: ['Course à pied', 'Cyclisme', "Physiologie de l'effort", 'Vitesse critique', 'Puissance critique', 'Préparation physique'],
  knowsLanguage: 'fr',
  ...(profils.length ? { sameAs: profils } : {}),
};

const servicesParSport = {
  course: {
    nom: 'Coaching course à pied',
    description:
      "Plan d'entraînement personnalisé du 10 km au marathon, test de vitesse critique, ajustements chaque semaine.",
  },
  velo: {
    nom: 'Coaching vélo',
    description: "Plan d'entraînement personnalisé à vélo, test de puissance critique, ajustements chaque semaine.",
  },
};

// « 50 € » -> « 50 ». Les formules sans prix chiffré (« Sur demande ») sont ignorées.
function offres(tarifs) {
  return tarifs
    .map((t) => ({ nom: t.nom, prix: (t.prix.match(/\d+(?:[.,]\d+)?/) || [])[0] }))
    .filter((t) => t.prix)
    .map((t) => {
      const prix = t.prix.replace(',', '.');
      return {
        '@type': 'Offer',
        name: t.nom,
        price: prix,
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: prix, priceCurrency: 'EUR', unitText: 'MONTH' },
      };
    });
}

export function service(sport) {
  const s = servicesParSport[sport];
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL_SITE}/${sport}#service`,
    name: s.nom,
    serviceType: s.nom,
    description: s.description,
    url: `${URL_SITE}/${sport}`,
    provider: { '@id': ID_JOACHIM },
    areaServed: { '@type': 'City', name: 'Bruxelles' },
    offers: offres(sports[sport].tarifs),
  };
}

// Balise <script> à placer dans une page. Le remplacement de « < » empêche
// qu'un texte contenant « </script> » ne casse la page.
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
