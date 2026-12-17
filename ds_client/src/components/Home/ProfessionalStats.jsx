function ProfessionalStats() {
  const stats = [
    {
      number: "4+",
      title: "Projects Showcased",
      description: "Practical projects and applications",
    },
    {
      number: "3",
      title: "Development Areas",
      description: "Frontend, backend and API development",
    },
    {
      number: "Full-Stack",
      title: "Development Focus",
      description: "End-to-end web application development",
    },
    {
      number: "100%",
      title: "Commitment",
      description: "Quality, learning and continuous improvement",
    },
  ];

  return (
    <section className="relative w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-10">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-orange-500 mb-2">
              {stat.number}
            </h2>

            <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2">
              {stat.title}
            </h3>

            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProfessionalStats;
