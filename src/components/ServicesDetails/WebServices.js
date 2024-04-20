import React from "react";
import web1 from "../../assets/web1.png";
import webredesign from '../../assets/webredesign.png'
import webecommerce from '../../assets/webecommerce.png'
import webcustom from '../../assets/webcustom.png'
import webmaintance from '../../assets/webmaintance.png'
import weblanding from '../../assets/weblanding.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { Fade } from "react-awesome-reveal";
import { HashLink } from "react-router-hash-link";
const WebServices = () => {
  return (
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
              <a href="javascript:void(0)" className="linking">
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
        <HashLink to="/home#contact"><button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}>Get a Quote</button></HashLink>
        <a href="tel:+123456789"> <button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}>Call Us</button></a>
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer"><button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}><FontAwesomeIcon icon={faWhatsapp} /> WhatsApp</button></a>
        </div>
        </div>
        </Fade>
    </div>
</div>

</div>

  );
};

export default WebServices;
