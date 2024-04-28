// CustomHeader.js
import React from 'react';
import './CustomHeader.css'
import { Fade } from "react-awesome-reveal";
import { HashLink } from 'react-router-hash-link';
import { useTranslation } from 'react-i18next';


function CustomHeader({ backgroundSource, headingText, subheadingText,sub_image }) {
  const { t } = useTranslation();
  return (
    <div className="container-header" style={{ backgroundImage: `url(${backgroundSource})` }}>
    {backgroundSource.endsWith('.mp4') ? (
      <video autoPlay loop muted playsInline className="header-video">
        <source src={backgroundSource} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    ) : null}
      <div className="container-xxl position-relative p-0">
        <div className="container-xxl py-5  hero-header mb-5 mt-5">
          <div className="container my-5 py-5">
            <div className="row align-items-center g-5 mt-5">
              <div className="col-lg-6 text-center text-lg-start">
                <Fade direction="down" triggerOnce={true} duration={1500}>
                <h1 className='header_heading'>{headingText}</h1>
                </Fade>
                <Fade direction="down" triggerOnce={true} duration={1500}>
                  <p className="text-white animate__animated animate__slideInLeft mb-4 mt-3 subheading-text" style={{ textAlign: "justify",fontSize:"1rem" }}>
                    {subheadingText}
                  </p>
                </Fade>
                <Fade direction="up" triggerOnce={true} duration={1500}>
                  <div>
                  <HashLink to="/home#contact"><button className="btn btn-green mx-0">{t("navbar.get_quote")}</button></HashLink>
                  <a href="tel:+97470165182"><button className="btn btn-green mx-4 my-2">
                  {t('home.call_us')}
                </button>
                </a>
                  </div>
                </Fade>
             
              </div>
              <div className="col-lg-6 text-center text-lg-end overflow-hidden">
         <Fade direction="right" triggerOnce={true} duration={1500}>
           <img className="img-fluid" src={sub_image} alt="" />
           </Fade>
         </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomHeader;
