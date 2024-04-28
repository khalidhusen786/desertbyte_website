import React from "react";
import backgroundImage from '../../assets/header/background_main.png'

const Page404NotFound=()=>{

    return(
        <section className="py-3 py-md-5 min-vh-100 d-flex justify-content-center align-items-center container-header" style={{backgroundImage:`url(${backgroundImage})`}}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="text-center">
              <h2 className="d-flex justify-content-center align-items-center gap-2 mb-4">
                <span className="display-1 fw-bold text-white">4</span>
                <i className="bi bi-exclamation-circle-fill text-white display-1 fw-bold ">0</i>
                <span className="display-1 fw-bold bsb-flip-h text-white">4</span>
              </h2>
              <h3 className="h2 mb-2 text-white">Oops! You're lost.</h3>
              <p className="mb-5 text-white">The page you are looking for was not found.</p>
              {/* <a className="btn bsb-btn-5xl btn-dark rounded-pill px-5 fs-6 m-0" href="#!" role="button">Back to Home</a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}

export default Page404NotFound