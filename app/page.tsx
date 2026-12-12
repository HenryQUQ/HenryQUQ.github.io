import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Plus,
} from "lucide-react";
import { Egret, Nickname, PaperPlane } from "@/components/ink-drawings";
import { Birmingham } from "@/components/birmingham";
import { Wordmark } from "@/components/wordmark";
import { SiteHeader } from "@/components/site-header";
import { PortraitPoster } from "@/components/portrait-poster";
import { WorkShowcase } from "@/components/work-showcase";
import { PanoramaStory, VisualSplitStory } from "@/components/research-stories";
import { PublicationLibrary } from "@/components/publication-library";
import { ProfileSchema } from "@/components/profile-schema";
import { Reveal } from "@/components/reveal";
import {
  education,
  experience,
  homeContent,
  newsItems,
  profile,
  sections,
  type NewsItem,
} from "@/src/data/site";
import { withBasePath } from "@/src/lib/site-config";

const shortcuts = [
  { kind: "email", icon: Mail },
  { kind: "github", icon: Github },
  { kind: "scholar", icon: GraduationCap },
  { kind: "linkedin", icon: Linkedin },
];

// The arrow travels with the last word, so it never wraps onto a line alone.
function NewsTitle({ item }: { item: NewsItem }) {
  if (!item.href) return <>{item.title}</>;
  const split = item.title.lastIndexOf(" ") + 1;
  return (
    <a href={item.href} target="_blank" rel="noreferrer">
      {item.title.slice(0, split)}
      <span className="nowrap-tail">
        {item.title.slice(split)}
        <ArrowUpRight size={14} aria-hidden="true" />
      </span>
    </a>
  );
}

