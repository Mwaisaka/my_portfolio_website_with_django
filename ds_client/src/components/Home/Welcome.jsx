import MyProfilePhoto from "../../../public/Images/MyProfilePhoto.png";
import { useNavigate } from "react-router-dom";
import TypeWriter from "./TypeWriter.jsx";

function Welcome() {
  const navigate = useNavigate();

  const specializations = [
    "Full-Stack Development",
    "API Development",
    "Web Scraping",
  ];

  const technologies = [
    "React",
    "Java",
    "JavaScript",
    "TypeScript",
    "Python",
    "Django",
    "Flask",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gray-50 rounded-2xl mt-6 sm:mt-10 mb-2">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
        {/* =====================================
             LEFT SECTION: PROFESSIONAL INTRODUCTION
        ====================================== */}

        <div className="order-2 lg:order-1 w-full">
          {/* Greeting */}
          <div className="flex items-center gap-2 mb-5">
            <span className="text-orange-500 text-xl sm:text-2xl font-medium">
              Hello there!
            </span>

            <span
              className="inline-block text-2xl animate-wave"
              role="img"
              aria-label="Waving hand"
            >
              👋
            </span>
          </div>

          {/* Professional Availability */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-2 rounded-full text-xs sm:text-sm font-semibold">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Open to Employment
            </span>

            <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-2 rounded-full text-xs sm:text-sm font-semibold">
              <span className="w-2 h-2 bg-orange-500 rounded-full" />
              Freelance Opportunities
            </span>
          </div>

          {/* Professional Introduction */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
            I&apos;m <span className="text-orange-500">Frank Mwaisaka</span>
          </h1>

          {/* Animated Professional Titles */}
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mt-4 min-h-[3rem]">
            <TypeWriter />
          </h2>

          {/* Decorative Divider */}
          <div className="w-20 h-1 bg-orange-500 rounded-full mt-5 mb-6" />

          {/* Professional Summary */}
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
            I am a passionate Full-Stack Web Developer specializing in building
            modern, responsive, and scalable web applications. I combine
            frontend creativity with backend engineering to transform ideas and
            business requirements into functional digital solutions.
          </p>

          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-7">
            Whether you are looking for a dedicated developer to join your team
            or a reliable technology partner to bring your project to life, I am
            enthusiastic about creating solutions that deliver real value.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-8">
            {/* Hire Me */}
            <button
              onClick={() => navigate("/contact")}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-sm hover:shadow-lg"
            >
              Hire Me →
            </button>

            {/* View Projects */}
            <button
              onClick={() => navigate("/portfolio")}
              className="border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
            >
              View My Projects
            </button>

            {/* Download CV */}
            <a
              href="/documents/Frank-Mwaisaka-CV.pdf"
              download
              className="border-2 border-gray-300 text-gray-700 hover:bg-gray-200 font-semibold px-6 py-3 rounded-lg text-center transition-all duration-300"
            >
              Download CV ↓
            </a>
          </div>

          {/* Specializations */}
          <div className="mb-7">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-3">
              My Specializations
            </h3>

            <div className="flex flex-wrap gap-2">
              {specializations.map((item) => (
                <span
                  key={item}
                  className="bg-orange-100 text-orange-700 px-3 py-2 rounded-full text-xs sm:text-sm font-semibold hover:bg-orange-200 transition-colors duration-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-3">
              Technologies I Work With
            </h3>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors duration-200"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* =====================================
             RIGHT SECTION: PROFILE IMAGE
        ====================================== */}

        <div className="order-1 lg:order-2 flex justify-center items-center w-full">
          <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md">
            {/* Decorative Background Circle */}
            <div className="absolute inset-0 bg-orange-500 rounded-full scale-90 opacity-10" />

            {/* Image Container */}
            <div className="relative p-3 sm:p-4">
              <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-xl bg-gray-200">
                <img
                  src={MyProfilePhoto}
                  alt="Frank Mwaisaka - Full-Stack Web Developer"
                  className="w-full h-auto aspect-[4/5] object-cover object-center transition-transform duration-500 hover:scale-105"
                  fetchPriority="high"
                />
              </div>

              {/* Floating Developer Badge */}
              <div className="absolute -bottom-3 -left-2 sm:-left-5 bg-white shadow-lg rounded-xl px-4 py-3 border border-gray-100">
                <p className="text-xs text-gray-500">Professional Focus</p>

                <p className="text-sm font-bold text-gray-800">
                  Full-Stack Developer
                </p>
              </div>

              {/* Floating Code Badge */}
              <div className="absolute top-5 -right-1 sm:-right-4 bg-orange-500 text-white rounded-xl px-4 py-3 shadow-lg">
                <p className="text-xl font-bold">{"</>"}</p>

                <p className="text-xs font-medium">Code. Create. Innovate.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
           WAVE ANIMATION
      ====================================== */}

      <style>
        {`

          @keyframes wave-animation {

            0% {
              transform: rotate(0deg);
            }

            15% {
              transform: rotate(15deg);
            }

            30% {
              transform: rotate(-10deg);
            }

            45% {
              transform: rotate(15deg);
            }

            60% {
              transform: rotate(-10deg);
            }

            75% {
              transform: rotate(5deg);
            }

            100% {
              transform: rotate(0deg);
            }

          }

          .animate-wave {
            animation: wave-animation 1.5s infinite;
            transform-origin: 70% 70%;
          }

          @media (prefers-reduced-motion: reduce) {

            .animate-wave {
              animation: none;
            }

          }

        `}
      </style>
    </section>
  );
}

export default Welcome;
