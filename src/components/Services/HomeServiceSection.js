import React from "react";
import { Fade } from "react-awesome-reveal";
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const HomeServiceSection = ({ icon, title, description, linkTo }) => {
  const { t } = useTranslation();
  return (
    <div className="col-md-4 wrap-service5-box">
      <div className="card card-shadow border-0 mb-4" style={{background:"#001f3d"}}>
        <div className="card-body d-flex">
          <Fade direction="up" triggerOnce={true} duration={1500}>
            {/* <div className="mr-4 mb-2 main-text icon-size">{icon}</div> */}
            <div className="">
              <h6 className="font-weight-bold font-weight-medium text-white">
                {title}
              </h6>
              <p className="mt-3 text-white">{description}</p>
              <Link to={linkTo} className="btn btn-green btn-md" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <span>{t('services.view_detail')}</span>
              </Link>
            </div>
          </Fade>
        </div>
      </div>
    </div>
  );
};

export default HomeServiceSection;