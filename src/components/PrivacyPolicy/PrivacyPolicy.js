import React from "react";
import './PrivacyPolicy.css'
import PrivacyPolicyContent from "./PrivacyPolicyContent";
import background_main from '../../assets/header/background_main.png'
import { useTranslation } from 'react-i18next';
import { Fade } from "react-awesome-reveal";
const PrivacyPolicy=()=>{
    const { t } = useTranslation();
    return(
        <>
         <div className="privacy-header" style={{ backgroundImage: `url(${background_main})` }}>
    
    <div className="content">
    <Fade direction="up" triggerOnce={true} duration={1500}>
    <h1 className='privacyText'>{t("footer.privacy_policy")}</h1>
    </Fade>
    </div>
  
</div>
        <PrivacyPolicyContent/>
        </>
    )
}

export default PrivacyPolicy