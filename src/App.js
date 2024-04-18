
import React from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Pages/Home";
import Website from "./components/Pages/Website";
import AppServiceDetails from "./components/ServicesDetails/AppServiceDetail";
import Appdevelopmet from "./components/Pages/Appdevelopment";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/website-development" element={<Website />} />
          <Route path="/app-development" element={<Appdevelopmet/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
