function ProjectsCard({
  image,
  title,
  category,
  status,
  description,
  problem,
  solution,
  contribution,
  features = [],
  technologies = [],
  liveLink,
  githubLink,
}) {
  const isCompleted = status === "Completed";

  return (
    <article className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Project Image */}
      <div className="relative w-full h-52 bg-gray-100 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={`${title} project screenshot`}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-orange-50 text-orange-500">
            <span className="text-4xl mb-2">&lt;/&gt;</span>

            <span className="font-semibold text-sm">
              Project Preview Coming Soon
            </span>
          </div>
        )}

        {/* Status Badge */}
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${
            isCompleted
              ? "bg-green-100 text-green-700"
              : "bg-orange-100 text-orange-700"
          }`}
        >
          {status}
        </span>
      </div>

      {/* Project Details */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        {/* Category */}
        <p className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-2">
          {category}
        </p>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-5">
          {description}
        </p>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="mb-5">
            <h4 className="text-sm font-bold text-gray-800 mb-3">
              Technologies Used
            </h4>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="bg-orange-50 text-orange-700 px-3 py-1 rounded-md text-xs font-semibold"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="mb-5">
          <h4 className="text-sm font-bold text-gray-800 mb-3">Key Features</h4>

          <ul className="space-y-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-gray-600"
              >
                <span className="text-orange-500 font-bold">✓</span>

                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Project Case Study */}
        {(problem || solution || contribution) && (
          <details className="mb-5 border border-gray-100 rounded-lg">
            <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-orange-600 hover:bg-orange-50 rounded-lg">
              Explore Project Case Study
            </summary>

            <div className="px-4 pb-4 pt-2 space-y-4">
              {problem && (
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-1">
                    The Challenge
                  </h4>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {problem}
                  </p>
                </div>
              )}

              {solution && (
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-1">
                    The Solution
                  </h4>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {solution}
                  </p>
                </div>
              )}

              {contribution && (
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-1">
                    My Contribution
                  </h4>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {contribution}
                  </p>
                </div>
              )}
            </div>
          </details>
        )}

        {/* Project Links */}
        <div className="mt-auto pt-4 border-t border-gray-100 space-y-3">
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300"
            >
              View Live Project
              <span>↗</span>
            </a>
          )}

          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300"
            >
              View GitHub Repository
              <span>↗</span>
            </a>
          )}

          {!liveLink && !githubLink && (
            <div className="text-center bg-gray-100 text-gray-500 font-semibold py-3 px-4 rounded-lg text-sm">
              Project Coming Soon
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectsCard;
