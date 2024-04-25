import React from "react";
import { Fade } from "react-awesome-reveal";
import { HashLink } from "react-router-hash-link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const GetQuoteSection = () => {
  return (
    <div className="row justify-content-center" style={{ width: '100%', background: '#001f3d', margin: "0" }}>
      <div className="col-md-6" style={{ padding: "70px 0px" }}>
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <div>
            <h1 className="text-center mb-4 text-white">Get a Quote</h1>
            <p className="text-center text-white mb-4">For further inquiries kindly call us 24/7</p>
            <div className="d-flex justify-content-center">
              <HashLink to="/home#contact"><button className="btn btn-green mx-2">Get a Quote</button></HashLink>
              <a href="tel:+123456789"> <button className="btn btn-green mx-2">Call Us</button></a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer"><button className="btn btn-green mx-2"><FontAwesomeIcon icon={faWhatsapp} /> WhatsApp</button></a>
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
};

export default GetQuoteSection;
