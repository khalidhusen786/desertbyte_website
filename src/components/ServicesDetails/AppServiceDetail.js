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

const AppServiceDetails=()=> {
  return (
    <>
    {/* Header Section starts */}
 <CustomHeader
backgroundSource={background_main}
sub_image={sub_image4}
headingText="Boost Your Online Presence with Mobile Apps, Aligning with the Preferences of Today's Users."
subheadingText ="At Desertbyte, we specialize in crafting dynamic apps that redefine user experience. Let us turn your app dreams into digital reality and propel your business forward."
/>

{/* Header section ends here */}


{/* Services Provided in details starts here */}
<div className="py-5 service-5" style={{ background: "#f6e8d5" }}>
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4">Our Mobile Apps Solutions</h2>
        </Fade>
        <div className="row justify-content-center">
          <ServiceSection
            imageSrc={custome_app}
            linkText="Custom App Development"
          />
          <ServiceSection
            imageSrc={app_uiux}
            linkText="App UI/UX Design"
          />
          <ServiceSection
            imageSrc={app_ecommerce}
            linkText="Ecommerce App Development"
          />
          <ServiceSection
            imageSrc={app_native}
            linkText="Native App Development"
          />
          <ServiceSection
            imageSrc={app_maintenance}
            linkText="App Maintenance & Support"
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
        <h2 className="text-center mb-4">Why You Need an App</h2>
        <div className="row justify-content-center">
          <WhyNeed
            icon={faThumbsUp}
            backgroundColor="#ffffff"
            heading="Brand Loyalty"
          />
          <WhyNeed
            icon={faUsers}
            backgroundColor="#7dc456"
            heading="Customer Engagement"
          />
          <WhyNeed
            icon={faBarcode}
            backgroundColor="#ffffff"
            heading="Streamline Operations"
          />
          <WhyNeed
            icon={faGooglePlay}
            backgroundColor="#7dc456"
            heading="Be on Google PlayStore/Appstore"
          />
        </div>
      </div>
    </div>
{/* Why you need this sevice ends here */}
</>

);
}

export default AppServiceDetails;
