import { useEffect, useState } from "react";
import Reviews from "./Reviews";

function Feedback() {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = import.meta.env.VITE_API_URL;

  //Fetch testimonials data dynamically from backend
  useEffect(() => {
    const controller = new AbortController();

    const fetchTestimonials = async () => {
      try {
        setIsLoading(true);
        setError("");

        if (!API_URL) {
          throw new Error("API configuration is missing.");
        }

        const response = await fetch(`${API_URL}/reviews/`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to retrieve testimonials.");
        }

        const data = await response.json();
        setTestimonials(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            "We couldn't load the testimonials at the moment. Please try again later.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };
    fetchTestimonials();
    return () => controller.abort();
  }, [API_URL]);

  return (
    <section className="w-full bg-gray-50 rounded-lg mt-8 mb-8">
      <Reviews reviews={testimonials} isLoading={isLoading} error={error} />
    </section>
  );
}

export default Feedback;
