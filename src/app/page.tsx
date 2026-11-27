import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  ExternalLink,
  Globe2,
  Mail,
  MapPin,
  Menu,
  Network,
  Plane,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { experiences } from "@/data/experience";
import { profile, type GitHubRepository } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { timeline } from "@/data/timeline";
import { volunteering } from "@/data/volunteering";
import { BrandMark } from "./brand-mark";
import { Reveal } from "./reveal";
import { ContactForm } from "./contact-form";
import type { ReactNode } from "react";

async function getRepositories(): Promise<{ repositories: GitHubRepository[]; isLive: boolean }> {
  if (!profile.githubUsername) {
    return { repositories: [], isLive: false };
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(profile.githubUsername)}/repos?sort=updated&per_page=3`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const data: Array<{
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      updated_at: string;
      html_url: string;
      fork: boolean;
    }> = await response.json();

    return {
      repositories: data
        .filter((repository) => !repository.fork)
        .slice(0, 3)
        .map((repository) => ({
          name: repository.name,
          description: repository.description ?? "Dépôt public GitHub.",
          language: repository.language,
          updatedAt: repository.updated_at,
          url: repository.html_url,
        })),
      isLive: true,
    };
  } catch (error) {
    console.error("Impossible de charger les dépôts GitHub ; le contenu manuel est affiché.", error);
    return { repositories: [], isLive: false };
  }
}

function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
}) {
  return (
    <div className={`section-heading ${dark ? "section-heading-dark" : ""}`}>
      <p className="eyebrow"><span className="eyebrow-mark" />{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function formatUpdatedAt(date: string) {
  if (!date) return "À renseigner";
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(date));
}

export default async function Home() {
  const { repositories, isLive } = await getRepositories();
  const githubProfileUrl =
    profile.githubUrl ||
    (profile.githubUsername ? `https://github.com/${profile.githubUsername}` : "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${profile.firstName} ${profile.lastName}`,
    url: profile.websiteUrl,
    image: `${profile.websiteUrl}/images/anguelo-carathanasis-original.jpg`,
    jobTitle: profile.role,
    description: profile.about,
    sameAs: [profile.linkedinUrl],
    knowsAbout: ["Cybersécurité", "OSINT", "Administration systèmes", "Réseaux informatiques"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="Retour à l’accueil">
          <BrandMark />
          <span>{profile.firstName} {profile.lastName}<b>.</b></span>
        </a>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#profil">Profil</a>
          <a href="#competences">Compétences</a>
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <a href="#experiences">Expériences</a>
          <a href="#benevolat">Engagements</a>
        </nav>
        <a className="header-contact" href="#contact">Me contacter <ArrowUpRight size={15} /></a>
        <a className="mobile-menu" href="#navigation-mobile" aria-label="Aller à la navigation"><Menu size={21} /></a>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-grid" />
          <div className="hero-container">
            <div className="hero-copy">
              <div className="availability"><span /> À LA RECHERCHE D’UNE ALTERNANCE</div>
              <p className="hero-kicker">CYBERSÉCURITÉ <span>×</span> AÉRONAUTIQUE</p>
              <div className="hero-name">
                <h1>
                  <span className="hero-first-name">{profile.firstName}</span>
                  <span className="hero-last-name">{profile.lastName}</span>
                </h1>
                <div className="hero-portrait">
                  <Image
                    src="/images/anguelo-carathanasis-original.jpg"
                    alt={`Portrait de ${profile.firstName} ${profile.lastName}`}
                    fill
                    sizes="(max-width: 700px) 120px, (max-width: 980px) 23vw, 320px"
                    priority
                    unoptimized
                  />
                </div>
              </div>
              <p className="hero-role">{profile.role}</p>
              <p className="hero-intro">{profile.introduction}</p>
              <p className="hero-manifesto">« L’aéronautique m’a appris la rigueur.<br />La cybersécurité me permet de l’appliquer. »</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projets">Voir mes projets <ArrowRight size={16} /></a>
                <a className="button button-outline" href={profile.cvUrl || "#contact"} download={profile.cvUrl ? true : undefined} aria-disabled={!profile.cvUrl}>
                  {profile.cvUrl ? "Télécharger mon CV" : "CV à renseigner"}
                  <ArrowDown size={16} />
                </a>
              </div>
              <a className="hero-scroll" href="#profil"><span /> DÉFILER POUR EXPLORER</a>
            </div>

          </div>
          <div className="hero-footer"><span>PORTFOLIO PROFESSIONNEL</span><span>CYBERSÉCURITÉ · AÉRONAUTIQUE</span><span>ÉDITION 2026</span></div>
        </section>

        <div className="mobile-anchor-nav" id="navigation-mobile" aria-label="Navigation mobile">
          <a href="#profil">Profil</a><a href="#competences">Compétences</a><a href="#projets">Projets</a><a href="#experiences">Expériences</a><a href="#benevolat">Engagements</a><a href="#contact">Contact</a>
        </div>

        <section className="section about-section" id="profil">
          <div className="section-container about-layout">
            <Reveal className="about-copy">
              <SectionHeading eyebrow="PARCOURS & OBJECTIF" title={<>Mon parcours en<br /><span>cybersécurité.</span></>} />
              <div className="about-intro-layout">
                <p>{profile.about}</p>
              </div>
              <blockquote className="about-quote">La préparation, la méthode et la gestion du risque : des réflexes acquis en aéronautique, utiles en cybersécurité.</blockquote>
              <a className="text-link" href="#parcours">Voir mon parcours <ArrowDownRight size={16} /></a>
            </Reveal>
          </div>
        </section>

        <section className="section skills-section" id="competences">
          <div className="section-container">
            <Reveal><SectionHeading eyebrow="ENVIRONNEMENT TECHNIQUE" title={<>Cartographie des<br /><span>compétences.</span></>} description="Les domaines et technologies issus de ma formation et de mes projets." /></Reveal>
            <div className="skills-dashboard">
              <div className="dashboard-topbar"><span><i /> MATRICE DES COMPÉTENCES</span><span>FORMATION &amp; LABORATOIRES</span></div>
              <div className="dashboard-columns"><span>DOMAINE</span><span>TECHNOLOGIES &amp; PRATIQUES</span><span>AXE DE TRAVAIL</span></div>
              <div className="dashboard-rows">
                {skills.map((skill, index) => {
                  const Icon = [Server, Network, ShieldCheck, Terminal][index] ?? Code2;
                  return (
                    <Reveal key={skill.title} delay={index * 0.05}>
                      <article className="dashboard-row">
                        <div className="dashboard-domain"><span className="dashboard-index">{skill.number}</span><Icon size={18} /><h3>{skill.title}</h3></div>
                        <div className="dashboard-items">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
                        <p>{skill.description}</p>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
              <div className="dashboard-footer"><span>COMPÉTENCES À APPROFONDIR PAR LA PRATIQUE</span><span>PROFIL / 05 DOMAINES</span></div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projets">
          <div className="section-container">
            <Reveal><div className="projects-heading-row"><SectionHeading eyebrow="MISSIONS & LABORATOIRES" title={<>La technique,<br /><span>mise en pratique.</span></>} description="Chaque fiche distingue l’objectif, les technologies mobilisées et les compétences à documenter." /><a className="text-link" href={githubProfileUrl || "#github"}>Explorer GitHub <ArrowUpRight size={16} /></a></div></Reveal>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 0.08}>
                  <article className="project-card mission-card">
                    <div className="project-info">
                      <div className="project-mission-heading">
                        <span className="project-index">{project.mission}</span>
                        <span className="mission-status">{project.status}</span>
                      </div>
                      <span className="project-category">{project.category}</span>
                      <h3>{project.title}</h3>
                      <div className="mission-field"><span>OBJECTIF</span><p>{project.objective}</p></div>
                      <div className="mission-field"><span>TECHNOLOGIES</span><div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
                      <div className="mission-field"><span>COMPÉTENCES À DOCUMENTER</span><p>{project.skills.join(" · ")}</p></div>
                      {project.githubUrl && <a className="project-link" href={project.githubUrl} target="_blank" rel="noreferrer">Consulter la mission <ExternalLink size={14} /></a>}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section github-section" id="github">
          <div className="section-container github-layout">
            <Reveal className="github-intro">
              <p className="eyebrow"><span className="eyebrow-mark" />ACTIVITÉ OPEN SOURCE</p>
              <h2>Laboratoire<br /><span>personnel.</span></h2>
              <p>Les dépôts publics, leurs langages principaux et leur dernière mise à jour. La liste est synchronisée avec GitHub lorsqu’un identifiant est configuré.</p>
              {isLive && <div className="github-source"><span className="source-dot source-dot-live" />SYNCHRONISÉ AVEC GITHUB</div>}
              {githubProfileUrl && <a className="button button-dark-outline" href={githubProfileUrl} target="_blank" rel="noreferrer"><Code2 size={16} /> Voir mon profil <ArrowUpRight size={15} /></a>}
            </Reveal>
            {repositories.length > 0 ? (
              <div className="repo-list">
                {repositories.map((repository, index) => (
                  <Reveal key={repository.name} delay={index * 0.07}>
                    <article className="repo-card">
                      <div className="repo-icon"><Code2 size={18} /></div>
                      <div className="repo-main">
                        <div className="repo-title"><h3>{repository.name}</h3>{repository.url && <a href={repository.url} target="_blank" rel="noreferrer" aria-label={`Ouvrir ${repository.name} sur GitHub`}><ArrowUpRight size={16} /></a>}</div>
                        <p>{repository.description}</p>
                        <div className="repo-meta"><span><i className="language-dot" />{repository.language || "Langage non précisé"}</span><span><CalendarDays size={13} />Mis à jour le {formatUpdatedAt(repository.updatedAt)}</span></div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="repo-empty">
                <div className="repo-empty-icon"><Code2 size={22} /></div>
                <div>
                  <h3>{isLive ? "Aucun dépôt public à afficher." : profile.githubUsername ? "GitHub est momentanément indisponible." : "Les dépôts apparaîtront ici."}</h3>
                  <p>{profile.githubUsername ? "Consultez votre profil GitHub ou réessayez plus tard." : "Ajoutez votre identifiant GitHub dans src/data/profile.ts pour afficher vos projets publics."}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="section timeline-section" id="parcours">
          <div className="section-container">
            <Reveal><SectionHeading eyebrow="TRAJECTOIRE / PLAN DE VOL" title={<>Mon parcours.</>} description="Formation, engagements et prochaine étape : les repères d’un parcours en construction." /></Reveal>
            <div className="timeline">
              {timeline.map((item, index) => (
                <Reveal key={`${item.date}-${item.title}`} delay={index * 0.08}>
                  <article className={`timeline-item timeline-${item.state}`}>
                    <div className="timeline-point"><span /></div>
                    <div className="timeline-date"><span>{item.date}</span></div>
                    <div className="timeline-content"><span className="timeline-index">ÉTAPE 0{index + 1} / PLAN DE VOL</span><h3>{item.title}</h3><p>{item.description}</p></div>
                    <ArrowDownRight className="timeline-arrow" size={18} />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experiences">
          <div className="section-container">
            <Reveal>
              <SectionHeading
                eyebrow="EXPÉRIENCES & TRANSMISSION"
                title={<>Expériences<br /><span>professionnelles.</span></>}
                description="Des expériences de service et d’encadrement qui renforcent le sens du collectif, la rigueur et la prise de décision."
              />
            </Reveal>
            <div className="experience-list">
              {experiences.map((experience) => (
                <Reveal key={`${experience.role}-${experience.period}`}>
                  <article className="experience-card">
                    <div className="experience-marker"><BriefcaseBusiness size={17} /></div>
                    <div className="experience-details">
                      <span>{experience.period}</span>
                      <h3>{experience.role}</h3>
                      <strong>{experience.organization}</strong>
                      <p>{experience.description}</p>
                      <div className="experience-tags">{experience.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section volunteering-section" id="benevolat">
          <div className="section-container volunteering-layout">
            <Reveal>
              <SectionHeading
                eyebrow="VIE ASSOCIATIVE & ENGAGEMENT"
                title={<>Engagements<br /><span>associatifs.</span></>}
                description="Responsabilités étudiantes et initiatives menées en parallèle de la formation."
              />
            </Reveal>
            <div className="volunteer-list">
              {volunteering.length > 0 ? volunteering.map((experience) => (
                <Reveal key={`${experience.organization}-${experience.role}`}>
                  <article className="volunteer-card">
                    <div className="volunteer-marker"><Plane size={17} /></div>
                    <div className="volunteer-details">
                      <span>{experience.period}</span>
                      <h3>{experience.role}</h3>
                      <strong>{experience.organization}</strong>
                      <p>{experience.description}</p>
                    </div>
                    <ArrowUpRight className="volunteer-arrow" size={17} />
                  </article>
                </Reveal>
              )) : (
                <div className="volunteer-empty">
                  <span className="volunteer-empty-index">ENGAGEMENT / À COMPLÉTER</span>
                  <h3>Les engagements trouveront leur place ici.</h3>
                  <p>Ajoute tes responsabilités associatives dans <code>src/data/volunteering.ts</code>.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-grid" aria-hidden="true" />
          <div className="section-container contact-layout">
            <Reveal className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-mark" />PRENONS CONTACT</p>
              <h2>Le prochain<br />échange <span>commence ici.</span></h2>
              <p>Vous recrutez en cybersécurité ou souhaitez échanger autour des systèmes, des réseaux et de l’aéronautique ? Écrivez-moi.</p>
              <div className="contact-links">
                {profile.email && <a href={`mailto:${profile.email}`}><Mail size={17} /><span>{profile.email}</span><ArrowUpRight size={15} /></a>}
                {profile.linkedinUrl && <a href={profile.linkedinUrl} target="_blank" rel="noreferrer"><Globe2 size={17} /><span>LinkedIn</span><ArrowUpRight size={15} /></a>}
                {githubProfileUrl && <a href={githubProfileUrl} target="_blank" rel="noreferrer"><Code2 size={17} /><span>GitHub</span><ArrowUpRight size={15} /></a>}
                {!profile.email && !profile.linkedinUrl && !githubProfileUrl && <p className="contact-placeholder"><MapPin size={16} />{profile.location} <span>·</span> Coordonnées à renseigner dans src/data/profile.ts</p>}
              </div>
            </Reveal>
            <Reveal delay={0.12}><ContactForm email={profile.email} /></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#accueil"><BrandMark /><span>{profile.firstName} {profile.lastName}<b>.</b></span></a>
        <p>Construire avec rigueur. Sécuriser avec discernement.</p>
        <a href="#accueil">RETOUR EN HAUT <ArrowUpRight size={14} /></a>
        <span className="footer-copy">© {profile.copyrightYear} {profile.firstName} {profile.lastName}</span>
      </footer>
    </>
  );
}
