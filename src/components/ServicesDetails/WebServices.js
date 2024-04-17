import React from "react";
import web1 from "../../assets/web1.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
const WebServices = () => {
  return (
    <div className="bg-light py-5 service-5">
      <div className="container">
        <h2 className="text-center mb-4">Our Web Solutions</h2>
    <div className="row justify-content-center">
      <div className="col-md-3 col-9 wrap-service5-box mb-4 " >
        <div className="card card-shadow border-0" >
          <img src={web1} className="card-img-top" alt="Image" />
          <div className="card-body">
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              Brand New Websites
              </a>
            </h6>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
          <img src={web1} className="card-img-top" alt="Image" />
          <div className="card-body">
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              Website Redesign

              </a>
            </h6>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
          <img src={web1} className="card-img-top" alt="Image" />
          <div className="card-body">
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              eCommerce Websites - CMS
              </a>
            </h6>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
          <img src={web1} className="card-img-top" alt="Image" />
          <div className="card-body">
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              Custom Websites
              </a>
            </h6>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
          <img src={web1} className="card-img-top" alt="Image" />
          <div className="card-body">
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking">
              Website Maintenance
              </a>
            </h6>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-9 wrap-service5-box mb-4">
        <div className="card card-shadow border-0">
          <img src={web1} className="card-img-top" alt="Image" />
          <div className="card-body">
            <h6 className="font-weight-medium">
              <a href="javascript:void(0)" className="linking" style={{color:"#19b786"}}>
              Landing Web Pages
              </a>
            </h6>
          </div>
        </div>
      </div>
      {/* Add more columns as needed */}

    </div>
  </div>
  <div className="row justify-content-center " style={{ width: '100%',  background: '#2cdd9b', backgroundImage: 'linear-gradient(to right, #2cdd9b 0%, #1dc8cc 100%)', margin:"0" }}>
    <div className="col-md-6" style={{padding:"70px 0px"}}>
        <h1 className="text-center mb-4 text-white">Get a Quote</h1>
        <p className="text-center text-white mb-4">For further inquiries kindly call us 24/7</p>
        <div className="d-flex justify-content-center">
        <button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}>Get a Quote</button>
        <button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}>Call Us</button>
        <button className="btn btn-green text-dark mx-2" style={{background:"none", border:"1px solid white"}}><FontAwesomeIcon icon={faWhatsapp} /> WhatsApp</button>
        </div>
    </div>
</div>

</div>

  );
};

export default WebServices;
