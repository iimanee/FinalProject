import React from "react";
import ReactFullpage from "@fullpage/react-fullpage";
import './index.css';
import Hero from "./components/Hero.jsx";
import AcceSect from "./components/AcceSect.jsx";
import ClouthsSect from "./components/ClouthsSect.jsx";
import FootwSect from "./components/FootwSect.jsx";
import Footer from "./components/Footer.jsx";

const anchors = ["hero", "clothes", "accessories", "footwear", "footer"];

const App = () => (
  <ReactFullpage
    licenseKey={'OPEN-SOURCE-GPLV3-LICENSE'}
    anchors={anchors}
    navigation
    navigationTooltips={["Hero", "Clothes", "Accessories", "Footwear", "Contact"]}
    sectionsColor={["#7fff00", "#00ffff", "#29ab87", "#7fff00", "#ffffff"]}
    onLeave={(origin, destination, direction) => {
      console.log("onLeave event", { origin, destination, direction });
    }}
    render={({ state, fullpageApi }) => {
      return (
        <ReactFullpage.Wrapper>
          <div className="section">
            <Hero />
          </div>
          <div className="section">
            <ClouthsSect />
          </div>
          <div className="section">
            <AcceSect />
          </div>
          <div className="section">
            <FootwSect />
          </div>
          <div className="section fp-auto-height">
            <Footer />
          </div>
        </ReactFullpage.Wrapper>
      );
    }}
  />
);

export default App;