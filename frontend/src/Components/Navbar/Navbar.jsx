import React from "react";
import logo_light from "../../assets/logo1.png";
import logo_dark from "../../assets/logo1.png";

import "./Navbar.css"
const Navbar = ({theme}) => {
   
    return (
        <div className="navbar">
            <div ><img src={theme == 'light' ? logo_light : logo_dark} alt="" className="logo" /></div>
            <div>
                <ul>
                <li>Resume</li>
                <li>Cover Later</li>
                <li>Blog</li>
                 <li>Pricing</li>
                <li>For Organizations</li>
                
            </ul>
            </div>
             <div className="LR">
                <button className="btn"><b>Login</b></button>
                <button className="btn"><b>Register</b></button>
            </div>
          
        </div>


    )
}
export default Navbar