import React from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom"; // Import HashRouter instead of BrowserRouter
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";
import WebsiteServiceDetails from "./components/ServicesDetails/WebsiteServiceDetails";
import SocialMediaServiceDetails from "./components/ServicesDetails/SocialMediaServiceDetails";
import AppServiceDetails from "./components/ServicesDetails/AppServiceDetail";
import DigitalMarketingServiceDetail from "./components/ServicesDetails/DigitalMarketingServiceDetail";
import BrandingDesigningServiceDetails from "./components/ServicesDetails/BrandingDesigningServiceDetails";
import NavbarMain from "./components/Navbar/NavbarMain";
import Page404NotFound from "./components/404NotFound/Page404NotFound";
import PrivacyPolicy from "./components/PrivacyPolicy/PrivacyPolicy";
import TermCondition from "./components/TermCondition/TermCondition";

function App() {
  return (
    <div className="App">
      <BrowserRouter hashType="slash"> {/* Use HashRouter instead of BrowserRouter */}
        <NavbarMain/>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/website-development" element={<WebsiteServiceDetails />} />
          <Route path="/app-development" element={<AppServiceDetails/>}/>
          <Route path="/digital-marketing" element={<DigitalMarketingServiceDetail/>}/>
          <Route path="/branding-designing" element={<BrandingDesigningServiceDetails/>}/>
          <Route path="/social-media-management" element={<SocialMediaServiceDetails/>}/>
          <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
          <Route path="/term-conditions" element={<TermCondition/>}/>
          <Route path="*" element={<Page404NotFound />} /> 
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
