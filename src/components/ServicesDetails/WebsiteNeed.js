import React from "react";
import web1 from "../../assets/web1.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPeopleGroup } from '@fortawesome/free-solid-svg-icons';

const WebsiteNeed = () => {
  return (
    <div className="bg-light py-5 service-5">
      <div className="container">
        <h2 className="text-center mb-4">Why You Need a Website</h2>
    <div className="row justify-content-center">
    <div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center ">
    <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',margin:"0px" }}>
        <div style={{ textAlign: 'center' }}>
            <FontAwesomeIcon icon={faPeopleGroup} size="5x" style={{ marginBottom: '10px' }} />
            <div className="card-body">
                <h6 className="font-weight-medium">
                    <a href="javascript:void(0)" className="linking">
                        Look Professional
                    </a>
                </h6>
            </div>
        </div>
    </div>
</div>
<div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center ">
    <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',margin:"0px", backgroundColor:"#7dc456" }}>
        <div style={{ textAlign: 'center' }}>
            <FontAwesomeIcon icon={faPeopleGroup} size="5x" style={{ marginBottom: '10px' , color:"white"}} />
            <div className="card-body">
                <h6 className="font-weight-medium">
                    <a href="javascript:void(0)" className="linking" style={{color:"white"}}>
                        Look Professional
                    </a>
                </h6>
            </div>
        </div>
    </div>
</div>
<div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center ">
    <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',margin:"0px" }}>
        <div style={{ textAlign: 'center' }}>
            <FontAwesomeIcon icon={faPeopleGroup} size="5x" style={{ marginBottom: '10px' }} />
            <div className="card-body">
                <h6 className="font-weight-medium">
                    <a href="javascript:void(0)" className="linking">
                        Look Professional
                    </a>
                </h6>
            </div>
        </div>
    </div>
</div>


<div className="col-md-3 col-9 wrap-service5-box mb-4 d-flex justify-content-center ">
    <div className="card card-shadow border-0" style={{ width: '250px', height: '250px', borderRadius: '50%', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',margin:"0px", backgroundColor:"#7dc456" }}>
        <div style={{ textAlign: 'center' }}>
            <FontAwesomeIcon icon={faPeopleGroup} size="5x" style={{ marginBottom: '10px' , color:"white"}} />
            <div className="card-body">
                <h6 className="font-weight-medium">
                    <a href="javascript:void(0)" className="linking" style={{color:"white"}}>
                        Look Professional
                    </a>
                </h6>
            </div>
        </div>
    </div>
</div>



      
      {/* Add more columns as needed */}
    </div>
  </div>
</div>

  );
};

export default WebsiteNeed;
