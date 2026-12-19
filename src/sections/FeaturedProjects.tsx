import { ProjectCard } from '@/components/ProjectCard'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { featuredProjects } from '@/data/projects'
import { useGitHub } from '@/hooks/useGitHub'
import { viewForProject } from '@/lib/repos'

export function FeaturedProjects({ onOpenProject }: { onOpenProject: (repo: string) => void }) {
  const { data } = useGitHub()

  return (
    <section id="projects" className="relative overflow-hidden bg-ember py-24 sm:py-32">
      {/* A dry-brush edge where the crimson meets the paper */}
      <svg className="absolute inset-x-0 top-0 h-6 w-full text-ink-950" viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden>
        <path d="M0 0h1200v8c-40 6-80-2-130 4s-90 10-150 2-110 6-170 3-80-9-140-2-120 8-180 1-70 6-130 3S120 6 60 12 20 9 0 10z" fill="currentColor" />
      </svg>
      <div className="container-page">
        <SectionHeading
          tone="inverse"
          eyebrow="Featured work"
          title="Four projects, four different problems"
          description="Ranked by technical depth and completeness, not by date. Each one opens into a short case study: what it is, why it exists and how it works."
        />

        <div className="mt-14 space-y-6">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.repo} y={28}>
              <ProjectCard
                view={viewForProject(project, data.repos)}
                index={index}
                flip={index % 2 === 1}
                onOpen={onOpenProject}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
