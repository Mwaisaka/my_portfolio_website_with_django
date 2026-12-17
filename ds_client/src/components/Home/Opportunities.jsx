import { useNavigate } from "react-router-dom";

function Opportunities() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 rounded-lg">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          How Can We Work Together?
        </h2>

        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Whether you are building a business solution or looking for a skilled
          developer to join your team, I would love to explore how we can create
          something meaningful together.
        </p>

        <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto mt-5" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Freelance Clients */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-300">
          <div className="w-14 h-14 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-2xl mb-5">
            {"</>"}
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
            For Businesses & Freelance Clients
          </h3>

          <p className="text-gray-600 leading-relaxed mb-5">
            Need a professional website, custom web application, API
            integration, or a solution to streamline your business processes? I
            can help transform your ideas into practical and reliable digital
            solutions.
          </p>

          <ul className="space-y-3 text-sm text-gray-600 mb-7">
            <li>✓ Responsive website development</li>
            <li>✓ Custom web applications</li>
            <li>✓ Backend and API development</li>
            <li>✓ Database integration</li>
            <li>✓ Web automation and scraping</li>
          </ul>

          <button
            onClick={() => navigate("/contact/")}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Discuss Your Project →
          </button>
        </div>

        {/* Employers */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-300">
          <div className="w-14 h-14 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center text-2xl mb-5">
            {"</>"}
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
            For Employers & Recruitment Teams
          </h3>

          <p className="text-gray-600 leading-relaxed mb-5">
            Looking for a dedicated Full-Stack Developer who can contribute to
            frontend and backend development, collaborate with technical teams,
            and help build effective software solutions? I would welcome the
            opportunity to contribute.
          </p>

          <ul className="space-y-3 text-sm text-gray-600 mb-7">
            <li>✓ Frontend application development</li>
            <li>✓ Backend engineering</li>
            <li>✓ REST API development and integration</li>
            <li>✓ Database design and management</li>
            <li>✓ Problem-solving and collaboration</li>
          </ul> 

          <button
            onClick={() => navigate("/contact/")}
            className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Discuss Employment Opportunities →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Opportunities;
