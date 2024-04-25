import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import background_main from '../../assets/header/background_main.png'
import digital_sub from '../../assets/header/sub_img1.png'
import google_ads from '../../assets/digital_marketing/google_ads.png'
import shooping_ads from '../../assets/digital_marketing/shooping_ads.png'
import display_ads from '../../assets/digital_marketing/display_ads.png'
import instagram_ads2 from '../../assets/digital_marketing/instagram_ads2.png'
import facebook_ads from '../../assets/digital_marketing/facebook_ads.png'
import seo from '../../assets/digital_marketing/seo.png'
import { faEye, faBullseye, faHandshake, faChartLine } from '@fortawesome/free-solid-svg-icons';
import { Fade } from "react-awesome-reveal";
import CustomHeader from '../CustomHeader/CustomHeader';
import WhyNeed from './WhyNeed';
import GetQuoteSection from './GetQuoteSection';
import ServiceSection from './ServiceSection';

const DigitalMarketingServiceDetail=()=> {
  return (
    <>
    {/* Header Section starts here */}
    <CustomHeader
backgroundSource={background_main}
sub_image={digital_sub}
headingText="Improve Your Digital Marketing With Our Solutions, Making Your Online Presence Stronger."
subheadingText ="At Desertbyte, we excel in revolutionizing digital marketing strategies that redefine audience engagement. Let our expertise transform your marketing vision into reality."
/>
{/* Header section nds here */}


{/* details services section start here */}
<div className="bg-light py-5 service-5" style={{ background: "#f6e8d5" }}>
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4">Our Digital Marketing Solutions</h2>
        </Fade>
        <div className="row justify-content-center">
          <ServiceSection
            imageSrc={google_ads}
            linkText="Google Search Advertising"
          />
          <ServiceSection
            imageSrc={shooping_ads}
            linkText="Shopping Ads"
          />
          <ServiceSection
            imageSrc={display_ads}
            linkText="Display Advertising"
          />
          <ServiceSection
            imageSrc={instagram_ads2}
            linkText="Instagram Advertising"
          />
          <ServiceSection
            imageSrc={facebook_ads}
            linkText="Facebook Advertising"
          />
          <ServiceSection
            imageSrc={seo}
            linkText="Search Engine Optimization (SEO)"
          />
        </div>
      </div>
    </div>
{/* Services details section ends here */}
    {/* Get a Quote Section starts here */}

  <GetQuoteSection/>

  {/* Get a quote section ends here */}


{/*  why we need this services the section starts here */}
<div className="py-5 service-5" style={{background:"#f6e8d5"}}>
      <div className="container">
        <h2 className="text-center mb-4">Why You Need Digital Marketing</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faEye}
            backgroundColor="#ffffff"
            heading="Increase Online Visibility"
          />
          <WhyNeed
            icon={faBullseye}
            backgroundColor="#7dc456"
            heading="Reach Targeted Audiences"
          />
          <WhyNeed
            icon={faHandshake}
            backgroundColor="#ffffff"
            heading="Reach Targeted Audiences"
          />
          <WhyNeed
            icon={faChartLine}
            backgroundColor="#7dc456"
            heading="Track and Measure Performance"
          />
        </div>
      </div>
    </div>
{/*  why need this services  ends here */}
</>

);
}

export default DigitalMarketingServiceDetail;
