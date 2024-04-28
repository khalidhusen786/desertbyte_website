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
import { useTranslation } from 'react-i18next';

const BrandingDesigningServiceDetails=()=> {
  const { t } = useTranslation();
  return (
/* Header Section starts here */
    <>
    <CustomHeader
backgroundSource={background_branding}
// sub_image={digital_sub}
headingText={t('branding.homeHeading')}
subheadingText ={t('branding.subHeading')}
/>
{/* Header section ends here */}

{/* Details sevices section starts here */}
<div className="py-5 service-5" style={{background:"#f6e8d5"}}>
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4" style={{fontWeight:"bold"}}>{t('branding_services.title')}</h2>
        </Fade>
        <div className="row justify-content-center">
          <ServiceSection
            imageSrc={logo_design}
            linkText={t('branding_services.logo')}
          />
          <ServiceSection
            imageSrc={business_card}
            linkText={t('branding_services.business_card')}
          />
          <ServiceSection
            imageSrc={graphic_design}
            linkText={t('branding_services.graphic')}
          />
          <ServiceSection
            imageSrc={packeging_design}
            linkText={t('branding_services.packaging')}
          />
          <ServiceSection
            imageSrc={print_design}
            linkText={t('branding_services.print')}
          />
          <ServiceSection
            imageSrc={brand_consulting}
            linkText={t('branding_services.consulting')}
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
        <h2 className="text-center mb-4" style={{fontWeight:"bold"}}>{t('whyneed_branding.title')}</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faStar}
            backgroundColor="#ffffff"
            heading={t('whyneed_branding.stand')}
          />
          <WhyNeed
            icon={faShieldAlt}
            backgroundColor="#7dc456"
            heading={t('whyneed_branding.trust')}
          />
          <WhyNeed
            icon={faLightbulb}
            backgroundColor="#ffffff"
            heading={t('whyneed_branding.boost')}
          />
          <WhyNeed
            icon={faMoneyBillWave}
            backgroundColor="#7dc456"
            heading={t('whyneed_branding.sales')}
          />
        </div>
      </div>
    </div>

    {/* Why we need this services ends here */}
</>

);
}

export default BrandingDesigningServiceDetails;
