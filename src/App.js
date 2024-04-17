import logo from './logo.svg';
import React,{useState,useEffect} from 'react'
import './App.css';
import Background from './components/Background/Background';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import BasicExample from './components/Navbar/BasicExample';
import Service from './components/Services/Service';
import Contact from './components/Contact/Contact';
import About from './components/About/About';
import Footer from './components/Footer/Footer';
import WebHome from './components/ServicesDetails/WebHome';
import WebServices from './components/ServicesDetails/WebServices';
import WebsiteNeed from './components/ServicesDetails/WebsiteNeed';

function App() {
  let heroData=[
    {
      text1:"Dive into", text2:"what you love"},
     { text1:"Indulge", text2:"your passion"},
     { text1:"Give in to", text2:"your passion"},
    ]
    const [heroCount, setHeroCount]=useState(2);
    const [playStatus, setPlayStatus]=useState(false);
    
    useEffect(()=>{
      setInterval(()=>{
        setHeroCount((count)=>{return count===2?0:count+1})
      },3000)
    },[])
  return (
    <div className="App">
      <Background playstatus={playStatus} heroCount={heroCount}/>
      {/* <Navbar/> */}
      <BasicExample/>

      <Hero 
      setPlayStatus={setPlayStatus}
      heroData={heroData[heroCount]}
      heroCount={heroCount}
      setHeroCount={setHeroCount}
      playStatus={playStatus}
      
      />
      <Service/>
      <About/>
      <Contact/>
      <Footer/>
      <WebHome/>
      <WebServices/>
      <WebsiteNeed/>
      
    </div>
  );
}

export default App;
