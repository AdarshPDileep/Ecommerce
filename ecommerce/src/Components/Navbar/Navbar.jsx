import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import "../Navbar/Navbar.css";
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("loginStatus") === "true");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.setItem("loginStatus", "false"); 
    setIsLoggedIn(false);
    navigate("/login");
  };

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container">
          <img 
            src='https://images.seeklogo.com/logo-png/61/2/glossier-icon-logo-png_seeklogo-618085.png' 
            width="50px" 
            alt="logo" 
          />
          <a className="navbar-brand" href="#">Glimpze</a>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a 
                  className="nav-link active" 
                  href="#"
                  onClick={(e) => { e.preventDefault(); scrollToSection("homepageCarousel"); }}
                >
                  Home
                </a>
              </li>

              <li className="nav-item">
                <a 
                  className="nav-link" 
                  href="#"
                  onClick={(e) => { e.preventDefault(); scrollToSection("about"); }}
                >
                  About
                </a>
              </li>

              <li className="nav-item">
                <a 
                  className="nav-link" 
                  href="#"
                  onClick={(e) => { e.preventDefault(); scrollToSection("services"); }}
                >
                  Services
                </a>
              </li>

              <li className="nav-item">
                <a 
                  className="nav-link" 
                  href="#"
                  onClick={(e) => { e.preventDefault(); scrollToSection("contact"); }}
                >
                  Contact
                </a>
              </li>

              <li className="nav-item">
                <a 
                  className="nav-link" 
                  href="#"
                  onClick={() => navigate("/add-product")}
                >
                  Add Product
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  <FontAwesomeIcon icon={faUser} />
                </a>
              </li>

              <li className="nav-item">
                {isLoggedIn && (
                  <a className="nav-link" href="#" onClick={logout}>
                    <FontAwesomeIcon icon={faRightFromBracket} title="Logout" />
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
