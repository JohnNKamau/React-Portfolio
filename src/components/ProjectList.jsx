import ProjectCard from "./ProjectCard";

function ProjectList({ projects }) {
    
  return (
    <div className="max-w-6xl mx-auto px-4 mt-10">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}

      </div>

    </div>
  );
}

export default ProjectList;