import type { JSX } from "react";
import { contactContent } from "../content/contact";
import { infoContent } from "../content/info";
import { SocialLinks } from "../components/SocialLinks";
import { ThreeColFrame } from "../components/layout/ThreeColFrame";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function SkillsList({ skills }: { skills: typeof infoContent.skills }): JSX.Element {
  return (
    <ul className="mt-4 space-y-5">
      {skills.map((skill) => (
        <li key={skill.category}>
          <div className="font-medium text-primary">{skill.category}</div>
          <div className="mt-2 flex flex-wrap gap-2 text-sm text-muted">
            {skill.items.map((item) => (
              <span key={item} className="pill-tag">
                {item}
              </span>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function RecognitionsList({ recognitions }: { recognitions: typeof infoContent.recognitions }): JSX.Element {
  return (
    <ul className="mt-4 space-y-4 text-sm">
      {recognitions.map((recognition) => (
        <li key={`${recognition.year}-${recognition.title}`} className="border-b border-neutral-200 pb-4 last:border-b-0 last:pb-0">
          <div className="text-neutral-400">{recognition.year}</div>
          <div className="font-medium text-primary">{recognition.title}</div>
          {recognition.by ? <div className="text-muted">{recognition.by}</div> : null}
        </li>
      ))}
    </ul>
  );
}

function InfoLeftRail(): JSX.Element {
  const info = infoContent;
  return (
    <aside className="layout-rail layout-rail--left layout-rail--fit layout-rail--spacious">
      <div>
        <h1 className="text-5xl font-semibold tracking-tight text-pop-accent">{info.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-neutral-500">{info.subtitle}</p>
      </div>
      <figure className="mt-10">
        <img src={info.portrait.src} alt={info.portrait.alt} className="square-media" />
        {info.portrait.credit ? <figcaption className="mt-3 text-sm text-neutral-500">{info.portrait.credit}</figcaption> : null}
      </figure>
      <div className="mt-10 space-y-3 text-sm text-muted">{contactContent.email}</div>
      <SocialLinks className="social-link-list mt-6 text-sm text-neutral-500" />
    </aside>
  );
}

function InfoRightRail(): JSX.Element {
  return (
    <aside className="layout-rail layout-rail--right layout-rail--fit layout-rail--spacious">
      <div>
        <h3 className="eyebrow-label">Skills</h3>
        <SkillsList skills={infoContent.skills} />
      </div>
      {infoContent.recognitions.length > 0 ? (
        <div className="mt-10 border-t border-neutral-200 pt-6">
          <h3 className="eyebrow-label">Recognitions</h3>
          <RecognitionsList recognitions={infoContent.recognitions} />
        </div>
      ) : null}
    </aside>
  );
}

export function InfoPage(): JSX.Element {
  useDocumentTitle("Info");
  const info = infoContent;

  return (
    <ThreeColFrame contentClassName="max-w-none" leftSlot={<InfoLeftRail />} rightSlot={<InfoRightRail />} columnBreakpoint="lg">
      <section className="mobile-stack">
        <h1 className="text-4xl font-semibold tracking-tight">{info.title}</h1>
        <p className="text-base text-neutral-500">{info.subtitle}</p>
        <figure>
          <img src={info.portrait.src} alt={info.portrait.alt} className="square-media" />
          {info.portrait.credit ? <figcaption className="mt-3 text-sm text-neutral-500">{info.portrait.credit}</figcaption> : null}
        </figure>
        <div className="space-y-2 text-sm text-muted">{contactContent.email}</div>
        <SocialLinks className="flex flex-wrap gap-3 text-sm text-neutral-500" />
      </section>

      <article className="space-y-16 pt-6 lg:pt-8">
        <section>
          <h2 className="text-3xl font-semibold leading-tight text-primary md:text-4xl">Summary</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-primary">{info.summary}</p>
        </section>

        <section>
          <h3 className="text-2xl font-semibold text-primary">Experience</h3>
          <div className="mt-6 space-y-10">
            {info.experience.map((role) => (
              <div key={`${role.organization}-${role.role}`} className="border-b border-neutral-200 pb-8 last:border-b-0 last:pb-0">
                <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-primary">{role.role}</h4>
                    <div className="text-muted">
                      {role.organization} · {role.location}
                    </div>
                  </div>
                  <div className="text-sm text-neutral-500 md:text-right">
                    {role.start} - {role.end}
                  </div>
                </div>
                <ul className="mt-4 list-outside list-disc space-y-2 pl-5 text-base text-primary">
                  {role.accomplishments.map((accomplishment) => (
                    <li key={accomplishment}>{accomplishment}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-semibold text-primary">Education</h3>
          <div className="mt-6 space-y-8">
            {info.education.map((education) => (
              <div key={`${education.institution}-${education.program}`} className="border-b border-neutral-200 pb-6 last:border-b-0 last:pb-0">
                <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-primary">{education.program}</h4>
                    <div className="text-muted">
                      {education.institution} · {education.location}
                    </div>
                  </div>
                  <div className="text-sm text-neutral-500 md:text-right">
                    {education.start} - {education.end}
                  </div>
                </div>
                <ul className="mt-4 list-outside list-disc space-y-2 pl-5 text-sm text-primary">
                  {education.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {info.publications.length > 0 ? (
          <section>
            <h3 className="text-2xl font-semibold text-primary">Publications</h3>
            <ul className="mt-6 space-y-4">
              {info.publications.map((publication) => (
                <li key={publication.title} className="border-b border-neutral-200 pb-4 last:border-b-0 last:pb-0">
                  <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                    <div className="font-medium text-primary">{publication.title}</div>
                    {publication.year ? <div className="text-sm text-neutral-500">{publication.year}</div> : null}
                  </div>
                  <div className="text-sm text-muted">
                    {publication.link ? (
                      <a href={publication.link} className="hover:underline underline-offset-4" target="_blank" rel="noreferrer">
                        {publication.venue}
                      </a>
                    ) : (
                      publication.venue
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="space-y-8 lg:hidden">
          <div>
            <h3 className="eyebrow-label">Skills</h3>
            <SkillsList skills={info.skills} />
          </div>
          {info.recognitions.length > 0 ? (
            <div>
              <h3 className="eyebrow-label">Recognitions</h3>
              <RecognitionsList recognitions={info.recognitions} />
            </div>
          ) : null}
        </section>
      </article>
    </ThreeColFrame>
  );
}
