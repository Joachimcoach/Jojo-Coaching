import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { contact, site, couleurs } from '@/lib/site';
import { RESERVATION_URL, reservationProps } from '@/lib/reservation';

export default function Contact({ sport }) {
  const lien = RESERVATION_URL ? reservationProps : { href: `mailto:${site.email}` };
  const accueil = sport === 'accueil';
  const fond = accueil ? '#141414' : couleurs[sport];
  return (
    <>
      <section id="contact" className="text-white" style={{ background: fond }}>
        <div className="conteneur flex flex-col items-center py-20 text-center sm:py-28">
          <h2 className="affiche text-7xl sm:text-9xl">{contact.titre}</h2>
          <p className="mt-6 max-w-xl text-lg text-white/90">{contact.texte}</p>
          <a
            {...lien}
            className={`mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 font-bold transition-transform hover:-translate-y-0.5 ${
              accueil ? 'bg-white text-[var(--encre)]' : 'bg-[var(--encre)] text-white'
            }`}
          >
            {contact.cta}
            <ArrowRight size={18} />
          </a>
          <a href={`mailto:${site.email}`} className="mt-5 text-sm text-white/85 underline underline-offset-4">
            {contact.ouEmail} {site.email}
          </a>
        </div>
      </section>
      <footer className={`bg-[var(--encre)] text-white/60 ${accueil ? 'border-t border-white/15' : ''}`}>
        <div className="conteneur flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="affiche text-xl text-white">{site.nom}</p>
          <nav className="flex gap-6">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <Link href="/course" className="hover:text-white">Coaching course à pied</Link>
            <Link href="/velo" className="hover:text-white">Coaching vélo</Link>
          </nav>
          <div className="flex items-center gap-5">
            <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram de Joachim Coaching" className="hover:text-white">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={site.strava} target="_blank" rel="noopener" aria-label="Profil Strava de Joachim" className="hover:text-white">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
              </svg>
            </a>
            <p>© {new Date().getFullYear()} {site.nom}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
