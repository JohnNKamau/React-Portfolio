import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import AddProjectForm from "./components/AddProjectForm";
import ProjectList from "./components/ProjectList";

function App() {

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Portfolio Website",
      description: "A personal portfolio website built with React.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      tech: "React, Tailwind CSS"
    },

    {
      id: 2,
      title: "Dictionary App",
      description: "A dictionary application using an API.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      tech: "JavaScript, REST API"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  function handleAddProject(newProject) {
    setProjects([...projects, newProject]);
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-gray-200 to-slate-300">

      <Header />

      <section className="text-center py-20 px-6">

        <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900">
          Build. Create. Inspire.
        </h2>

        <p className="mt-6 text-lg md:text-xl text-slate-700 max-w-3xl mx-auto">
          A modern portfolio platform for showcasing creative digital projects
          and innovative ideas.
        </p>

      </section>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <AddProjectForm
        onAddProject={handleAddProject}
      />

      <ProjectList
        projects={filteredProjects}
      />

    </div>
  );
}

export default App;