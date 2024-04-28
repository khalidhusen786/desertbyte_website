import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import custome_app from '../../assets/mobile_app/custome_app.png'
import app_uiux from '../../assets/mobile_app/app_uiux.png'
import app_native from '../../assets/mobile_app/app_native.png'
import app_ecommerce from '../../assets/mobile_app/app_ecommerce.png'
import app_maintenance from '../../assets/mobile_app/app_maintenance.png'
import background_main from '../../assets/header/background_main.png'
import sub_image from '../../assets/header/sub_img1.png'
import sub_image4 from '../../assets/header/sub_img4.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp,faGooglePlay} from '@fortawesome/free-brands-svg-icons';
import { faThumbsUp,faUsers,faBarcode } from '@fortawesome/free-solid-svg-icons';
import { Fade } from "react-awesome-reveal";
import { TypeAnimation } from "react-type-animation";
import { HashLink } from "react-router-hash-link";
import CustomHeader from '../CustomHeader/CustomHeader';
import WhyNeed from './WhyNeed';
import ServiceSection from './ServiceSection';
import GetQuoteSection from './GetQuoteSection';
import { useTranslation } from 'react-i18next';

const AppServiceDetails=()=> {
  const { t } = useTranslation();
  return (
    <>
    {/* Header Section starts */}
 <CustomHeader
backgroundSource={background_main}
sub_image={sub_image4}
headingText={t('app.homeHeading')}
subheadingText ={t('app.subHeading')}
/>

{/* Header section ends here */}


{/* Services Provided in details starts here */}
<div className="py-5 service-5" style={{ background: "#f6e8d5" }}>
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4" style={{fontWeight:"bold"}}>{t('app_services.title')}</h2>
        </Fade>
        <div className="row justify-content-center">
          <ServiceSection
            imageSrc={custome_app}
            linkText={t('app_services.custom_app')}
          />
          <ServiceSection
            imageSrc={app_uiux}
            linkText={t('app_services.redesign_app')}
          />
          <ServiceSection
            imageSrc={app_ecommerce}
            linkText={t('app_services.ecommerce_app')}
          />
          <ServiceSection
            imageSrc={app_native}
            linkText={t('app_services.native_app')}
          />
          <ServiceSection
            imageSrc={app_maintenance}
            linkText={t('app_services.maintenance_app')}
          />
        </div>
      </div>
    </div>

    {/* Services sectiomn ends here */}


    {/* get a quote section */}

    <GetQuoteSection/>


    {/* Get a quote section ends here */}


{/* Why need this service starts here */}
<div className="py-5 service-5" style={{background:"#f6e8d5"}}>
      <div className="container">
        <h2 className="text-center mb-4" style={{fontWeight:"bold"}}>{t('whyneed_app.title')}</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faThumbsUp}
            backgroundColor="#ffffff"
            heading={t('whyneed_app.brand_loyalty')}
          />
          <WhyNeed
            icon={faUsers}
            backgroundColor="#7dc456"
            heading={t('whyneed_app.customer')}
          />
          <WhyNeed
            icon={faBarcode}
            backgroundColor="#ffffff"
            heading={t('whyneed_app.stream')}
          />
          <WhyNeed
            icon={faGooglePlay}
            backgroundColor="#7dc456"
            heading={t('whyneed_app.google')}
          />
        </div>
      </div>
    </div>
{/* Why you need this sevice ends here */}
</>

);
}

export default AppServiceDetails;
