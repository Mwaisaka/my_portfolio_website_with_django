import StayInTouch from "../Home/StayInTouch";
import Skills from "./Skills";
import Services from "../About/Services";
import Feedback from "../Testimonials/Feedback";
import Projects from "./Projects";
import AboutMe from "./AboutMe";

export default function About() {
  return (
    <div className="animate-swipeUp w-full">
      <AboutMe />
      <Services />
      {/* <Experience /> */}
      <Skills />
      <Projects />
      <Feedback />
      <StayInTouch />
    </div>
  );
}
