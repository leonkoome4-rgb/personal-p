import ProjectCard from "./ProjectCard"

function ProjectList({ projects }) {
  if (!projects || projects.length === 0) {
    return <p style={{ textAlign: "center", color: "#666" }}>No projects found.</p>
  }

  return (
    <section id="projects">
      <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  )
}

export default ProjectList
