import "bootstrap/dist/css/bootstrap.min.css";

import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "./BasicExample.css";
import logo from "../../assets/logo_victor.png";

function BasicExample() {
  return (
    
    
    <Navbar expand="lg" className="bg-transparent navbar-transparent navbar-brand2">
      <Container fluid className="align-items-start">
        <Navbar.Brand href="#home" className="align-items-start">
          <img
            src={logo}
            className="d-inline-block align-top logo-img"
            alt="Company Logo"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-center align-items-start" >
          <Nav className="d-flex align-items-center">
            <Nav.Link href="#home" className="text-white mx-4">Home</Nav.Link>
            <NavDropdown title="Services" id="basic-nav-dropdown" className="custom-dropdown">
              <NavDropdown.Item href="#action/3.1">Website Developemt</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">Mobile App Development</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Digital Marketing</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Branding & Designing</NavDropdown.Item>   
              <NavDropdown.Item href="#action/3.3">Social Media Management</NavDropdown.Item> 
              <NavDropdown.Item href="#action/3.3">Branding & Designing</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#link" className="text-white mx-4">About</Nav.Link>
            <Nav.Link href="#link" className="text-white mx-4">Contact</Nav.Link>
            <button className="btn btn-green text-white mx-4">Get a Quote</button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;