function NewsEntry({ item }: { item: NewsItem }) {
  return (
    <article>
      <span className="num">{item.date}</span>
      <div>
        <h4>
          <NewsTitle item={item} />
        </h4>
        <p>{item.detail}</p>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [firstName, ...lastName] = profile.name.split(" ");
  return (
    <div id="top">
      <ProfileSchema />
      <SiteHeader sections={sections} />
      <main id="main" tabIndex={-1}>
        <section
          className="hero"
          data-surface="paper"
          aria-labelledby="intro-title"
        >
          <div className="site-container hero-layout">
            <div className="hero-intro">
              <h1 id="intro-title">
                {firstName} <em>{lastName.join(" ")}</em>
              </h1>
              <p className="hero-name-note">
                You can call me <Nickname name={profile.englishName} />.
              </p>
              <p className="hero-lede">{profile.shortBio}</p>
              <div className="hero-links">
                {shortcuts.map(({ kind, icon: Icon }) => {
                  const link = profile.links.find(
                    (item) => item.kind === kind,
                  )!;
                  return (
                    <a
                      key={kind}
                      href={link.href}
                      target={link.external === false ? undefined : "_blank"}
                      rel="noreferrer"
                    >
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>
            <PortraitPoster />
            <div className="hero-foot">
              <a className="hero-cta" href="#enterprise">
                <ArrowDown size={19} aria-hidden="true" /> Explore my work
              </a>
              <Birmingham />
            </div>
          </div>
        </section>

        <section
          id="enterprise"
          className="work-section section-space"
          data-surface="stone"
          aria-labelledby="work-title"
        >
          <div className="site-container">
            <Reveal>
              <WorkShowcase />
            </Reveal>
          </div>
        </section>

        <section
          id="research"
          className="research-section"
          data-surface="paper"
          aria-labelledby="research-title"
        >
          <div className="site-container research-top">
            <Reveal>
              <header className="section-heading">
                <div className="illustrated-heading">
                  <h2 id="research-title">{homeContent.research.title}</h2>
                  <Egret />
                </div>
                <a className="text-arrow" href="#papers">
                  Publications <ArrowDown size={16} aria-hidden="true" />
                </a>
              </header>
            </Reveal>
            <Reveal>
              <VisualSplitStory />
            </Reveal>
          </div>
          <PanoramaStory />
          <div className="site-container research-bottom">
            <PublicationLibrary />
          </div>
        </section>

        <section
          id="journey"
          className="about-section"
          data-surface="stone"
          aria-labelledby="about-title"
        >
          <div className="site-container section-space">
            <div className="about-grid">
              <figure className="about-scene">
                <picture>
                  <source
                    media="(min-width: 760px)"
                    srcSet={withBasePath(homeContent.about.imageMobile)}
                  />
                  <img
                    src={withBasePath(homeContent.about.image)}
                    alt={homeContent.about.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </figure>
              <Reveal className="about-copy">
                <h2 id="about-title">{homeContent.about.title}</h2>
                {homeContent.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <a
                  className="text-arrow"
                  href={
                    profile.links.find((link) => link.kind === "linkedin")!.href
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  Find me on LinkedIn{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </Reveal>
            </div>

            <details className="journey-detail">
              <summary>
                Experience &amp; education <Plus size={20} aria-hidden="true" />
              </summary>
              <div className="journey-grid">
                {experience.map((group) => (
                  <section key={group.organisation} className="journey-group">
                    <h3>
                      {group.organisationLinks?.map((link, index) => (
                        <span key={link.href}>
                          {index > 0 && " · "}
                          <a href={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        </span>
                      )) ?? group.organisation}
                    </h3>
                    {group.roles.map((role) => (
                      <div
                        className="journey-role"
                        key={`${role.title}-${role.period}`}
                      >
                        <p className="journey-date num">{role.period}</p>
                        <h4>{role.title}</h4>
                        <p>{role.detail}</p>
                      </div>
                    ))}
                  </section>
                ))}
                <section className="journey-group">
                  <h3>Education</h3>
                  {education.map((item) => (
                    <div className="journey-role" key={item.title}>
                      <p className="journey-date num">{item.period}</p>
                      <h4>{item.title}</h4>
                      <a
                        href={item.organisationLinks?.[0].href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {item.organisation}
                      </a>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </section>
              </div>
            </details>

            <div className="recently">
              <h3>News</h3>
              <div>
                {newsItems.slice(0, 3).map((item) => (
                  <NewsEntry key={item.title} item={item} />
                ))}
                <details className="earlier-updates">
                  <summary>
                    Earlier updates <Plus size={15} aria-hidden="true" />
                  </summary>
                  {newsItems.slice(3).map((item) => (
                    <NewsEntry key={item.title} item={item} />
                  ))}
                </details>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="contact-section section-space"
          data-surface="blue"
          aria-labelledby="contact-title"
        >
          <div className="site-container">
            <div className="contact-grid">
              <Reveal className="contact-main">
                <div className="illustrated-heading">
                  <h2 id="contact-title">{homeContent.contact.title}</h2>
                  <PaperPlane />
                </div>
                <a className="contact-email" href={profile.primaryContact.href}>
                  {profile.primaryContact.address}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Reveal>
              <div className="contact-aside">
                <p className="contact-intro">{homeContent.contact.intro}</p>
                <div className="social-links">
                  {profile.links
                    .filter((link) => link.kind !== "email")
                    .map((link) => (
                      <a
                        key={link.kind}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                </div>
                <details className="other-emails">
                  <summary>
                    Other ways to reach me <Plus size={15} aria-hidden="true" />
                  </summary>
                  <div>
                    {profile.contactEmails
                      .filter(
                        (contact) =>
                          contact.address !== profile.primaryContact.address,
                      )
                      .map((contact) => (
                        <a key={contact.address} href={contact.href}>
                          <span>{contact.label}</span>
                          {contact.address}
                        </a>
                      ))}
                  </div>
                </details>
              </div>
            </div>
            <footer className="site-footer">
              <a href="#top" className="site-mark" aria-label="Back to top">
                <Wordmark />
              </a>
              <span>
                {profile.name} ({profile.englishName}) · {profile.location}
              </span>
              <a href="#top">
                Back to top <ArrowUp size={15} aria-hidden="true" />
              </a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
