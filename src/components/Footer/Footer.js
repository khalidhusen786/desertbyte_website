import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faTwitter, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { Fade } from "react-awesome-reveal";

const Footer=()=>{
    return(
<footer className=" text-white pt-5 pb-4" style={{background:"#001f3d"}}>
  <div className="container text-center text-md-left">
    <div className="row text-center text-md-left">
      <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">DesertByte IT Solution</h5>
        <p>Let’s Work Together!
Get a Quote and Let’s talk
Give us a bit of detail on your project and let us help!
.</p>
      </div>
      <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Useful Links</h5>
        <p>
          <a href="#home" className="text-white" style={{ textDecoration: "none" }}>Home</a>
        </p>
        <p>
          <a href="#about" className="text-white" style={{ textDecoration: "none" }}>About</a>
        </p>
        <p>
          <a href="#services" className="text-white" style={{ textDecoration: "none" }}>Services</a>
        </p>
        <p>
          <a href="#contact" className="text-white" style={{ textDecoration: "none" }}>Contact</a>
        </p>
      </div>
      <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Contact</h5>
        <p>
  <FontAwesomeIcon icon={faHome} style={{ marginRight: '0.5em' }} />
  Alkhairiyat Doha Qatar
</p>
<p>
  <FontAwesomeIcon icon={faEnvelope} style={{ marginRight: '0.5em' }} />
  admin@desertbyte.qa
</p>
<p>
  <FontAwesomeIcon icon={faPhone} style={{ marginRight: '0.5em' }} />
  +974-1234567899809
</p>

      </div>
      <hr className="mb-4" />

      <div className="row align-items-center">
  <div className="col-md-7 col-lg-8">
    <p>
      Copyright ©2024 All rights reserved by : 
      <a href="#" style={{ textDecoration: "none" }}>
        <strong className="text-warning"> Desertbyte IT Solution</strong>
      </a>
    </p>
  </div>
  <div className="col-md-5 col-lg-4">
    <div className="text-center text-md-right">
    <Fade direction="up" triggerOnce={true} duration={1500}>
      <ul className="list-unstyled list-inline">
        <li className="list-inline-item">
          <a href="https://www.facebook.com/share/UhJA9WiExnAhHAHk/?mibextid=qi2Omg" target="_blank" rel="noopener noreferrer"  className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>
            <FontAwesomeIcon icon={faFacebook} />
          </a>
        </li>
        <li className="list-inline-item">
          <a href="#" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>
            <FontAwesomeIcon icon={faTwitter} />
          </a>
        </li>
        <li className="list-inline-item">
          <a href="https://www.instagram.com/desertbyteqa?igsh=MXQ0eTJxeGk3NmN3Zw==" target="_blank" rel="noopener noreferrer" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>
            <FontAwesomeIcon icon={faInstagram} />
          </a>
        </li>
        <li className="list-inline-item">
          <a href="#" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
        </li>
      </ul>
      </Fade>
    </div>
  </div>
</div>



    </div>
  </div>

</footer>

    )
}

export default Footer