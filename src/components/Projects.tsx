import { useLanguage } from "@/i18n/useLanguage";
import { ExternalLinkIcon, GitHubIcon } from "./icons";
import { PROJECT_META } from "@/data/projects";

function ProjectLink({
  href,
  label,
  ariaLabel,
  icon,
}: {
  href: string;
  label: string;
  ariaLabel: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="project-link"
      aria-label={ariaLabel}
    >
      {icon}
      {label}
    </a>
  );
}

export function Projects() {
  const { t } = useLanguage();

  const visible = PROJECT_META.map((meta, i) => ({ meta, item: t.projects.items[i]! }));

  return (
    <section className="section section-alt" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">{t.projects.label}</div>
          <h2 id="projects-heading" className="section-title">
            {t.projects.heading}
          </h2>
          <p className="section-desc">{t.projects.desc}</p>
        </div>

        <div className="projects-grid stagger-children reveal">
          {visible.map(({ meta, item }, i) => (
            <article key={i} className="project-card">
              <img
                src={meta.img}
                alt={item.alt}
                className="project-img"
                loading="lazy"
                width={600}
                height={300}
              />
              <div className="project-body">
                <div className="project-meta">
                  {meta.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="project-title">{item.title}</h3>
                <p className="project-desc">{item.desc}</p>
                {(meta.repo || meta.live) && (
                  <div className="project-links">
                    {meta.repo && (
                      <ProjectLink
                        href={meta.repo}
                        label={t.projects.code}
                        ariaLabel={`${item.title}, ${t.projects.codeAria}`}
                        icon={<GitHubIcon />}
                      />
                    )}
                    {meta.live && (
                      <ProjectLink
                        href={meta.live}
                        label={t.projects.live}
                        ariaLabel={`${item.title}, ${t.projects.liveAria}`}
                        icon={<ExternalLinkIcon />}
                      />
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="projects-cta reveal">
          <a href="https://github.com/rntschlr" target="_blank" rel="noopener noreferrer">
            {t.projects.viewGithub}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
