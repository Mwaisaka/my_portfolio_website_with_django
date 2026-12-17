import { useState, useEffect } from "react";

function Testimonials() {
  const maxLength = 150;
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [reviews, setReviews] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = import.meta.env.VITE_API_URL;
  const reviewsPerPage = 3;

  // Fetch testimonials
  useEffect(() => {
    let cancelled = false;

    async function fetchReviews() {
      try {
        const response = await fetch(`${API_URL}/reviews/`);

        if (!response.ok) {
          throw new Error("Unable to load testimonials.");
        }

        const data = await response.json();

        if (!cancelled) {
          setReviews(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchReviews();

    return () => {
      cancelled = true;
    };
  }, [API_URL]);

  // Submit testimonial
  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setSubmitting(true);

    const date_time = new Date().toLocaleString();

    try {
      const response = await fetch(`${API_URL}/reviews/add_review/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: name.trim(),
          review: message.trim(),
          date_time,
        }),
      });

      if (response.status === 403) {
        throw new Error("A review with this name already exists.");
      }

      if (!response.ok) {
        throw new Error("Unable to submit your feedback.");
      }

      const result = await response.json();

      // Use the server response if available.
      const newReview = {
        ...result,
        username: result.username || name.trim(),
        review: result.review || message.trim(),
        date_time: result.date_time || date_time,
      };

      setReviews((prev) => [...prev, newReview]);
      setName("");
      setMessage("");
      setPage(1);
      setSuccess("Thank you! Your feedback was submitted successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // Pagination
  const totalPages = Math.ceil(reviews.length / reviewsPerPage);

  const currentReviews = [...reviews]
    .reverse()
    .slice((page - 1) * reviewsPerPage, page * reviewsPerPage);

  return (
    <section
      className="relative w-full overflow-hidden bg-gray-50 rounded-lg mb-8 mt-8 py-12 px-4"
    >
      {/* Feedback Form */}
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span
            className="inline-block text-orange-600
            text-sm font-bold tracking-widest uppercase mb-3"
          >
            Your Voice Matters
          </span>

          <h2
            className="text-3xl md:text-4xl font-bold
            text-slate-800 mb-4"
          >
            Share Your Experience
          </h2>

          <div
            className="w-20 h-1 bg-orange-500
            mx-auto rounded-full mb-5"
          ></div>

          <p className="text-slate-600 max-w-xl mx-auto">
            I would love to hear from you! Your feedback, suggestions and
            experiences are valuable and help me continue improving.
          </p>
        </div>

        <div
          className="bg-white rounded-2xl shadow-lg
          border border-slate-100 p-6 md:p-10"
        >
          <h3
            className="text-xl font-semibold
            text-slate-800 mb-2"
          >
            Leave a Testimonial
          </h3>

          <p className="text-sm text-slate-500 mb-7">
            Tell me what you think. I appreciate your time!
          </p>

          <form onSubmit={handleSubmit} className="w-full">
            {/* Name */}
            <div className="mb-6">
              <label
                className="block text-sm font-semibold
                text-slate-700 mb-2"
              >
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                className="w-full px-4 py-3 rounded-xl
                  border border-slate-200 bg-slate-50
                  focus:bg-white focus:border-orange-500
                  focus:ring-2 focus:ring-orange-100
                  outline-none transition duration-300"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label
                className="block text-sm font-semibold
                text-slate-700 mb-2"
              >
                Your Feedback
              </label>

              <textarea
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your thoughts and experience..."
                required
                maxLength={maxLength}
                rows={5}
                className="w-full px-4 py-3 rounded-xl
                  border border-slate-200 bg-slate-50
                  focus:bg-white focus:border-orange-500
                  focus:ring-2 focus:ring-orange-100
                  outline-none transition duration-300
                  resize-y"
              />

              <div className="flex justify-end mt-2">
                <span
                  className={`text-xs ${
                    message.length >= maxLength
                      ? "text-red-500"
                      : "text-slate-500"
                  }`}
                >
                  {maxLength - message.length} characters remaining
                </span>
              </div>
            </div>

            {/* Notifications */}
            {error && (
              <div
                className="bg-red-50 text-red-600
                border border-red-100 rounded-lg
                p-3 mb-5 text-sm"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                className="bg-green-50 text-green-700
                border border-green-100 rounded-lg
                p-3 mb-5 text-sm"
              >
                {success}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full md:w-auto px-8 py-3
                bg-orange-500 hover:bg-orange-600
                disabled:opacity-60 disabled:cursor-not-allowed
                text-white font-semibold rounded-xl
                shadow-md hover:shadow-lg
                transition duration-300"
            >
              {submitting ? "Submitting..." : "Submit Feedback →"}
            </button>
          </form>
        </div>
      </div>

      {/* Testimonials Display */}
      <div className="max-w-7xl mx-auto mt-16">
        <div className="text-center mb-10">
          <span
            className="text-orange-600 text-sm
            font-bold tracking-widest uppercase"
          >
            Kind Words
          </span>

          <h2
            className="text-3xl font-bold
            text-slate-800 mt-2"
          >
            What People Are Saying
          </h2>

          <div
            className="w-20 h-1 bg-orange-500
            mx-auto rounded-full mt-4"
          ></div>
        </div>

        {loading ? (
          <p className="text-center text-slate-500">Loading testimonials...</p>
        ) : reviews.length === 0 ? (
          <div
            className="text-center bg-white rounded-xl
            p-10 shadow-sm"
          >
            <p className="text-slate-500">
              No testimonials yet. Be the first to share your experience!
            </p>
          </div>
        ) : (
          <>
            <div
              className="grid grid-cols-1
              md:grid-cols-2 lg:grid-cols- gap-8"
            >
              
              {currentReviews.map((review, index) => (
                
                <article
                  key={review.id || index}
                  className="bg-white p-6 rounded-2xl
                    shadow-sm border border-slate-100
                    hover:shadow-lg hover:-translate-y-1
                    transition duration-300"
                >
                  <div
                    className="flex items-center
                    justify-between mb-5"
                  >                    
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-full
                        bg-orange-100 text-orange-600
                        flex items-center justify-center
                        font-bold text-lg"
                      >
                        {(review.username || review.name || "A")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <h4
                          className="font-semibold
                          text-slate-800"
                        >
                          {review.username || review.name}
                        </h4>

                        <p className="text-xs text-slate-400">
                          {review.date_time}
                        </p>
                      </div>
                    </div>

                    <span className="text-orange-500 text-2xl">”</span>
                  </div>

                  <p
                    className="text-slate-600 text-sm
                    leading-relaxed break-words"
                  >
                    {review.review || review.message}
                  </p>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                className="flex justify-center
                items-center gap-4 mt-10"
              >
                <button
                  onClick={() => setPage(1)}
                  disabled={page === 1}
                  className="px-3 py-2 rounded-lg
                    border border-slate-200
                    disabled:opacity-40"
                >
                  First
                </button>

                <button
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 1}
                  className="px-3 py-2 rounded-lg
                    border border-slate-200
                    disabled:opacity-40"
                >
                  Previous
                </button>

                <span
                  className="text-sm font-semibold
                  text-slate-700"
                >
                  {page} / {totalPages}
                </span>

                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === totalPages}
                  className="px-3 py-2 rounded-lg
                    border border-slate-200
                    disabled:opacity-40"
                >
                  Next
                </button>

                <button
                  onClick={() => setPage(totalPages)}
                  disabled={page === totalPages}
                  className="px-3 py-2 rounded-lg
                    border border-slate-200
                    disabled:opacity-40"
                >
                  Last
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Testimonials;
