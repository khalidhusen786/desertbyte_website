import React from "react";
import Service from "../Services/Service";
import About from "../About/About";
import Contact from "../Contact/Contact";
import "bootstrap/dist/css/bootstrap.min.css";
import background_home from '../../assets/header/background_home.mp4'
import CustomHeader from "../CustomHeader/CustomHeader";
import { useTranslation } from 'react-i18next';


const Home=()=>{
    const { t } = useTranslation();
    return(
        <>
       <CustomHeader
backgroundSource={background_home}
headingText={t('home.homeHeading')}
subheadingText=""
/>
      <Service/>
      <About/>
      <Contact/>

        </>
    )
}

export default Home