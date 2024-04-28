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
import { useTranslation } from 'react-i18next';

const DigitalMarketingServiceDetail=()=> {
  const { t } = useTranslation();
  return (
    <>
    {/* Header Section starts here */}
    <CustomHeader
backgroundSource={background_main}
sub_image={digital_sub}
headingText={t('digital.homeHeading')}
subheadingText ={t('digital.subHeading')}
/>
{/* Header section nds here */}


{/* details services section start here */}
<div className="bg-light py-5 service-5" style={{ background: "#f6e8d5" }}>
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4" style={{fontWeight:"bold"}}>{t('digital_services.title')}</h2>
        </Fade>
        <div className="row justify-content-center">
          <ServiceSection
            imageSrc={google_ads}
            linkText={t('digital_services.google_ad')}
          />
          <ServiceSection
            imageSrc={shooping_ads}
            linkText={t('digital_services.shopping_ad')}
          />
          <ServiceSection
            imageSrc={display_ads}
            linkText={t('digital_services.display_ad')}
          />
          <ServiceSection
            imageSrc={instagram_ads2}
            linkText={t('digital_services.instagram_ad')}
          />
          <ServiceSection
            imageSrc={facebook_ads}
            linkText={t('digital_services.facebook_ad')}
          />
          <ServiceSection
            imageSrc={seo}
            linkText={t('digital_services.seo')}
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
        <h2 className="text-center mb-4" style={{fontWeight:"bold"}}>{t('whyneed_digital.title')}</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faEye}
            backgroundColor="#ffffff"
            heading={t('whyneed_digital.visibility')}
          />
          <WhyNeed
            icon={faBullseye}
            backgroundColor="#7dc456"
            heading={t('whyneed_digital.audience')}
          />
          <WhyNeed
            icon={faHandshake}
            backgroundColor="#ffffff"
            heading={t('whyneed_digital.brand')}
          />
          <WhyNeed
            icon={faChartLine}
            backgroundColor="#7dc456"
            heading={t('whyneed_digital.track')}
          />
        </div>
      </div>
    </div>
{/*  why need this services  ends here */}
</>

);
}

export default DigitalMarketingServiceDetail;
