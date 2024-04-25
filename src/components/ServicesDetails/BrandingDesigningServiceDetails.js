import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import background_branding from '../../assets/header/background_branding.png'
import logo_design from '../../assets/branding & design/logo_design.png'
import business_card from '../../assets/branding & design/business_card.png'
import graphic_design from '../../assets/branding & design/graphic_design.png'
import packeging_design from '../../assets/branding & design/packeging_design.png'
import print_design from '../../assets/branding & design/print_design.png'
import brand_consulting from '../../assets/branding & design/brand_consulting.png'
import { faStar, faShieldAlt, faLightbulb, faMoneyBillWave } from '@fortawesome/free-solid-svg-icons';
import { Fade } from "react-awesome-reveal";
import CustomHeader from '../CustomHeader/CustomHeader';
import WhyNeed from './WhyNeed';
import ServiceSection from './ServiceSection';
import GetQuoteSection from './GetQuoteSection';

const BrandingDesigningServiceDetails=()=> {
  return (
/* Header Section starts here */
    <>
    <CustomHeader
backgroundSource={background_branding}
// sub_image={digital_sub}
headingText="Enhance Your Design and Branding with Our Solutions, Create an Eye-Catching Brand Identity"
subheadingText ="At Desertbyte, we're pioneers in crafting compelling brand stories and striking designs that leave a lasting impact. Let our innovative approach elevate your brand presence and set you apart from the crowd.."
/>
{/* Header section ends here */}

{/* Details sevices section starts here */}
<div className="py-5 service-5" style={{background:"#f6e8d5"}}>
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4">Our Branding & Designing Solutions</h2>
        </Fade>
        <div className="row justify-content-center">
          <ServiceSection
            imageSrc={logo_design}
            linkText="Logo Design"
          />
          <ServiceSection
            imageSrc={business_card}
            linkText="Business Card Design"
          />
          <ServiceSection
            imageSrc={graphic_design}
            linkText="Graphic Design"
          />
          <ServiceSection
            imageSrc={packeging_design}
            linkText="Packaging Design"
          />
          <ServiceSection
            imageSrc={print_design}
            linkText="Print Design"
          />
          <ServiceSection
            imageSrc={brand_consulting}
            linkText="Brand Strategy Consulting"
          />
        </div>
      </div>
      </div>
{/* Details services section ends here */}
  
  {/* Get a quote section here */}
 <GetQuoteSection/>



{/*  why we need this services  the section starts here */}
<div className="py-5 service-5" style={{background:"#f6e8d5"}}>
      <div className="container">
        <h2 className="text-center mb-4">Why You Need Branding & Designing</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faStar}
            backgroundColor="#ffffff"
            heading="Stand Out"
          />
          <WhyNeed
            icon={faShieldAlt}
            backgroundColor="#7dc456"
            heading="Build Trust"
          />
          <WhyNeed
            icon={faLightbulb}
            backgroundColor="#ffffff"
            heading="Boost Recognition"
          />
          <WhyNeed
            icon={faMoneyBillWave}
            backgroundColor="#7dc456"
            heading="Increase Sales"
          />
        </div>
      </div>
    </div>

    {/* Why we need this services ends here */}
</>

);
}

export default BrandingDesigningServiceDetails;
