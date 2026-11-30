import { Link } from 'react-router-dom'
import ProjectMedia from '../portfolio/ProjectMedia'

/**
 * Home-page case study card, built from the published project record:
 * businessChallenge (problem), summary (what we built), techCandidates (stack),
 * deliveryStatus (shown as-is; never assumed to be "live"), images (approved screenshots only).
 */
export default function CaseStudyCard({ project }) {
  const stack = project.techPendingVerification ? [] : (project.techCandidates || []).slice(0, 5)

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-paper-elevated transition-colors duration-150 hover:border-border-strong">
      <ProjectMedia project={project} className="aspect-[16/10] rounded-none border-0 border-b" />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-medium leading-snug text-navy-primary">
          <Link to={`/portfolio/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:underline">
            {project.title}
          </Link>
        </h3>

        {project.businessChallenge && (
          <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-navy-secondary">
            {project.businessChallenge}
          </p>
        )}
        {stack.length > 0 && (
          <p className="mt-4 text-sm text-navy-muted">
            <span className="sr-only">Technology: </span>{stack.join(', ')}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="text-sm text-navy-muted">{project.deliveryStatus || ''}</span>
          <span className="text-sm font-medium text-cyan-hover group-hover:text-navy-primary">Read the case study</span>
        </div>
      </div>
    </article>
  )
}
