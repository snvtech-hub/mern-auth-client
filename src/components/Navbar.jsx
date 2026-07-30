import React, { useContext } from "react";
import "../Navbar.css";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData,backendUrl,setIsLoggedin,setUserData } = useContext(AppContent);
  const sendVerificationOtp = async () =>{
    axios.defaults.withCredentials =  true;
    const {data} = await axios.post(backendUrl
        +'/api/users/send-verify-otp'
    )
    if(data.success){
        navigate('/email-verify')
        toast.success(data.message)
    }else{
        toast.error(data.message)
    }
  }
  const logout = async()=>{
    try{
        axios.defaults.withCredentials = true;
        const {data} = await axios.post(backendUrl + '/api/users/logout')
        data.success && setIsLoggedin(false);
        data.success && setUserData(false);
        navigate('/');

    }catch(err){
        toast.error(err.message);
    }
  }

  return (
    <nav className="navbar">
      <img
        src={assets.logo}
        alt="Logo"
        className="navbar-logo"
      />

      {userData ? (
        <div className="user-profile">
          <div className="user-avatar">
            {userData.name.charAt(0).toUpperCase()}
          </div>

          <div className="profile-menu">
            <ul className="profile-menu-list">
              {!userData.isAccountVerified && 
              (<li className="profile-menu-item" onClick = {sendVerificationOtp}>Verify Email</li>)
              }
              <li className="profile-menu-item" onClick = {logout}>Logout</li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          className="navbar-login-btn"
          onClick={() => navigate("/login")}
        >
          Login
          <img
            src={assets.arrow_icon}
            alt=""
            className="arrow-icon"
          />
        </button>
      )}
    </nav>
  );
};

export default Navbar;