import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Homepage from "./components/Homepage";
import OurStory from "./components/OurStory";
import VisitUs from "./components/VisitUs";
import Menu from "./components/Menu";
import WhyUs from "./components/WhyUs";
import Services from "./components/Services";
import Vibe from "./components/Vibe";
import FindUs from "./components/FindUs";

const App = () => {
  return (
    <>
      <Header />
      <Homepage />
      <OurStory />
      <Menu />
      <WhyUs />
      <Services />
      <Vibe />
      <FindUs />
      <VisitUs />

      <Footer />
    </>
  );
};

export default App;
