import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Fade } from "react-awesome-reveal";
function WhyNeed ({ icon, backgroundColor, heading, linkText }) {
    return (
      <div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center">
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: "0px", backgroundColor: backgroundColor }}>
            <div style={{ textAlign: 'center' }}>
              <FontAwesomeIcon icon={icon} size="5x" style={{ marginBottom: '10px', color: backgroundColor === "#7dc456" ? "white" : "inherit" }} />
              <div className="card-body">
                <h6 className="font-weight-medium">
                  <a href="javascript:void(0)" className="linking" style={{ color: backgroundColor === "#7dc456" ? "white" : "inherit" }}>
                    {heading}
                  </a>
                </h6>
              </div>
            </div>
          </div>
        </Fade>
      </div>
    );
  }


  export default WhyNeed