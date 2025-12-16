import React from 'react'
import { Link } from 'react-router-dom'
import "../LandinPage/LandingPage.css"

function LandingPage() {



  return (
    <div>


      <div className="container-fluid landing-container">
        
        <div className="landing-box col-sm-12">
          <img className='landing-box-logo' src='https://images.seeklogo.com/logo-png/61/2/glossier-icon-logo-png_seeklogo-618085.png' width="150px"></img>
          <h1 className='text-logo text-white' >Glimpze</h1>
          <h1 className='welcom-text text-white'>Hi, Welcome</h1>
          <p className='brand-details m-4 text-center text-white'>At Glimpze, we believe that style is not about
            following trends  it's about commanding presence.
            We craft timeless clothing for individuals committed
            to growth <br />men who choose substance over  noise,
            confidence over clout,<br /> and legacy over likes.</p>
        
          <div className="landing-btns">
            <Link to="/login"><button className='landing-login-btn btn text-white'>Login</button></Link>
            <Link to="/signin"><button className='landing-signin-btn btn btn-light'>Signin</button></Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
