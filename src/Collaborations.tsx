import { useState } from 'react'
import { archivePath, categories, projectImage, projectName, projects, type Project } from './projects'

export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="project-grid">
      {items.map(project => (
        <a key={project.slug} href={archivePath + project.slug + '/'} className="project-card">
          <div className="photo">
            <img src={projectImage(project)} alt={project.photos[0]} style={{ objectPosition: project.focus }} loading="lazy" />
          </div>
          <div className="project-caption">
            <span>{project.partner}</span>
            <span>{project.title}</span>
          </div>
        </a>
      ))}
    </div>
  )
}

export function Collaborations() {
  const [filter, setFilter] = useState(() => {
    const value = new URLSearchParams(location.search).get('category')
    return categories.find(category => category.toLowerCase() === value) ?? 'All'
  })
  const visible = projects.filter(project => filter === 'All' || project.category === filter)

  function chooseCategory(category: string) {
    setFilter(category)
    const url = new URL(window.location.href)
    if (category === 'All') url.searchParams.delete('category')
    else url.searchParams.set('category', category.toLowerCase())
    history.replaceState(history.state, '', url)
  }

  return (
    <main className="archive wrap">
      <div className="archive-lead">
        <p className="archive-intro">
          IRO IRO collaborates with studios, labels and organisations across fashion and living to give textile offcuts a second life. From first swatches to finished collections, each partnership begins with the materials already at hand and the stories they can carry.
        </p>
        <div className="project-heading">
          <h1>Collaborations</h1>
          <div className="filters" role="group" aria-label="Filter collaborations">
            {['All', ...categories].map(category => (
              <button key={category} aria-pressed={category === filter} onClick={() => chooseCategory(category)}>
                {category}
              </button>
            ))}
          </div>
          <span className="visually-hidden" role="status">{visible.length} projects</span>
        </div>
      </div>
      <ProjectGrid items={visible} />
    </main>
  )
}

export function ProjectDetail({ project }: { project: Project }) {
  const single = project.photos.length === 1

  return (
    <main className="project-detail">
      <div className="project-heading">
        <h1>{projectName(project)}</h1>
        <a className="link" href={archivePath}>All collaborations</a>
      </div>
      <article className={single ? 'single-photo' : undefined}>
        <div className="project-spread">
          {project.photos.slice(0, 2).map((alt, index) => (
            <img key={alt} src={projectImage(project, index)} alt={alt}
              style={{ objectPosition: index === 0 ? project.focus : undefined }} fetchPriority={index ? 'auto' : 'high'} />
          ))}
        </div>
        <div className="project-copy wrap">
          <div>
            <h2>{project.title}</h2>
            <span>{project.category}</span>
          </div>
          <div>
            <p>{project.story}</p>
          </div>
        </div>
        {project.photos.length > 2 && (
          <div className="project-studies">
            {project.photos.slice(2).map((alt, index) => (
              <img key={alt} src={projectImage(project, index + 2)} alt={alt} loading="lazy" />
            ))}
          </div>
        )}
      </article>
    </main>
  )
}
