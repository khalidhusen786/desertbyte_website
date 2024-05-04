import React from "react";
import background_main from '../../assets/header/background_main.png'
import { useTranslation } from 'react-i18next';
import TermConditionContent from "./TermConditionContent";
const TermCondition=()=>{
    const { t } = useTranslation();
    return(
        <>
            <div className="privacy-header" style={{ backgroundImage: `url(${background_main})` }}>
    
    <div className="content">
    <h1 className='privacyText'>{t("footer.term_condition")}</h1>
    </div>
  
</div>
        <TermConditionContent/>
        
        </>
    )
}

export default TermCondition