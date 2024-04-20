import React,{useState,useEffect} from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Contact from "../Contact/Contact";
import About from "../About/About";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "./BasicExample.css";
import logo from "../../assets/logo_victor.png";


function BasicExample() {
  // for handling the background of the nabvar when scrolling
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >675) {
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
  function scrollToAbout() {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
  
  return (
    
    
    <Navbar expand="lg" className={isScrolled ? 'navbar-scroll fixed-top' : 'bg-transparent navbar-transparent navbar-brand2 fixed-top'}>
      <Container fluid className="align-items-start">
        <Navbar.Brand href="#home" className="align-items-start">
          <img
            src={logo}
            className={isScrolled?'img-custom':"d-inline-block align-top logo-img"}
            alt="Company Logo"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-center align-items-start" >
          <Nav className="d-flex align-items-center">
            
            <Nav.Link as={Link} to="/home"className="text-dark mx-4" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</Nav.Link>
            
  
            <NavDropdown
               title="Services"
              id="basic-nav-dropdown"
              className="custom-dropdown"
            >
              <NavDropdown.Item as={Link} to={'/website-development' } onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Website Developemt</NavDropdown.Item>
              <NavDropdown.Item as={Link} to={'/app-development'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Mobile App Development</NavDropdown.Item>
              <NavDropdown.Item as={Link} to={'/digital-marketing'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Digital Marketing</NavDropdown.Item>
              <NavDropdown.Item as={Link} to={'/branding-designing'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Branding & Designing</NavDropdown.Item>   
              <NavDropdown.Item as={Link} to={'/social-media-management'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Social Media Management</NavDropdown.Item> 
            </NavDropdown>
            <Nav.Link as={HashLink} to="/home#about" className="text-dark mx-4" onClick={scrollToAbout}>About</Nav.Link>
            <Nav.Link as={HashLink} to="/home#contact"  className="text-dark mx-4">Contact</Nav.Link>
            <HashLink to="/home#contact"><button className="btn btn-green text-dark mx-4">Get a Quote</button></HashLink>
          </Nav>
        </Navbar.Collapse>
      </Container>

    </Navbar>
    
  );
}

export default BasicExample;
