import Welcome from "../Home/Welcome";
import Bio from "../Home/Bio";
import Profile1 from "../Images/Profile1.png";
import StayInTouch from "./StayInTouch";
import ProfessionalStats from "./ProfessionalStats";
import Opportunities from "./Opportunities";

export default function Home() {
  let slides = [
    {
      image: Profile1,
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      image: Profile1,
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      image: Profile1,
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      image: Profile1,
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
  ];
  return (
    <div className="animate-swipeUp w-full">
      <Welcome  />
      <ProfessionalStats />
      <Opportunities />
      <Bio slides={slides} />
      <StayInTouch />
    </div>
  );
}
