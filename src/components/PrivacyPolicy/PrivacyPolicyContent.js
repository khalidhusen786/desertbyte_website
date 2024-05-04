import React from 'react';
import './PrivacyPolicyContent.css'
import { useTranslation } from 'react-i18next';
import enTranslations from '../../translations/en.json';
import arTranslations from '../../translations/ar.json';
import { Fade } from "react-awesome-reveal";

const PrivacyPolicyContent = () => {
    const { t, i18n } = useTranslation();
    const sections = i18n.language === 'en' ? enTranslations.sections : arTranslations.sections;

    return (
        <div className="privacy-policy-content" style={{ direction: i18n.dir() }}>
            {sections.map((section, index) => (
                <div key={index} className="section">
                    <Fade direction="up" triggerOnce={true} duration={1500}>
                    <h2 className='title'>{t(section.title)}</h2>
                    </Fade>
                    <Fade direction="up" triggerOnce={true} duration={1500}>
                    {section.content.includes('\\n') ? (
                        section.content.split('\\n').map((line, i) => (
                            <p className="content" key={i}>{t(line)}</p>
                        ))
                    ) : (
                        <p>{t(section.content)}</p>
                       
                    )}
                     </Fade>


                </div>
            ))}
        </div>
    );
}

export default PrivacyPolicyContent;
