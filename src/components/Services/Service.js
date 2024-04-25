import React from "react";
import './Service.css'
import { Fade } from "react-awesome-reveal";
import HomeServiceSection from "./HomeServiceSection";

const Service = () => {
  return (
    <div className=" py-5 service-5" id="services">
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4">Our Services</h2>
        </Fade>
        <div className="row">
          <HomeServiceSection
            icon="W"
            title="Website Design & Development"
            description="You can rely on our amazing features, support and also our customer services."
            linkTo="/website-development"
          />
          <HomeServiceSection
            icon="M"
            title="Mobile App Development"
            description="You can depend on our incredible features rundown and also our offerings."
            linkTo="/app-development"
          />
          <HomeServiceSection
            icon="D"
            title="Digital Marketing"
            description="You can count on our exceptional product range and top-notch customer support."
            linkTo="/digital-marketing"
          />
          <HomeServiceSection
            icon="B"
            title="Branding & Designing"
            description="You can trust our outstanding team and our unwavering commitment to excellence."
            linkTo="/branding-designing"
          />
          <HomeServiceSection
            icon="S"
            title="Social Media Management"
            description="We can assured our unparalleled quality and our steadfast dedication to your success."
            linkTo="/social-media-management"
          />
          <HomeServiceSection
            icon="S"
            title="100% Satisfaction"
            description="Go further, faster with our comprehensive features and unmatched expertise."
            linkTo="#"
          />
          {/* Add more ServiceSection components as needed */}
        </div>
      </div>
    </div>
  );
}

export default Service;
