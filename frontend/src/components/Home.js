import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar"; 
import '../styles/Home.css'; 
import Footer from "./Footer.js";
import UploadFile from "./UploadFile.js";
import VideoBg from "../video/test.gif"



const HomePage = () => {
  const navigate = useNavigate();

  // Logout function (clears token and redirects to login)
  const handleLogout = () => {
    localStorage.removeItem("access_token"); // Remove token from storage
    navigate("/login"); // Redirect to login page
  };

  return (
    <>
      <Navbar/> 
      <div>
        
      

        <h1 className="home-title">Welcome to Basketball Stats Manager</h1>
      </div>
      <div>
       

        <UploadFile />   
        
      </div>
      

      
      


      <Footer/>
    </>
  );
};


export default HomePage;
