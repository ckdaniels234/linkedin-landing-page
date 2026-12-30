import "./css/hero.css";
import LeftSection from "./LeftSection";
import MiddleSection from "./MiddleSection";
import RightCard from "./RightCard";

const Hero = () => {
  return (
    <div className="two_sides_wrapper">
      <LeftSection />
      <MiddleSection />
      <RightCard />
    </div>
  );
};

export default Hero;
