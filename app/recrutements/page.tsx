import type { Metadata } from 'next';
import { Accent, FinalCta, SectionHead } from '@/components/Blocks';
import { LiftCard, Reveal, Stagger } from '@/components/motion';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Recrutements', description: 'Staff, police, EMS, Weazel News : les postes ouverts sur Story V et comment postuler.' };

const JOBS = [
  { icon: '🛡️', title: 'Modération en jeu', text: 'Suivre les scènes, répondre aux /report et faire respecter le règlement en ville.', state: 'Ouvert' },
  { icon: '💬', title: 'Modération Discord', text: 'Gérer les tickets, accueillir les nouveaux et garder le Discord propre.', state: 'Ouvert' },
  { icon: '🚓', title: 'Police (LSPD)', text: 'Patrouilles, enquêtes et procédures. Formation assurée à l’entrée.', state: 'Bientôt' },
  { icon: '🚑', title: 'EMS', text: 'Soigner, réanimer et transporter les blessés de Los Santos.', state: 'Bientôt' },
  { icon: '📰', title: 'Weazel News', text: 'Reportages, interviews et annonces : informer toute la ville.', state: 'Bientôt' },
];

export default function RecruitPage() {
  return (
    <>
      <section className="sec sec--page">
        <div className="wrap">
          <SectionHead
            as="h1"
            kicker="Recrutements"
            title={
              <>
                Story V <Accent>recrute.</Accent>
              </>
            }
            text="Tu veux t’investir dans la ville ? Voici les postes et la marche à suivre."
          />
          <Stagger className="jobs">
            {JOBS.map((job) => (
              <LiftCard key={job.title} className="job">
                <span className="job__icon" aria-hidden="true">{job.icon}</span>
                <div>
                  <h2>{job.title}</h2>
                  <p>{job.text}</p>
                </div>
                <span className={`state ${job.state === 'Ouvert' ? 'state--open' : ''}`}>{job.state}</span>
              </LiftCard>
            ))}
          </Stagger>
          <Reveal className="how">
            <h2 className="sec-title sec-title--sm">
              Comment <Accent>postuler ?</Accent>
            </h2>
            <ol>
              <li>Rejoins le Discord et lis le règlement en entier.</li>
              <li>Va dans <b>📝│candidatures</b> et choisis le poste.</li>
              <li>Réponds aux questions : on cherche des personnes actives, matures et qui connaissent le RP.</li>
            </ol>
            <a className="btn btn--accent" href={SITE.discord} target="_blank" rel="noreferrer">
              Postuler sur le Discord
            </a>
          </Reveal>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
