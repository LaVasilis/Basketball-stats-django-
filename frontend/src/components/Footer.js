import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p> Basketball Stats Manager</p>
      <p>© {new Date().getFullYear()} University of West Attica — Department of Informatics & Computer Engineering</p>
      <p>
        Built by <a href="https://www.linkedin.com/in/vasilis-lagos-882519278/" target="_blank" rel="noopener noreferrer">Vasilis Lagos</a>
      </p>
    </footer>
  );
};

export default Footer;
