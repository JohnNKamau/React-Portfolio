function ProjectCard({ project }) {
    
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition duration-300">

      <img
        src={project.image}
        alt={project.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold mb-2">
          {project.title}
        </h2>

        <p className="text-gray-600 mb-4">
          {project.description}
        </p>

        <p className="text-sm text-blue-600 font-semibold">
          {project.tech}
        </p>

      </div>

    </div>
  );
}

export default ProjectCard;