import React, { useContext, useState } from "react";
import logo_light from "../../assets/logo1.png";
import logo_dark from "../../assets/logo1.png";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/frontend_assets/assets";


import "./Navbar.css"
const Navbar = ({theme,setShowLogin}) => {
    const { token, setToken } = useContext(StoreContext);

     const navigate=useNavigate();

     const logout=()=>{
    localStorage.removeItem("token");
    setToken("");
    toast.success("Logout Successfully")
    navigate("/");
  }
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
               {!token ? (
          <button onClick={() => setShowLogin(true)}>sign in</button>
        ) : (
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <ul className="nav-profile-dropdown">
              
              <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
            </ul>
          </div>
        )}
            </div>
          
        </div>


    )
}
export default Navbar