import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import background_main from '../../assets/header/background_main.png'
import page_management from '../../assets/social_media/page_management.png'
import sub_social from '../../assets/header/sub_social.png'
import content_writing from '../../assets/social_media/content_writing.png'
import photo_shoot from '../../assets/social_media/photo_shoot.png'
import professional_design from '../../assets/social_media/professional_design.png'
import performence_reporting from '../../assets/social_media/performence_reporting.png'
import social_media_kpis from '../../assets/social_media/social_media_kpis.png'
import { faEye, faComments, faShareAlt, faChartBar } from '@fortawesome/free-solid-svg-icons';
import { Fade } from "react-awesome-reveal";
import CustomHeader from '../CustomHeader/CustomHeader';
import ServiceSection from './ServiceSection';
import WhyNeed from './WhyNeed';
import GetQuoteSection from './GetQuoteSection';

const SocialMediaServiceDetails=()=> {
  return (
    <>
    {/* Header Section starts here */}
    <CustomHeader
backgroundSource={background_main}
sub_image={sub_social}
headingText="Enhance Social Media with Our Solutions, Attracts Cutomers and Boosts Sales Effortlessly."
subheadingText ="At Desertbyte, we specialize in crafting dynamic apps that redefine user experience. Let us turn your app dreams into digital reality and propel your business forward."
/>
{/* Header Section ends here */}

{/* details services sections starts here */}
<div className="py-5 service-5" style={{background:"#f6e8d5"}}>
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4">Our Social Media Management Solutions</h2>
        </Fade>
        <div className="row justify-content-center">
          <ServiceSection
            imageSrc={page_management}
            linkText="Pages Management"
          />
          <ServiceSection
            imageSrc={content_writing}
            linkText="Content Writing"
          />
          <ServiceSection
            imageSrc={photo_shoot}
            linkText="Video & Photo shoot"
          />
          <ServiceSection
            imageSrc={professional_design}
            linkText="Professional Design"
          />
          <ServiceSection
            imageSrc={performence_reporting}
            linkText="Performance Reporting"
          />
          <ServiceSection
            imageSrc={social_media_kpis}
            linkText="Social Media Goals & KPIs"
          />
        </div>
      </div>
</div> 
{/* Details service section ends here */}

{/* Get a quote section starts here */}
<GetQuoteSection/>
{/* Get a quote section ends here */}


{/*  why we need this services  section starts here */}
<div className="py-5 service-5" style={{background:"#f6e8d5"}}>
      <div className="container">
        <h2 className="text-center mb-4">Why You Need Social Media Management</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faEye}
            backgroundColor="#ffffff"
            heading="Enhanced Brand Visibility"
          />
          <WhyNeed
            icon={faComments}
            backgroundColor="#7dc456"
            heading="Improved Customer Engagement"
          />
          <WhyNeed
            icon={faShareAlt}
            backgroundColor="#ffffff"
            heading="Effective Content Distribution"
          />
          <WhyNeed
            icon={faChartBar}
            backgroundColor="#7dc456"
            heading="Data-Driven Insights"
          />
        </div>
      </div>
    </div>
{/*  why need this services section ends here */}
</>

);
}

export default SocialMediaServiceDetails;
