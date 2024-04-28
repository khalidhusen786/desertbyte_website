import React from 'react';
import { Fade } from "react-awesome-reveal";

function ServiceSection({imageSrc, linkText }) {
  return (
    <div className="col-md-3 col-9 wrap-service5-box mb-4" >
      <div className="card card-shadow border-0" style={{background:"#001f3d"}}>
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <img src={imageSrc} className="card-img-top" alt="" />
        </Fade>
        <div className="card-body">
          <Fade direction="up" triggerOnce={true} duration={1500}>
            <h6 className="text-white" style={{fontWeight:"bold"}}>
                {linkText}
            </h6>
          </Fade>
        </div>
      </div>
    </div>
  );
}

export default ServiceSection