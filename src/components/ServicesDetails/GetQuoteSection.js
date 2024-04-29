import React from "react";
import { Fade } from "react-awesome-reveal";
import { HashLink } from "react-router-hash-link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useTranslation } from 'react-i18next';

const GetQuoteSection = () => {
  const { t } = useTranslation();
  return (
    <div className="row justify-content-center" style={{ width: '100%', background: '#001f3d', margin: "0" }}>
      <div className="col-md-6" style={{ padding: "70px 0px" }}>
        <Fade direction="up" triggerOnce={true} duration={1500}>
          <div>
            <h1 className="text-center mb-4 text-white">{t('navbar.get_quote')}</h1>
            <p className="text-center text-white mb-4">{t('web_services.get_24')}</p>
            <div className="d-flex justify-content-center">
              <HashLink to="/home#contact"><button className="btn btn-green mx-2">{t('navbar.get_quote')}</button></HashLink>
              <a href="tel:+97470165182"> <button className="btn btn-green mx-2">{t('home.call_us')}</button></a>
              <a href="https://wa.me/+97470165182" target="_blank" rel="noopener noreferrer"><button className="btn btn-green mx-2"><FontAwesomeIcon icon={faWhatsapp} /> {t('web_services.whatsapp')}</button></a>
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
};

export default GetQuoteSection;
