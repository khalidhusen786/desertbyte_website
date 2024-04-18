import React from 'react';
import './WebHome.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import web_img from '../../assets/hero.png'
import webredesign from '../../assets/webredesign.png'
import webecommerce from '../../assets/webecommerce.png'
import webcustom from '../../assets/webcustom.png'
import webmaintance from '../../assets/webmaintance.png'
import weblanding from '../../assets/weblanding.png'
import header_video from '../../assets/headerbackground.mp4'
import web1 from "../../assets/web1.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPeopleGroup,faHandshake,faBriefcase } from '@fortawesome/free-solid-svg-icons';
import {faGoogle } from '@fortawesome/free-brands-svg-icons';
import { Fade } from "react-awesome-reveal";
import { TypeAnimation } from "react-type-animation";

const AppServiceDetails=()=> {
  return (
    <>
    {/* app services home starts here */}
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

{/* appdevlopment home ends here */}

{/* app services list starts here */}
<div className="bg-light py-5 service-5">
      <div className="container">
      <Fade direction="down" triggerOnce={true} duration={1500}>
        <h2 className="text-center mb-4">Our Web Solutions</h2>
        </Fade>
    <div className="row justify-content-center">
      <div className="col-md-3 col-9 wrap-service5-box mb-4 " >
      
        <div className="card card-shadow border-0" >
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <img src={web1} className="card-img-top" alt="Image" />
          </Fade>
          <div className="card-body">
          <Fade direction="up" triggerOnce={true} duration={1500}>
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              Brand New Websites
              </a>
            </h6>
            </Fade>
            
          </div>
        </div>
        
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <img src={webredesign} className="card-img-top" alt="Image" />
          </Fade>
          <div className="card-body">
          <Fade direction="up" triggerOnce={true} duration={1500}>
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              Website Redesign

              </a>
            </h6>
            </Fade>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <img src={webecommerce} className="card-img-top" alt="Image" />
          </Fade>
          <div className="card-body">
          <Fade direction="up" triggerOnce={true} duration={1500}>
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              eCommerce Websites - CMS
              </a>
            </h6>
            </Fade>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <img src={webcustom} className="card-img-top" alt="Image" />
          </Fade>
          <div className="card-body">
          <Fade direction="up" triggerOnce={true} duration={1500}>
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              Custom Websites
              </a>
            </h6>
            </Fade>
          </div>
          
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <img src={webmaintance} className="card-img-top" alt="Image" />
          </Fade>
          <div className="card-body">
          <Fade direction="up" triggerOnce={true} duration={1500}>
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              Website Maintenance
              </a>
            </h6>
            </Fade>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <img src={weblanding} className="card-img-top" alt="Image" />
          </Fade>
          <div className="card-body">
          <Fade direction="up" triggerOnce={true} duration={1500}>
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking" style={{color:"#19b786"}}>
              Landing Web Pages
              </a>
            </h6>
            </Fade>
          </div>
        </div>
      </div>
      {/* Add more columns as needed */}

    </div>
  </div>
  <div className="row justify-content-center " style={{ width: '100%',  background: '#2cdd9b', backgroundImage: 'linear-gradient(to right, #2cdd9b 0%, #1dc8cc 100%)', margin:"0" }}>
    
    <div className="col-md-6" style={{padding:"70px 0px"}}>
    <Fade direction="up" triggerOnce={true} duration={1500}>
      <div>
        <h1 className="text-center mb-4 text-white">Get a Quote</h1>
        <p className="text-center text-white mb-4">For further inquiries kindly call us 24/7</p>
        <div className="d-flex justify-content-center">
        <a href="mailto:khalidhusen000@gmail.com" target="_blank"><button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}>Get a Quote</button></a>
        <a href="tel:+123456789"> <button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}>Call Us</button></a>
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer"><button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}><FontAwesomeIcon icon={faWhatsapp} /> WhatsApp</button></a>
        </div>
        </div>
        </Fade>
    </div>
</div>

</div> 
{/* app services lists end here */}

{/* app service why we need the section starts here */}
<div className="bg-light py-5 service-5">
      <div className="container">
        <h2 className="text-center mb-4">Why You Need a Website</h2>
    <div className="row justify-content-center">
    <div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center ">
    <Fade direction="up" triggerOnce={true} duration={1500}>
    <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',margin:"0px" }}>
        <div style={{ textAlign: 'center' }}>
            <FontAwesomeIcon icon={faBriefcase} size="5x" style={{ marginBottom: '10px' }} />
            <div className="card-body">
                <h6 className="font-weight-medium">
                    <a href="javascript:void(0)" className="linking">
                        Look Professional
                    </a>
                </h6>
            </div>
        </div>
    </div>
    </Fade>
</div>
<div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center ">
<Fade direction="up" triggerOnce={true} duration={1500}>
    <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',margin:"0px", backgroundColor:"#7dc456" }}>
        <div style={{ textAlign: 'center' }}>
            <FontAwesomeIcon icon={faPeopleGroup} size="5x" style={{ marginBottom: '10px' , color:"white"}} />
            <div className="card-body">
                <h6 className="font-weight-medium">
                    <a href="javascript:void(0)" className="linking" style={{color:"white"}}>
                    Reach more Customers
                    </a>
                </h6>
            </div>
        </div>
    </div>
    </Fade>
</div>
<div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center ">
<Fade direction="up" triggerOnce={true} duration={1500}>
    <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',margin:"0px" }}>
        <div style={{ textAlign: 'center' }}>
            <FontAwesomeIcon icon={faHandshake} size="5x" style={{ marginBottom: '10px' }} />
            <div className="card-body">
                <h6 className="font-weight-medium">
                    <a href="javascript:void(0)" className="linking">
                    Trust & Good Impression
                    </a>
                </h6>
            </div>
        </div>
    </div>
    </Fade>
</div>


<div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center ">
<Fade direction="up" triggerOnce={true} duration={1500}>
    <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',margin:"0px", backgroundColor:"#7dc456" }}>
        <div style={{ textAlign: 'center' }}>
            <FontAwesomeIcon icon={faGoogle} size="5x" style={{ marginBottom: '10px' , color:"white"}} />
            <div className="card-body">
                <h6 className="font-weight-medium">
                    <a href="javascript:void(0)" className="linking" style={{color:"white"}}>
                    Be on Google
                    </a>
                </h6>
            </div>
        </div>
    </div>
    </Fade>
</div>



      
      {/* Add more columns as needed */}
    </div>
  </div>
</div>
{/* app service why need the app development ends here */}
</>

);
}

export default AppServiceDetails;
