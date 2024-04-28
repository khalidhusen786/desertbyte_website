import React from "react";
import './Service.css'
import { Fade } from "react-awesome-reveal";
import HomeServiceSection from "./HomeServiceSection";
import { useTranslation } from 'react-i18next';

const Service = () => {
  const { t } = useTranslation();
  return (
    <div className=" py-5 service-5" id="services">
      <div className="container">
        <Fade direction="down" triggerOnce={true} duration={1500}>
          <h2 className="text-center mb-4">{t('services.our_services')}</h2>
        </Fade>
        <div className="row">
          <HomeServiceSection
            icon={t('services.icon_w')}
            title={t('services.title_web')}
            description={t('services.description_web')}
            linkTo="/website-development"
          />
          <HomeServiceSection
            icon={t('services.icon_m')}
            title={t('services.title_app')}
            description={t('services.description_app')}
            linkTo="/app-development"
          />
          <HomeServiceSection
            icon={t('services.icon_d')}
            title={t('services.title_digital')}
            description={t('services.description_digital')}
            linkTo="/digital-marketing"
          />
          <HomeServiceSection
            icon={t('services.icon_b')}
            title={t('services.title_branding')}
            description={t('services.description_branding')}
            linkTo="/branding-designing"
          />
          <HomeServiceSection
            icon={t('services.icon_s')}
            title={t('services.title_social')}
            description={t('services.description_social')}
            linkTo="/social-media-management"
          />
          <HomeServiceSection
            icon={t('services.icon_s')}
            title={t('services.title_saticfaction')}
            description={t('services.description_satisfaction')}
            linkTo="#"
          />
          {/* Add more ServiceSection components as needed */}
        </div>
      </div>
    </div>
  );
}

export default Service;
