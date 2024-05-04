import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faTwitter, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { Fade } from "react-awesome-reveal";
import { useTranslation } from 'react-i18next';


const Footer=()=>{
  const { t } = useTranslation();
    return(
<footer className=" text-white pt-5 pb-4" style={{background:"#001f3d"}}>
  <div className="container text-center text-md-left">
    <div className="row text-center text-md-left">
      <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">{t('footer.title')}</h5>
        <p>{t('footer.sub_title')}
</p>
      </div>
      <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">{t('footer.useful_link')}</h5>
        <p>
        <Link to="/" className="text-white" style={{ textDecoration: "none" }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} >
        {t('navbar.home')}
      </Link>
        </p>
        <p>
        <HashLink to="/home#about" className="text-white" style={{ textDecoration: "none" }}>
        {t('navbar.about')}
        </HashLink>
        </p>
        <p>
        <HashLink to="/home#services" className="text-white" style={{ textDecoration: "none" }}>{t('navbar.services')}</HashLink>
        </p>
        <p>
        <HashLink to="/home#contact" className="text-white" style={{ textDecoration: "none" }}>{t('navbar.contact')}</HashLink>
        </p>
      </div>
      <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 font-weight-bold text-warning">{t('footer.user_aggrement')}</h5>
        <p>
        <Link to="/privacy-policy" className="text-white" style={{ textDecoration: "none" }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} >
        {t('footer.privacy_policy')}
      </Link>
        </p>
        <p>
        <Link to="/term-conditions" className="text-white" style={{ textDecoration: "none" }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        {t('footer.term_condition')}
        </Link>
        </p>
      </div>
      <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 font-weight-bold text-warning text-center">{t('footer.contact')}</h5>
        <div className="d-flex align-items-center mb-3 ">
            <div className="mr-3 align-self-center">
                <FontAwesomeIcon icon={faHome} className="mb-3" />
            </div>
            <div className="">
                <span className="">{t('footer.address')}</span>
            </div>
</div>
        <div style={{ display: 'flex', alignItems: 'center',marginRight:"1.6rem"}}>
        <FontAwesomeIcon icon={faEnvelope} className="mb-3" /> <p className="mx-2">sales@desertbyte.qa,support@desertbyte.qa</p></div>
        <div style={{ display: 'flex', alignItems: 'center',marginRight:"4.2rem"}}>
        <FontAwesomeIcon icon={faPhone} className="mb-3" /> <p className="mx-2">+974 70165182</p>
        </div>
            


    </div>


      {/* </div> */}
      
      <hr className="mb-4" />

      <div className="row align-items-center">
  <div className="col-md-7 col-lg-8">
    <p>
    {t('footer.copyright')}
      
        <strong className="text-warning"> {t('footer.title')}</strong>
    </p>
  </div>
  <div className="col-md-5 col-lg-4">
    <div className="text-center text-md-right">
    <Fade direction="up" triggerOnce={true} duration={1500}>
      <ul className="list-unstyled list-inline">
        <li className="list-inline-item">
          <a href="https://www.facebook.com/share/UhJA9WiExnAhHAHk/?mibextid=qi2Omg" target="_blank" rel="noopener noreferrer"  className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>
            <FontAwesomeIcon icon={faFacebook} />
          </a>
        </li>
        <li className="list-inline-item">
          <a href="https://twitter.com/desertbyteqa" target="_blank" rel="noopener noreferrer" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>
            <FontAwesomeIcon icon={faTwitter} />
          </a>
        </li>
        <li className="list-inline-item">
          <a href="https://www.instagram.com/desertbyteqa?igsh=MXQ0eTJxeGk3NmN3Zw==" target="_blank" rel="noopener noreferrer" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>
            <FontAwesomeIcon icon={faInstagram} />
          </a>
        </li>
        <li className="list-inline-item">
          <a href="https://www.linkedin.com/company/desertbyte/" target="_blank" rel="noopener noreferrer" className="btn-floating btn-sm text-white" style={{ fontSize: '23px' }}>
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
        </li>
      </ul>
      </Fade>
    </div>
  </div>
</div>



    </div>
  </div>

</footer>

    )
}

export default Footer