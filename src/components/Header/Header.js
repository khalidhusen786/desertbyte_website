import React,{useState} from "react";
import "./Header.css";
import "bootstrap/dist/css/bootstrap.min.css";
import web_img from "../../assets/hero.png";
import header_video from "../../assets/headerbackground.mp4";
import { TypeAnimation } from "react-type-animation";
import { Fade } from "react-awesome-reveal";
import { HashLink } from 'react-router-hash-link';

function Header() {
  const [showForm, setShowForm] = useState(false);

  const toggleForm = () => {
    setShowForm(!showForm);
    console.log("hii")
  };
  return (
    <div className="container-header" id="home">
      <video autoPlay loop muted playsInline className="header-video">
        <source src={header_video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Navbar & Hero Start */}
      <div className="container-xxl position-relative p-0">
        <div className="container-xxl py-5  hero-header mb-5 mt-5">
          <div className="container my-5 py-5">
            <div className="row align-items-center g-5">
                
              <div className="col-lg-6 text-center text-lg-start">
              <Fade direction="down" triggerOnce={true} duration={1500}>
                <h4 className="display-3 text-dark animate__animated animate__slideInLeft header-heading" style={{fontWeight:"bold"}}>
                  <TypeAnimation
                    sequence={[
                      "Webiste Development",
                      1000,
                      "App Development",
                      1000,
                      "Digital Marketing",
                      1000,
                      "Branding & Designing",
                      1000,
                      "Social Media Management",
                      1000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                  />
                </h4>
                </Fade>
                <Fade direction="down" triggerOnce={true} duration={1500}>
                <h6
                  className="text-white animate__animated animate__slideInLeft mb-4 pb-2"
                  style={{ textAlign: "justify" }}
                >
                   Transforming pixels into profits, one click at a time.
                </h6>
                </Fade>
                
                <Fade direction="up" triggerOnce={true} duration={1500}>
                <div>
                <HashLink to="/home#contact"><button className="btn btn-green text-white mx-0">
                  Get a Quote
                </button>
                </HashLink>
                
               
    
                <a href="tel:+123456789"><button className="btn btn-green text-white mx-4">
                  call us : +97412345678
                </button>
                </a>
                </div>
                </Fade>
              </div>
           

              <div className="col-lg-6 text-center text-lg-end overflow-hidden">
              <Fade direction="right" triggerOnce={true} duration={1500}>
                <img className="img-fluid" src={web_img} alt="" />
                </Fade>
              </div>
            </div>
          </div>
        </div>
      </div>
    
    {showForm && (
      <div className="quote_form" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' , background:"white"}}>
      <div className="quote-form" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' , background:"white"}}>
        {/* Your form fields here */}
        <input type="text" placeholder="Name" />
        <input type="text" placeholder="Company Name" />
        <input type="tel" placeholder="Phone Number" />
        <input type="email" placeholder="Email" />
        <textarea placeholder="Message"></textarea>
        {/* Close button */}
        <button className="close-btn" onClick={toggleForm}>
          &times;
        </button>
      </div>
      </div>
    )
}
    </div>
   
  );
}

export default Header;
