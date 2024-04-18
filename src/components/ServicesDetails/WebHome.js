import React from 'react';
import './WebHome.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import web_img from '../../assets/webhome.png'
import header_video from '../../assets/headerbackground.mp4'
import { TypeAnimation } from 'react-type-animation';
import { Fade } from "react-awesome-reveal";

const WebHome=()=> {
  return (
    <div className="container-header">
    <video autoPlay loop muted playsInline className="header-video">
   <source src={header_video} type="video/mp4" />
   Your browser does not support the video tag.
 </video>
 {/* Navbar & Hero Start */}
 <div className="container-xxl position-relative p-0">
 

   <div className="container-xxl py-5  hero-header mb-5 mt-5">
     <div className="container my-5 py-5">
       <div className="row align-items-center g-5">
         <div className="col-lg-6 text-center text-lg-start">
         <Fade direction="down" triggerOnce={true} duration={1500}>
         <h4 className="display-3 text-dark animate__animated animate__slideInLeft header-heading">
         <TypeAnimation sequence={["Brand New Websites",1000,'Website Redesign',1000,'E-Commerce Websites - CMS',1000 ,'Custom Websites',1000,'Website Maintenance',1000,'Landing Web Pages',1000]}
                wrapper='span'
                speed={50}
                repeat={Infinity}
                />
         </h4>
         </Fade>
         <Fade direction="down" triggerOnce={true} duration={1500}>
           <p className="text-white animate__animated animate__slideInLeft mb-4 pb-2" style={{textAlign:"justify"}}>We’re a full-service web design company dedicated to develop customized and responsive web development solutions that are user-friendly, and reliable. The websites we design are highly engaging and ensure a good user experience.

We at Desertbyte technology provide creative design solutions and services for clients across Qatar.</p>
</Fade>

<Fade direction="up" triggerOnce={true} duration={1500}>
                <div>
                <a href="mailto:khalidhusen000@gmail.com" target="_blank"><button className="btn btn-green text-white mx-0">
                  Get a Quote
                </button>
                </a>
                
               
    
                <a href="tel:+123456789"><button className="btn btn-green text-white mx-4">
                  call us : +97412345678
                </button>
                </a>
                </div>
                </Fade>

         </div>
         <div className="col-lg-6 text-center text-lg-end overflow-hidden">
         <Fade direction="right" triggerOnce={true} duration={1500}>
           <img className="img-fluid" src={web_img} alt="" />
           </Fade>
         </div>
       </div>
     </div>
   </div>
 </div>
</div>
);
}

export default WebHome;
