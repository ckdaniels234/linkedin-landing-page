import BottomBar from "./BottomBar";
// import "./css/landing_page.css";
import Header from "./Header";
import Hero from "./Hero";

const LandingPage = () => {
  return (
    <div className="landingPage">
      <Header
        homeStyle={{
          backgroundColor: "#fff",
          fontSize: "12px",
          fontWeight: "400",
          color: "#000",
        }}
        home={true}
        defaultStyle={{ color: "#646464" }}
      />
      <Hero />
      <BottomBar />
    </div>
  );
};

export default LandingPage;
