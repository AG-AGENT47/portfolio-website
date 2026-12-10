'use client';
import { useState } from 'react';
import { Section } from '@/components/ui/Section';
import type { Project } from '@/lib/types';
import styles from './Projects.module.css';

const CATEGORY_LABELS: Record<Project['category'], string> = {
  research:     'Research',
  personal:     'Personal Project',
  coursework:   'Graduate Work',
  professional: 'Professional',
};

// A live_url beginning with "#" points at a section of this same page (e.g. the
// chat demo) — render it as an in-page link, not a new tab. A Google Drive or
// .pdf link is a write-up, not a running app, so it gets a "paper" label.
function LiveLink({ url, className }: { url: string; className?: string }) {
  const inPage = url.startsWith('#');
  const isPaper = /^https:\/\/drive\.google\.com\//.test(url) || /\.pdf($|[?#])/i.test(url);
  const label = inPage ? 'try it below →' : isPaper ? 'read the paper →' : 'live demo →';
  return (
    <a
      href={url}
      className={className}
      {...(inPage ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {label}
    </a>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  // Desktop hover/click selects the row the detail pane shows.
  const [active, setActive] = useState(0);
  // The mobile accordion tracks its own open row (or -1 = all collapsed) so
  // collapsing it can never feed a negative index into `projects[active]`.
  const [openRow, setOpenRow] = useState(0);

  if (projects.length === 0) return null;

  const p = projects[active] ?? projects[0];

  return (
    <Section
      id="projects"
      label="iii. projects"
      title={<>Things I&apos;ve shipped,<br /><em>or am shipping now.</em></>}
      dark
      collapsible
    >
      <div className={styles.layout}>
        <ol className={styles.list}>
          {projects.map((proj, i) => (
            <li
              key={proj.id}
              className={i === active ? styles.active : ''}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className={styles.num}>0{i + 1}</span>
              <span className={styles.name}>{proj.title}</span>
              <span className={styles.stack}>{proj.tech_stack.slice(0, 3).join(' · ')}</span>
            </li>
          ))}
        </ol>

        <div className={styles.detail}>
          <div className={styles.detailBlob} />
          <div className={styles.detailContent} key={active}>
            <div className={styles.tag}>{CATEGORY_LABELS[p.category]}</div>
            <h3>{p.title}</h3>
            <div className={styles.stackLine}>{p.tech_stack.join(' · ')}</div>
            <p>{p.description}</p>
            <div className={styles.links}>
              {p.github_url && (
                <a href={p.github_url} target="_blank" rel="noopener noreferrer" className={styles.cta}>
                  view on github →
                </a>
              )}
              {p.live_url && <LiveLink url={p.live_url} className={styles.cta} />}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile accordion */}
      <div className={styles.accordion}>
        {projects.map((proj, i) => (
          <div key={proj.id} className={`${styles.accordionItem}${openRow === i ? ` ${styles.accordionActive}` : ''}`}>
            <button onClick={() => setOpenRow(openRow === i ? -1 : i)}>
              <span className={styles.num}>0{i + 1}</span>
              <span>{proj.title}</span>
              <span className={styles.chevron}>{openRow === i ? '↑' : '↓'}</span>
            </button>
            {openRow === i && (
              <div className={styles.accordionBody}>
                <div className={styles.tag}>{CATEGORY_LABELS[proj.category]}</div>
                <div className={styles.stackLine}>{proj.tech_stack.join(' · ')}</div>
                <p>{proj.description}</p>
                <div className={styles.links}>
                  {proj.github_url && (
                    <a href={proj.github_url} target="_blank" rel="noopener noreferrer" className={styles.cta}>
                      view on github →
                    </a>
                  )}
                  {proj.live_url && <LiveLink url={proj.live_url} className={styles.cta} />}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
