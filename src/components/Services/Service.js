import React from "react";
import './Service.css'
import { TypeAnimation } from "react-type-animation";
import { Fade } from "react-awesome-reveal";
import { Link } from 'react-router-dom';

const Service = () => {
  return (
    <div className="bg-light py-5 service-5" id="services">
      <div className="container">
      <Fade direction="down" triggerOnce={true} duration={1500}>
      <h2 className="text-center mb-4">Our Services</h2>
      </Fade>
      
        <div className="row">
        
          <div className="col-md-4 wrap-service5-box" >
          
            <div className="card card-shadow border-0 mb-4">
            <Fade direction="up" triggerOnce={true} duration={1500}>
              <div className="card-body d-flex">
                <div className="mr-4 mb-2 text-success-gradiant icon-size">W</div>
                
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Website Design & Development</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our services.</p>
                  <Link to="/website-development" className="btn btn-success-gradiant btn-md border-0 text-white" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
  <span>View Details</span>
</Link>
                </div>
                
              </div>
              </Fade>
            </div>
           
          </div>
          
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
            
              <div className="card-body d-flex">
              <Fade direction="up" triggerOnce={true} duration={1500}>
                <div className="mr-4 mb-2 text-success-gradiant icon-size">M</div>
               
                
                <div className="">
               
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Mobile App Development</a></h6>
   
                 
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
         
                  
                  <Link to="/app-development" className="btn btn-success-gradiant btn-md border-0 text-white" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
  <span>View Details</span>
</Link>
                 
                </div>
                </Fade>
              </div>
              
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
              <Fade direction="up" triggerOnce={true} duration={1500}>
                <div className="mr-4 mb-2 text-success-gradiant icon-size">D</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Digital Marketing</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  
                  <Link to="/digital-marketing" className="btn btn-success-gradiant btn-md border-0 text-white" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
  <span>View Details</span>
</Link>
                </div>
                </Fade>
              </div>
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
              <Fade direction="up" triggerOnce={true} duration={1500}>
                <div className="mr-4 mb-2 text-success-gradiant icon-size">B</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Branding & Designing
</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  <Link to="/branding-designing" className="btn btn-success-gradiant btn-md border-0 text-white" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
  <span>View Details</span>
</Link>
                </div>
                </Fade>
              </div>
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
              <Fade direction="up" triggerOnce={true} duration={1500}>
                <div className="mr-4 mb-2 text-success-gradiant icon-size">S</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Social Media Management</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  <Link to="/social-media-management" className="btn btn-success-gradiant btn-md border-0 text-white" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
  <span>View Details</span>
</Link>
                </div>
                </Fade>
              </div>
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
              <Fade direction="up" triggerOnce={true} duration={1500}>
                <div className="mr-4 mb-2 text-success-gradiant icon-size">S</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">100% Satisfaction</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  <a href="#" className="btn btn-success-gradiant btn-md border-0 text-white"><span>View Details</span></a>
                </div>
                </Fade>
              </div>
            </div>
          </div>
          {/* Add more columns as needed */}
        </div>
    
      </div>
    </div>
  );
}

export default Service;
