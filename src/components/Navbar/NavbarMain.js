import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "./NavbarMain.css";
import logo from "../../assets/logo_victor.png";
import { useTranslation } from 'react-i18next'; // Import useTranslation hook



function NavbarMain() {
  const { t, i18n } = useTranslation(); // Initialize useTranslation hook
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false); // State for collapse

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 190) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavLinkClick = () => {
    setIsCollapsed(false); // Collapse the Navbar after clicking on a link
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const changeLanguage = () => {
    const newLanguage = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLanguage); // Change language based on current language
  };

  // to move the content from left to write for the arabic language
  // useEffect(()=>{
  //   document.body.dir=i18n.dir();
  // },[i18n,i18n.language])

 

  return (
    <Navbar expand="lg" className={isScrolled ? 'navbar-scroll fixed-top' : 'bg-transparent navbar-transparent navbar-brand2 fixed-top'} expanded={isCollapsed}>
      <Container fluid className="align-items-start">
        <Navbar.Brand href="#home" className="align-items-start">
          <img
            src={logo}
            className={isScrolled ? 'img-custom' : "d-inline-block align-top logo-img"}
            alt="Company Logo"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="bg-light" onClick={() => setIsCollapsed(!isCollapsed)} />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-center align-items-start custom-collapse" >
          <Nav className="d-flex align-items-center">
          <button className="btn my-2 mybutton"style={{ fontWeight: "bold" }}onClick={()=>{changeLanguage();handleNavLinkClick();}}>
              {i18n.language === 'en' ? 'العربية' : 'English'}
            </button>
            <Nav.Link as={Link} to="/" className="mybutton mx-4" style={{ fontWeight: "bold" }} onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); handleNavLinkClick(); }}>
            {t('navbar.home')}
            </Nav.Link>
            <NavDropdown
              title={t('navbar.services')}
              id="basic-nav-dropdown"
              className="custom-dropdown"
            >
              <NavDropdown.Item as={Link} to={'/website-development'} onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); handleNavLinkClick(); }} className="custome-color">{t('navbar.website_development')}</NavDropdown.Item>
              <NavDropdown.Item as={Link} to={'/app-development'} onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); handleNavLinkClick(); }} className="custome-color">{t('navbar.app_development')}</NavDropdown.Item>
              <NavDropdown.Item as={Link} to={'/digital-marketing'} onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); handleNavLinkClick(); }} className="custome-color">{t('navbar.digital_marketing')}</NavDropdown.Item>
              <NavDropdown.Item as={Link} to={'/branding-designing'} onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); handleNavLinkClick(); }} className="custome-color">{t('navbar.branding_designing')}</NavDropdown.Item>
              <NavDropdown.Item as={Link} to={'/social-media-management'} onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); handleNavLinkClick(); }} className="custome-color">{t('navbar.social_media_management')}</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={HashLink} to="/home#about" className="mybutton mx-4" style={{ fontWeight: "bold" }} onClick={handleNavLinkClick} >
            {t('navbar.about')}
            </Nav.Link>
            <Nav.Link as={HashLink} to="/home#contact" className="mybutton mx-4" style={{ fontWeight: "bold" }} onClick={handleNavLinkClick}>
            {t('navbar.contact')}
            </Nav.Link>
            <HashLink to="/home#contact">
              <button className="btn btn-green mx-4" style={{ fontWeight: "bold" }}onClick={handleNavLinkClick}>{t('navbar.get_quote')}</button>
            </HashLink>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarMain;
