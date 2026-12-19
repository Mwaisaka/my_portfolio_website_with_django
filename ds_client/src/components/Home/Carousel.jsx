import { useState, useEffect, useCallback } from "react";
import projects from "../../data/projects.json";

import {
  BsFillArrowRightCircleFill,
  BsFillArrowLeftCircleFill,
} from "react-icons/bs";

export default function Carousel() {
  const slides = projects;

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideIntervalTime = 5000;

  // Move to previous slide
  const previousSlide = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  // Move to next slide
  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  // Automatic slide transition
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const slideInterval = setInterval(() => {
      nextSlide();
    }, slideIntervalTime);

    return () => clearInterval(slideInterval);
  }, [nextSlide, isPaused, slides.length]);

  // Reset current slide if slides change
  useEffect(() => {
    setCurrent(0);
  }, [slides.length]);

  // Handle empty slides
  if (!slides.length) {
    return (
      <div className="w-full p-8 text-center bg-gray-50 rounded-xl">
        <p className="text-gray-500">No projects available at the moment.</p>
      </div>
    );
  }

  return (
    <section className="w-full bg-gray-50 rounded-xl p-3 sm:p-5 lg:p-8 mb-10 mt-8">
      {/* Section Heading */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-bold text-gray-800">
          My Sample Projects
        </h2>

        <h3 className="text-sm sm:text-base md:text-xl font-normal text-gray-700 mt-3">
          Explore some of my selected projects and recent work.
        </h3>

        <hr className="border-t-2 border-orange-500 w-20 sm:w-28 mx-auto mt-5" />
      </div>

      {/* Carousel Container */}
      <div
        className="relative w-full max-w-6xl mx-auto overflow-hidden rounded-xl shadow-md"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false);
          }
        }}
      >
        {/* Slides */}
        <div
          className="flex transition-transform ease-in-out duration-700"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="relative flex-none w-full h-64 sm:h-80 md:h-[400px] lg:h-[480px] xl:h-[550px]"
              aria-hidden={index !== current}
            >
              {/* Project Image */}
              {slide.image ? (
                <img
                  src={slide.image}
                  alt={`${slide.title} project screenshot`}
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-orange-50 text-orange-500">
                  <span className="text-4xl mb-2">&lt;/&gt;</span>

                  <span className="font-semibold text-sm sm:text-2xl md:text-3xl lg:text-3xl">
                    Project Preview Coming Soon
                  </span>
                </div>
              )}

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-4 sm:p-8">
                <div className="max-w-3xl text-center">
                  <h3 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold">
                    {slide.title}
                  </h3>
                  <h4 className="text-white text-md sm:text-2xl md:text-2xl lg:text-2xl  leading-relaxed drop-shadow-lg">
                    ~{slide.description}
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-white text-2xl sm:text-3xl md:text-4xl hover:text-orange-400 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white rounded-full"
            >
              <BsFillArrowLeftCircleFill />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-white text-2xl sm:text-3xl md:text-4xl hover:text-orange-400 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white rounded-full"
            >
              <BsFillArrowRightCircleFill />
            </button>
          </>
        )}

        {/* Pagination Indicators */}
        {slides.length > 1 && (
          <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-3">
            {slides.map((slide, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={current === index ? "true" : undefined}
                className={`rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white ${
                  index === current
                    ? "bg-orange-500 w-6 sm:w-8 h-2.5 sm:h-3"
                    : "bg-white/70 hover:bg-orange-400 w-2.5 sm:w-3 h-2.5 sm:h-3"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Slide Counter */}
      {slides.length > 1 && (
        <div className="text-center mt-4 text-sm text-gray-500">
          Project {current + 1} of {slides.length}
        </div>
      )}
    </section>
  );
}
