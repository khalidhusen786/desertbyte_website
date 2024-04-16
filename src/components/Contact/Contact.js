import React from "react";
import './Contact.css'
import 'bootstrap/dist/css/bootstrap.min.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faInstagram, faLinkedinIn, faWhatsapp } from '@fortawesome/free-brands-svg-icons';


const Contact=()=>{
    return(
        <div className="contact3 py-5">
      <div className="row">
        <div className="conatct_container">
          <div className="row">
            <div className="col-lg-6">
              <div className="card-shadow">
              <iframe src="https://www.google.com/maps/d/embed?mid=19SyI43p5VQvewk5s6DxMA-GPQvA&hl=en_US&ehbc=2E312F" width="560" height="470"></iframe>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="contact-box ml-3">
                <h1 className="font-weight-light mt-2">Quick Contact</h1>
                <form className="mt-4">
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="form-group mt-2">
                        <input className="form-control" type="text" placeholder="Name" />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form-group mt-2">
                        <input className="form-control" type="email" placeholder="Email Address" />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form-group mt-2">
                        <input className="form-control" type="text" placeholder="Phone" />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form-group mt-2">
                        <textarea className="form-control" rows="3" placeholder="Message"></textarea>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <button type="submit" className="btn btn-danger-gradiant mt-3 text-white border-0 px-3 py-2"><span> SUBMIT</span></button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="card mt-4 border-0 mb-4" style={{background:"none", boxShadow:"none"}}>
                <div className="row">
                  <div className="col-lg-4 col-md-4">
                    <div className="card-body d-flex align-items-center c-detail pl-0">
                      <div className="mr-3 align-self-center">
                        <img src="https://www.wrappixel.com/demos/ui-kit/wrapkit/assets/images/contact/icon1.png" alt="Address" style={{width:"40px", height:"40px"}} />
                      </div>
                      <div className="">
                        <h6 className="font-weight-medium">Address</h6>
                        <p className="">601 Sherwood Ave.
                          <br /> San Bernandino</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4">
                    <div className="card-body d-flex align-items-center c-detail">
                      <div className="mr-3 align-self-center">
                        <img src="https://www.wrappixel.com/demos/ui-kit/wrapkit/assets/images/contact/icon2.png" alt="Phone" style={{width:"40px", height:"40px"}} />
                      </div>
                      <div className="">
                        <h6 className="font-weight-medium">Phone</h6>
    
                        <p className="">251 546 9442
                          <br /> 630 446 8851</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-4">
                    <div className="card-body d-flex align-items-center c-detail">
                      <div className="mr-3 align-self-center">
                        <img src="https://www.wrappixel.com/demos/ui-kit/wrapkit/assets/images/contact/icon3.png" alt="Email" style={{width:"40px", height:"40px"}} />
                      </div>
                      <div className="">
                        <h6 className="font-weight-medium">Email</h6>
                        <p className="">
                          info@wrappixel.com
                          <br /> 123@wrappixel.com
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    <div className="social-btns">
      <button className="btn facebook" style={{ backgroundColor: '#1877F2', color:"white" }}><FontAwesomeIcon icon={faFacebookF} /></button>
      <button className="btn instagram" style={{ backgroundColor:"#f2849c" , color:"white" }}><FontAwesomeIcon icon={faInstagram} /></button>
      <button className="btn linkedin" style={{ backgroundColor: '#1DA1F2' , color:"white"}}><FontAwesomeIcon icon={faLinkedinIn} /></button>
      <button className="btn whatsapp" style={{ backgroundColor: '#25d366' , color:"white"}}><FontAwesomeIcon icon={faWhatsapp} /></button>
      </div>
    </div>
    )
}

export default Contact