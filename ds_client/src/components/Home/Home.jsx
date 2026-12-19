import Welcome from "../Home/Welcome";
import Carousel from "./Carousel";
import StayInTouch from "./StayInTouch";
import ProfessionalStats from "./ProfessionalStats";
import Opportunities from "./Opportunities";

export default function Home() {

  return (
    <div className="animate-swipeUp w-full">
      <Welcome  />
      <ProfessionalStats />
      <Opportunities />
      <Carousel  />
      <StayInTouch />
    </div>
  );
}
