import React,{useState,useEffect} from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { scroller } from 'react-scroll';
import { Link } from 'react-router-dom';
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
            
            <Nav.Link as={Link} to="/"className="text-dark mx-4" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</Nav.Link>
            
  
            <NavDropdown
               title="Services"
              id="basic-nav-dropdown"
              className="custom-dropdown"
            >
              <NavDropdown.Item as={Link} to={'/website-development' } onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Website Developemt</NavDropdown.Item>
              <NavDropdown.Item as={Link} to={'/app-development'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Mobile App Development</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Digital Marketing</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Branding & Designing</NavDropdown.Item>   
              <NavDropdown.Item href="#action/3.3">Social Media Management</NavDropdown.Item> 
            </NavDropdown>
            <Nav.Link href="#about" className="text-dark mx-4">About</Nav.Link>
            <Nav.Link href="#contact" className="text-dark mx-4">Contact</Nav.Link>
            <a href="mailto:khalidhusen000@gmail.com" target="_blank"><button className="btn btn-green text-dark mx-4">Get a Quote</button></a>
          </Nav>
        </Navbar.Collapse>
      </Container>

    </Navbar>
    
  );
}

export default BasicExample;
