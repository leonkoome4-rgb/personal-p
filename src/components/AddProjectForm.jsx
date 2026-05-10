import { useState } from "react"

function AddProjectForm({ addProject }) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const newProject = {
      title,
      description,
      image
    }

    addProject(newProject)

    setTitle("")
    setDescription("")
    setImage("")
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl mb-12">
      <h2 className="text-2xl font-extrabold mb-4 text-gray-800">Add New Project</h2>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          required
        />

        <textarea
          placeholder="Project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300 h-28"
          required
        />

        <input
          type="text"
          placeholder="Image URL (optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        <div className="flex items-center justify-between gap-4">
          <button type="submit" className="btn-primary px-6 py-2 rounded-lg">Add Project</button>
          <button type="button" onClick={() => { setTitle(''); setDescription(''); setImage('') }} className="btn-ghost px-4 py-2 rounded-lg">Clear</button>
        </div>
      </div>
    </form>
  )
}

export default AddProjectForm