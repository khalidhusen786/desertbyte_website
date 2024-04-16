import React from "react";
import './Service.css'

const Service = () => {
  return (
    <div className="bg-light py-5 service-5">
      <div className="container">
      <h2 className="text-center mb-4">Our Services</h2>
        <div className="row">
          <div className="col-md-4 wrap-service5-box" >
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
                <div className="mr-4 mb-2 text-success-gradiant icon-size">W</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Website Design & Development</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our services.</p>
                  <a href="#" className="btn btn-success-gradiant btn-md border-0 text-white"><span>View Details</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
                <div className="mr-4 mb-2 text-success-gradiant icon-size">M</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Mobile App Development</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  <a href="#" className="btn btn-success-gradiant btn-md border-0 text-white"><span>View Details</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
                <div className="mr-4 mb-2 text-success-gradiant icon-size">P</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Digital Marketing</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  <a href="#" className="btn btn-success-gradiant btn-md border-0 text-white"><span>View Details</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
                <div className="mr-4 mb-2 text-success-gradiant icon-size">P</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Branding & Designing
</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  <a href="#" className="btn btn-success-gradiant btn-md border-0 text-white"><span>View Details</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
                <div className="mr-4 mb-2 text-success-gradiant icon-size">P</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">Social Media Management</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  <a href="#" className="btn btn-success-gradiant btn-md border-0 text-white"><span>View Details</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4 wrap-service5-box">
            <div className="card card-shadow border-0 mb-4">
              <div className="card-body d-flex">
                <div className="mr-4 mb-2 text-success-gradiant icon-size">S</div>
                <div className="">
                  <h6 className="font-weight-medium"><a href="javascript:void(0)" className="linking">100% Satisfaction</a></h6>
                  <p className="mt-3">You can rely on our amazing features list and also our customer services.</p>
                  <a href="#" className="btn btn-success-gradiant btn-md border-0 text-white"><span>View Details</span></a>
                </div>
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
