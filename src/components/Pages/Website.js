 import React from "react";
 import WebHome from "../ServicesDetails/WebHome"
 import WebServices from "../ServicesDetails/WebServices"
 import WebsiteNeed from "../ServicesDetails/WebsiteNeed"
 import Footer from "../Footer/Footer";
import BasicExample from "../Navbar/BasicExample";

 const Website=()=>{
    return(
        <div>
            
            <WebHome/>
           <BasicExample/>
            
            
            <WebServices/>
            <WebsiteNeed/>
            <Footer/>
            
            
        </div>
    )
    
 }

 export default Website;