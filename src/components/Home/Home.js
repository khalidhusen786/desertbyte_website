import React from "react";
import Service from "../Services/Service";
import About from "../About/About";
import Contact from "../Contact/Contact";
import "bootstrap/dist/css/bootstrap.min.css";
import background_home from '../../assets/header/background_home.mp4'
import CustomHeader from "../CustomHeader/CustomHeader";


const Home=()=>{
    return(
        <>
       <CustomHeader
backgroundSource={background_home}
headingText="Take Your Business To The Next Level We Realize What You Want!"
subheadingText=""
/>
      <Service/>
      <About/>
      <Contact/>

        </>
    )
}

export default Home