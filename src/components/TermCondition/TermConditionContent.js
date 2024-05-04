import React,{useEffect} from 'react';
import { useTranslation } from 'react-i18next';
import enTranslations from '../../translations/en.json';
import arTranslations from '../../translations/ar.json';


const TermConditionContent = () => {
    const { t, i18n } = useTranslation();
    const sectionterm = i18n.language === 'en' ? enTranslations.sectionterm : arTranslations.sectionterm;

    // useEffect(() => {
    //     document.body.dir = i18n.dir();
    // }, [i18n.dir]);
    


    return (
        <div className="privacy-policy-content"style={{ direction: i18n.dir() }}>
            {sectionterm.map((section, index) => (
                <div key={index} className="section">
                    <h2 className="title">{t(section.title)}</h2>
                    <ul style={{listStyleType:"disc",fontSize:"1.17rem"}}>
                            {section.content.map((line, i) => (
                                <li key={i}>{t(line)}</li>
                            ))}
                        </ul>
  
                </div>
            ))}
            <div className="section">
             <p style={{fontSize:"1.5rem"}}>{t("termcontion_gmail")}</p>
             </div>
        </div>
    );
};
export default TermConditionContent