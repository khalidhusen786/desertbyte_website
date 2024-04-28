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
import { useTranslation } from 'react-i18next';

const WebsiteServiceDetails=()=>{
  const { t } = useTranslation();
  
    return (
        <>
        {/* Header section starts here */}
        <CustomHeader
      backgroundSource={background_main}
      sub_image={sub_website}
    headingText={t('website.homeHeading')}
    subheadingText ={t('website.subHeading')}
    />
    {/* Header section ends here */}

{/* Details services section starts gere */}
<div className="py-5 service-5" style={{ background: "#f6e8d5" }}>
        <div className="container">
          <Fade direction="down" triggerOnce={true} duration={1500}>
            <h2 className="text-center mb-4 text-dark" style={{fontWeight:"bold"}}>{t('web_services.title')}</h2>
          </Fade>
          <div className="row justify-content-center">
            <ServiceSection
              imageSrc={web1}
              linkText={t('web_services.new_web')}
            />
            <ServiceSection
              imageSrc={webredesign}
              linkText={t('web_services.redesign_web')}
            />
            <ServiceSection
              imageSrc={webecommerce}
              linkText={t('web_services.ecommerce_web')}
            />
            <ServiceSection
              imageSrc={webcustom}
              linkText={t('web_services.custome_web')}
            />
            <ServiceSection
              imageSrc={webmaintance}
              linkText={t('web_services.maintenance_web')}
            />
            <ServiceSection
              imageSrc={weblanding}
              linkText={t('web_services.landing_web')}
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
        <h2 className="text-center mb-4" style={{fontWeight:"bold"}}>{t('whyneed_web.title')}</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faBriefcase}
            backgroundColor="#ffffff"
            heading={t('whyneed_web.look_professional')}
          />
          <WhyNeed
            icon={faPeopleGroup}
            backgroundColor="#7dc456"
            heading={t('whyneed_web.customer')}
          />
          <WhyNeed
            icon={faHandshake}
            backgroundColor="#ffffff"
            heading={t('whyneed_web.trust')}
          />
          <WhyNeed
            icon={faGoogle}
            backgroundColor="#7dc456"
            heading={t('whyneed_web.google')}
          />
        </div>
      </div>
    </div>
    {/* Why we need this services ends here */}
    </>
    );

}

export default WebsiteServiceDetails