import React from 'react';
import './WebHome.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import web_img from '../../assets/hero.png'
import BasicExample from '../Navbar/BasicExample';

function WebHome() {
  return (
    <div className="container-web">
      {/* Navbar & Hero Start */}
      <div className="container-xxl position-relative p-0">
      

        <div className="container-xxl py-5  hero-header mb-5">
          <div className="container my-5 py-5">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 text-center text-lg-start">
              <h1 className="display-3 text-white animate__animated animate__slideInLeft">Website Development<br />Services & Solutions</h1>
                <p className="text-white animate__animated animate__slideInLeft mb-4 pb-2">We’re a full-service web design company dedicated to develop customized and responsive web development solutions that are user-friendly, and reliable. The websites we design are highly engaging and ensure a good user experience.

We at Desertbyte technology provide creative design solutions and services for clients across Qatar.</p>
<button className="btn btn-green text-white mx-4">Get a Quote</button>
<button className="btn btn-green text-white mx-4">call us : +97412345678</button>
              </div>
              <div className="col-lg-6 text-center text-lg-end overflow-hidden">
                <img className="img-fluid" src={web_img} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WebHome;
