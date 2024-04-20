
import React from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Pages/Home";
import Website from "./components/Pages/Website";
import Appdevelopmet from "./components/Pages/Appdevelopment";
import DigitalMarketing from "./components/Pages/DigitalMarketing";
import Branding_Designing from "./components/Pages/Branding_Designing";
import SocialMediaManagement from "./components/Pages/SocialMediaManagement";
import BasicExample from "./components/Navbar/BasicExample";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="App">
     
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/website-development" element={<Website />} />
          <Route path="/app-development" element={<Appdevelopmet/>}/>
          <Route path="/digital-marketing" element={<DigitalMarketing/>}/>
          <Route path="/branding-designing" element={<Branding_Designing/>}/>
          <Route path="/social-media-management" element={<SocialMediaManagement/>}/>
        </Routes>
      </BrowserRouter>
   
    </div>
  );
}

export default App;
