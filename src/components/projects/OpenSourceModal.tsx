import { ExternalLink } from 'lucide-react'
import type { OpenSourceProject } from '../../types/content'
import { GitHubIcon } from '../ui/BrandIcons'
import { Modal } from '../ui/Modal'

export function OpenSourceModal({ project, onClose }: { project: OpenSourceProject | null; onClose: () => void }) {
  return (
    <Modal open={project !== null} onClose={onClose} labelledBy="oss-title" size="panel">
      {project && (
        <article className="px-5 pb-6 pt-6 sm:px-7">
          <p className="label-mono pr-12">
            <span className="text-cyan">{project.category}</span> · {project.year}
          </p>
          <h3 id="oss-title" className="mt-2 pr-10 font-display text-2xl font-semibold text-silver">
            {project.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.summary}</p>
          <h4 className="label-mono mt-5">What it includes</h4>
          <ul className="mt-2 space-y-1.5 text-[14.5px] leading-relaxed text-silver/90">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                {h}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
            <GitHubIcon className="h-4 w-4" /> View on GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </article>
      )}
    </Modal>
  )
}
