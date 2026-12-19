import ProjectsCard from "./ProjectsCard.jsx";
import projects from "../../data/projects.json";

function Projects() {
 
  const completedProjects = projects.filter(
    (project) => project.status === "Completed",
  );

  const upcomingProjects = projects.filter(
    (project) => project.status !== "Completed",
  );

  return (
    <section className="animate-swipeUp w-full bg-gray-50 rounded-lg mb-8 mt-8">
      {/* Section Header */}
      <div className="bg-gray-200 rounded-lg px-4 sm:px-6 py-8 mb-10 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800">
          My Projects
        </h1>

        <h2 className="text-lg sm:text-xl lg:text-2xl text-gray-700 mt-4">
          Turning Ideas Into Innovative Digital Solutions
        </h2>

        <hr className="border-t-2 border-orange-500 w-20 sm:w-28 mx-auto mt-5" />

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mt-5 leading-relaxed">
          Explore my work, technical capabilities, and passion for developing
          practical software solutions. Each project represents an opportunity
          to solve problems, apply modern technologies, and create meaningful
          digital experiences.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Completed Projects */}
        <div className="mb-14">
          <div className="mb-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Completed Projects
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-2">
              Applications I have developed and made available for exploration.
            </p>
            <div className="w-16 h-1 bg-orange-500 mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {completedProjects.map((project) => (
              <ProjectsCard key={project.id} {...project} />
            ))}
          </div>
        </div>

        {/* Projects In Development */}
        <div className="mb-10">
          <div className="mb-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Projects in Development
            </h2>

            <p className="text-gray-600 text-sm sm:text-base mt-2">
              New ideas and applications I am working towards bringing to life.
            </p>

            <div className="w-16 h-1 bg-orange-500 mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {upcomingProjects.map((project) => (
              <ProjectsCard key={project.id} {...project} />
            ))}
          </div>
        </div>
      </div>
      {/* Call To Action */}
      <div className="text-center px-4 mt-14 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
          Have a Project in Mind?
        </h2>

        <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto mb-6">
          I enjoy collaborating with individuals and businesses to transform
          ideas into effective digital solutions. Let&apos;s discuss how I can
          help bring your next project to life.
        </p>

        <a
          href="/contact/"
          className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md mb-5"
        >
          Let&apos;s Work Together
        </a>
      </div>
    </section>
  );
}

export default Projects;
