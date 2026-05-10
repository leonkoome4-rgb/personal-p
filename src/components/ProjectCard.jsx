function ProjectCard({ project }) {
  const accentClass = ['blue', 'pink', 'purple'][parseInt(project.id || '0', 36) % 3]
  return (
    <article className={`card accent ${accentClass}`} style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ overflow: 'hidden' }}>
        <img
          src={project.image || 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder'}
          alt={project.title}
          style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block', transition: 'transform 0.35s' }}
        />
      </div>

      <div className="card-body">
        <h3 className="card-title">{project.title}</h3>
        <p className="card-desc">{project.description}</p>
      </div>
    </article>
  )
}

export default ProjectCard

