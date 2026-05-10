import React, { useMemo, useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import SearchBar from "./components/SearchBar"
import AddProjectForm from "./components/AddProjectForm"
import ProjectList from "./components/ProjectList"
import initialProjects from "./data/projects"

function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [search, setSearch] = useState("")

  const addProject = (project) => {
    const newProject = {
      id: Date.now().toString(),
      ...project,
    }
    setProjects((prev) => [newProject, ...prev])
  }

  const filteredProjects = useMemo(() => {
    if (!search) return projects
    return projects.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )
  }, [projects, search])

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Hero />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <SearchBar search={search} setSearch={setSearch} />

        <AddProjectForm addProject={addProject} />

        <ProjectList projects={filteredProjects} />
      </div>
    </div>
  )
}

export default App