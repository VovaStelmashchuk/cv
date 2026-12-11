import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';
import mapMarker from '@iconify-icons/mdi/map-marker-outline';
import arrowTopRight from '@iconify-icons/mdi/arrow-top-right';
import printer from '@iconify-icons/mdi/printer-outline';
import { TrackedLink } from '@/components/TrackedLink';
import { trackEvent } from '@/lib/analytics';
import { articles, contributions, experience, profile, projects, skills, socialLinks, media, type Project } from '@/data';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-zinc-200 pt-8 dark:border-zinc-800">
      <h2 className="mb-5 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">{title}</h2>
      {children}
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <TrackedLink
      tag={project.tag}
      href={project.url}
      className="group flex gap-4 rounded-xl border border-zinc-200 p-4 transition hover:border-accent hover:shadow-sm dark:border-zinc-800"
    >
      <Icon icon={project.icon} className="mt-0.5 size-6 shrink-0 text-accent" />
      <div className="min-w-0">
        <div className="flex items-center gap-1 font-semibold group-hover:text-accent">
          {project.name}
          <Icon icon={arrowTopRight} className="size-4 opacity-0 transition group-hover:opacity-100" />
        </div>
        <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{project.description}</p>
      </div>
    </TrackedLink>
  );
}

export function App() {
  return (
    <main className="mx-auto max-w-3xl space-y-10 px-5 py-12 font-sans text-zinc-900 sm:py-20 dark:text-zinc-100">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="size-28 rounded-full object-cover ring-4 ring-zinc-100 dark:ring-zinc-800"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{profile.name}</h1>
          <p className="mt-1 text-lg text-zinc-600 dark:text-zinc-400">{profile.title}</p>
          <p className="mt-2 flex items-center gap-1 text-sm text-zinc-500">
            <Icon icon={mapMarker} className="size-4" />
            {profile.location}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            trackEvent('click_print');
            window.print();
          }}
          className="no-print inline-flex items-center gap-2 self-start rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-600 transition hover:border-accent hover:text-accent sm:self-center dark:border-zinc-800 dark:text-zinc-400"
        >
          <Icon icon={printer} className="size-4" />
          Print / PDF
        </button>
      </header>

      <nav className="flex flex-wrap gap-2">
        {socialLinks.map((link) => (
          <TrackedLink
            key={link.tag}
            tag={link.tag}
            href={link.url}
            title={link.label}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3.5 py-1.5 text-sm font-medium transition hover:border-accent hover:text-accent dark:border-zinc-800"
          >
            <Icon icon={link.icon} className="size-4" />
            {link.name}
          </TrackedLink>
        ))}
      </nav>

      <Section id="about" title="About">
        <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">{profile.bio}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill} className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-300">
              {skill}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-7">
          {experience.map((job) => (
            <li key={job.company} className="relative border-l-2 border-zinc-200 pl-5 dark:border-zinc-800">
              <span className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-accent" />
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-semibold">{job.role}</h3>
                <span className="text-sm whitespace-nowrap text-zinc-500 tabular-nums">{job.period}</span>
              </div>
              <div className="text-sm font-medium text-accent">{job.company}</div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{job.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" title="Projects">
        <div className="grid gap-3 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.tag} project={project} />
          ))}
        </div>
        <h3 className="mt-7 mb-3 text-sm font-semibold text-zinc-600 dark:text-zinc-400">Open-source contributions</h3>
        <div className="flex flex-wrap gap-2">
          {contributions.map((item) => (
            <TrackedLink
              key={item.tag}
              tag={item.tag}
              href={item.url}
              className="rounded-full border border-zinc-200 px-3 py-1 text-sm transition hover:border-accent hover:text-accent dark:border-zinc-800"
            >
              {item.name}
            </TrackedLink>
          ))}
        </div>
      </Section>

      <Section id="youtube" title="YouTube & Podcasts">
        <div className="grid gap-3 sm:grid-cols-2">
          {media.map((item) => (
            <ProjectCard key={item.tag} project={item} />
          ))}
        </div>
      </Section>

      <Section id="writing" title="Writing">
        <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {articles.map((article) => (
            <li key={article.tag}>
              <TrackedLink tag={article.tag} href={article.url} className="group flex items-start gap-3 py-3">
                <span className="mt-0.5 w-14 shrink-0 text-xs font-semibold text-zinc-500 uppercase">{article.source}</span>
                <span className="leading-snug group-hover:text-accent">{article.title}</span>
              </TrackedLink>
            </li>
          ))}
        </ul>
      </Section>

      <footer className="border-t border-zinc-200 pt-6 text-sm text-zinc-500 dark:border-zinc-800">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  );
}
