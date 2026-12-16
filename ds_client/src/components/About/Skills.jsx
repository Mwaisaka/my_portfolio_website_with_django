export default function Skils() {
  // Automatically get the current year
  const currentYear = new Date().getFullYear();

  // Calculate years of experience dynamically
  const calculateExperience = (startYear) => {
    return Math.max(0, currentYear - startYear);
  };

  // Maximum years used to calculate progress bar width
  const maxExperience = 20;

  // Technical skills grouped into three categories
  const skillCategories = [
    {
      category: "Frontend Development",
      description:
        "Building responsive, interactive, and user-friendly interfaces.",
      skills: [
        { title: "HTML5", startYear: 2006 },
        { title: "CSS3", startYear: 2007 },
        { title: "JavaScript", startYear: 2023 },
        { title: "React JS", startYear: 2023 },
        { title: "TypeScript", startYear: 2024 },
      ],
    },
    {
      category: "Backend Development",
      description:
        "Developing secure, scalable, and efficient server-side applications.",
      skills: [
        { title: "Python", startYear: 2023 },
        { title: "Flask", startYear: 2023 },
        { title: "Django", startYear: 2024 },
        { title: "Java", startYear: 2008 },
      ],
    },
    {
      category: "API Development & Integration",
      description:
        "Connecting applications, services, and third-party platforms through APIs.",
      skills: [
        { title: "REST API Development", startYear: 2023 },
        { title: "API Integration", startYear: 2023 },
        { title: "Backend Integration", startYear: 2023 },
      ],
    },
  ];

  return (
    <section className="animate-swipeUp w-full bg-gray-50 rounded-lg">
      {/* Section heading */}
      <div className="bg-gray-200 rounded-lg px-4 sm:px-6 py-2 mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-4xl font-bold text-gray-800">
          My Skills
        </h1>
        <h2 className="text-2xl font-normal text-gray-800 mt-4 mb-2">
          Technologies and Expertise Developed Over Time
        </h2>
        <hr className="border-t-2 border-orange-500 w-20 sm:w-28 mx-auto mt-5" />
        <p className="text-gray-600 text-sm sm:text-base mt-4 max-w-2xl mx-auto">
          A combination of technical knowledge, practical experience,
          creativity, and a passion for building innovative digital solutions.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 px-4 sm:px-6 lg:px-8 pb-10">
        {/* About my skills */}
        <div className=" w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            About My Expertise
          </h2>
          <div className="text-gray-700 text-base leading-relaxed space-y-5">
            <p>
              I am passionate about building a better web — one that is fast,
              intuitive, visually appealing, accessible, and enjoyable to use.
              My goal is to transform ideas into meaningful digital experiences
              that not only look exceptional but also solve real-world problems.
              Regardless of your business needs, I strive to deliver innovative,
              reliable, and scalable web solutions that help businesses
              establish a strong online presence, connect with their audiences,
              and achieve their digital goals.
            </p>

            <p>
              As an experienced Full-Stack Web Developer, I specialize in both
              frontend and backend development, bringing together creativity,
              functionality, and technical expertise. I understand that a
              successful website goes beyond an attractive design; it requires
              seamless user experiences, efficient server-side processes,
              responsive interfaces, and a reliable underlying architecture. By
              combining these skills, I build websites and applications that are
              user-friendly, performance-driven, secure, and scalable.
            </p>

            <p>
              I also have strong experience in API development and integration,
              enabling seamless communication between frontend interfaces,
              backend services, and third-party platforms. This allows me to
              develop complete, interconnected solutions that streamline
              operations, enhance functionality, and deliver consistent
              experiences across different platforms.
            </p>

            <p>
              My commitment is to write clean, maintainable code, embrace modern
              technologies, and continuously improve my craft. Whether you need
              a professional business website, a dynamic web application, an
              e-commerce platform, or a custom digital solution, I am ready to
              turn your vision into reality through thoughtful design and
              effective development.
            </p>
          </div>
          {/* Contact / CV Button */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/contact/"
              className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Hire Me
            </a>

            <a
              href="/your-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Techinical skills */}
        <div className="w-full space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-5 sm:p-7">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Technical Skills
            </h2>

            <p className="text-gray-500 text-sm mb-7">
              My technical competencies across different areas of software
              development.
            </p>

            {skillCategories.map((category, index) => (
              <div key={category.category} className="mb-8 last:mb-0">
                {/* Category Heading */}
                <div className="mb-5 border-l-4 border-orange-500 pl-4">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                    {index + 1}. {category.category}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    {category.description}
                  </p>
                </div>

                {/* Skills in Category */}
                <div className="space-y-5">
                  {category.skills.map((skill) => {
                    const duration = calculateExperience(skill.startYear);

                    const barWidth = Math.min(
                      (duration / maxExperience) * 100,
                      100,
                    );

                    return (
                      <div key={skill.title} className="w-full">
                        {/* Skill Name and Experience */}
                        <div className="flex justify-between items-center mb-2 gap-2">
                          <span className="text-sm sm:text-base font-semibold text-gray-700">
                            {skill.title}
                          </span>

                          <span className="text-xs sm:text-sm font-medium text-orange-600 whitespace-nowrap">
                            {duration} {duration === 1 ? "Year" : "Years"}
                          </span>
                        </div>

                        {/* Experience Bar */}
                        <div
                          className="w-full bg-gray-200 rounded-full h-3 overflow-hidden"
                          role="progressbar"
                          aria-label={`${skill.title} experience`}
                          aria-valuenow={duration}
                          aria-valuemin={0}
                          aria-valuemax={maxExperience}
                        >
                          <div
                            className="bg-orange-500 h-full rounded-full transition-all duration-700 ease-in-out"
                            style={{
                              width: `${barWidth}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Development Philosophy */}
          <div className="bg-orange-50 rounded-xl p-5 border-l-4 border-orange-500">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              My Development Philosophy
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              I believe great software is built through continuous learning,
              problem-solving, attention to detail, and the effective use of
              modern technologies to deliver solutions that make a difference.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
