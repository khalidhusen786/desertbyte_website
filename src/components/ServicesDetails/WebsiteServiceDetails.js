import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import background_main from '../../assets/header/background_main.png'
import sub_website from '../../assets/header/sub_website.png'
import CustomHeader from '../CustomHeader/CustomHeader';
import ServiceSection from './ServiceSection';
import web1 from "../../assets/website/web1.png";
import webredesign from '../../assets/website/webredesign.png'
import webecommerce from '../../assets/website/webecommerce.png'
import webcustom from '../../assets/website/webcustom.png'
import webmaintance from '../../assets/website/webmaintance.png'
import weblanding from '../../assets/website/weblanding.png'
import { Fade } from "react-awesome-reveal";
import { faPeopleGroup,faHandshake,faBriefcase } from '@fortawesome/free-solid-svg-icons';
import {faGoogle } from '@fortawesome/free-brands-svg-icons';
import WhyNeed from "./WhyNeed";
import GetQuoteSection from "./GetQuoteSection";

const WebsiteServiceDetails=()=>{
    return (
        <>
        {/* Header section starts here */}
        <CustomHeader
      backgroundSource={background_main}
      sub_image={sub_website}
    headingText="Boost Your Business's Online Visibility With Our Expert Web Service."
    subheadingText ="Desertbyte Crafts Captivating Websites for Qatar Clients, Prioritizing User-Friendliness and Reliability. Elevate Your Online Presence With Our Innovative Solutions Today."
    />
    {/* Header section ends here */}

{/* Details services section starts gere */}
<div className="py-5 service-5" style={{ background: "#f6e8d5" }}>
        <div className="container">
          <Fade direction="down" triggerOnce={true} duration={1500}>
            <h2 className="text-center mb-4 text-dark">Our Web Solutions</h2>
          </Fade>
          <div className="row justify-content-center">
            <ServiceSection
              imageSrc={web1}
              linkText="Brand New Websites"
            />
            <ServiceSection
              imageSrc={webredesign}
              linkText="Website Redesign"
            />
            <ServiceSection
              imageSrc={webecommerce}
              linkText="eCommerce Websites - CMS"
            />
            <ServiceSection
              imageSrc={webcustom}
              linkText="Custom Websites"
            />
            <ServiceSection
              imageSrc={webmaintance}
              linkText="Website Maintenance"
            />
            <ServiceSection
              imageSrc={weblanding}
              linkText="Landing Web Pages"
            />
          </div>
        </div>
      </div>
      {/* Details services section ends here */}

      {/* Get a quote section starts here */}

      <GetQuoteSection/>
{/* Get a quote section ends gere */}
{/* Why we need this services starts here */}
      <div className="py-5 service-5" style={{background:"#f6e8d5"}}>
      <div className="container">
        <h2 className="text-center mb-4">Why You Need an Website</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faBriefcase}
            backgroundColor="#ffffff"
            heading="Look Professional"
          />
          <WhyNeed
            icon={faPeopleGroup}
            backgroundColor="#7dc456"
            heading="Reach More Customers"
          />
          <WhyNeed
            icon={faHandshake}
            backgroundColor="#ffffff"
            heading="Trust & Good Impression"
          />
          <WhyNeed
            icon={faGoogle}
            backgroundColor="#7dc456"
            heading="Be on Google"
          />
        </div>
      </div>
    </div>
    {/* Why we need this services ends here */}
    </>
    );

}

export default WebsiteServiceDetails