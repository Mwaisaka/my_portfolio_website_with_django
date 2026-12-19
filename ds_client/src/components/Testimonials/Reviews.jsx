import { Link } from "react-router-dom";
import Reviewer from "../../../public/Images/Reviewer.png";
import Testimonials from "./Testimonials";

function Reviews({ reviews = [], isLoading = false, error = "" }) {
  return (
    <section className="animate-swipeUp w-full bg-gray-50 rounded-lg overflow-hidden">
      {/* Section Heading */}
      <div className="bg-gray-200 text-center px-5 sm:px-8 py-10 sm:py-12 rounded-t-lg">
        <span className="inline-block bg-orange-100 text-orange-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4">
          CLIENT TESTIMONIALS
        </span>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
          What My Clients <span className="text-orange-500">Say</span>
        </h2>

        <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
          Nothing speaks louder than the experiences of those I&apos;ve had the
          pleasure of working with. Here&apos;s what my clients have to say about
          their experiences, collaborations, and the solutions I&apos;ve delivered.
        </p>

        <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto mt-6" />
      </div>

      {/* Testimonials Content */}
      <div className="max-w-8xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />

            <p className="text-gray-500 text-sm mt-5">
              Loading client testimonials...
            </p>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 rounded-xl p-6 text-center"
          >
            <p className="text-red-600 text-sm sm:text-base">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && reviews.length === 0 && (
          <div className="text-center py-16 px-4">
            <div className="text-5xl mb-5">💬</div>

            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Your Feedback Matters!
            </h3>

            <p className="text-gray-500 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              I'm always grateful for feedback from people I&apos;ve worked with.
              Check back soon for more testimonials and experiences.
            </p>
          </div>
        )}

        {/* Testimonials Grid */}
        {!isLoading && !error && reviews.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
            {reviews.map((testimonial, index) => (
              <article
                key={testimonial.id ?? index}
                className="group relative flex flex-col justify-between bg-white border border-gray-100 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Decorative Quotation Mark */}
                <div className="absolute top-4 right-6 text-orange-100 text-7xl font-bold leading-none select-none">
                  &quot;
                </div>

                {/* Review Content */}
                <div className="relative z-10">
                  <div className="text-orange-500 text-4xl font-bold leading-none mb-4">
                    “
                  </div>

                  <blockquote className="text-gray-600 text-sm sm:text-base leading-relaxed break-words">
                    {testimonial.review}
                  </blockquote>
                </div>

                {/* Reviewer Information */}
                <div className="mt-8 pt-5 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <img
                        src={Reviewer}
                        alt={`${testimonial.username || "Client"} profile`}
                        className="w-14 h-14 rounded-full object-cover border-2 border-orange-200 p-0.5"
                        loading="lazy"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-gray-800 font-bold text-sm sm:text-base truncate">
                        {testimonial.username || "Valued Client"}
                      </h3>

                      <p className="text-orange-500 text-xs sm:text-sm font-medium mt-1">
                        Client Feedback
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-6 right-6 h-1 bg-orange-500 rounded-t-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Closing Message */}
      {!isLoading && !error && reviews.length > 0 && (
        <div className="text-center px-5 pb-10">
          <p className="text-gray-500 text-sm sm:text-base">
            Have we worked together? <Link to="/testimonials/" className="text-blue-400 hover:text-blue-700">I&apos;d love to hear about your experience.</Link>
          </p>
        </div>
      )}
    </section>
  );
}

export default Reviews;
